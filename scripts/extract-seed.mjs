import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const rootDir = path.resolve(import.meta.dirname, '..');
const htmlPath = path.join(rootDir, 'hogwarts_professor_s_lesson_folio.html');
const seedDir = path.join(rootDir, '.seed');

const html = fs.readFileSync(htmlPath, 'utf8');

const startMarker = 'const L = (id, title, canon, hook, core, demo, close)';
const endMarker = 'const SUBJECT_RP_BEATS = {';

const startIdx = html.indexOf(startMarker);
const endIdx = html.indexOf(endMarker);

if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
  throw new Error(`Could not locate CURRICULUM / LESSON_EXTRAS markers (${startIdx}, ${endIdx})`);
}

const jsSlice = html.slice(startIdx, endIdx);

const context = {
  result: null,
};

const script = new vm.Script(`
  ${jsSlice}
  result = { CURRICULUM, LESSON_EXTRAS };
`);

vm.runInNewContext(script.code ? jsSlice : `${jsSlice}\nresult = { CURRICULUM, LESSON_EXTRAS };`, context);

const { CURRICULUM, LESSON_EXTRAS } = context.result;

fs.mkdirSync(seedDir, { recursive: true });

let totalLessons = 0;
let totalExtras = 0;

for (const subj of CURRICULUM) {
  const enriched = {
    id: subj.id,
    name: subj.name,
    years: {},
  };

  let subjCount = 0;
  for (const band of ['y12', 'y34', 'y57']) {
    enriched.years[band] = subj.years[band].map((lesson) => {
      const extra = LESSON_EXTRAS[lesson.id] || null;
      if (extra) totalExtras++;
      subjCount++;
      totalLessons++;
      return {
        ...lesson,
        extra,
      };
    });
  }

  const outPath = path.join(seedDir, `${subj.id}.json`);
  fs.writeFileSync(outPath, JSON.stringify(enriched, null, 2), 'utf8');
  console.log(`Extracted ${subj.id}: ${subjCount} lessons -> ${outPath}`);
}

console.log(`Total lessons extracted: ${totalLessons}, matched extras: ${totalExtras}`);
if (totalLessons !== 360 || totalExtras !== 360) {
  throw new Error(`Expected 360 lessons and 360 extras, got ${totalLessons} / ${totalExtras}`);
}
