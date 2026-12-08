import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const rootDir = path.resolve(import.meta.dirname, '..');

async function loadTsModule(relPath) {
  const entryPath = path.join(rootDir, relPath);
  const result = await build({
    entryPoints: [entryPath],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'node22',
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  return import(dataUrl);
}

const { CURRICULUM } = await loadTsModule('src/data/index.ts');
const { CLASSROOM_TWISTS } = await loadTsModule('src/data/twists.ts');
const { DEFAULT_QUICK_MACROS } = await loadTsModule('src/data/defaultMacros.ts');

const EXPECTED_SUBJECTS = [
  'charms',
  'dada',
  'potions',
  'transfiguration',
  'herbology',
  'history',
  'astronomy',
  'flying',
  'beasts',
  'divination',
  'muggle',
  'theory',
];

const BANDS = ['y12', 'y34', 'y57'];
const FORBIDDEN_PATTERNS = [
  /house\s*points?/i,
  /\+\d+\s*points?/i,
  /\-\d+\s*points?/i,
  /rp\s*cue/i,
  /rp\s*hint/i,
];
const ERA_1890_POST_YEAR = /\b(189[1-9]|19\d\d|20\d\d)s?\b/;
const ERA_1890_NAMES =
  /\b(Harry|Hermione|Ron|Weasley|Dumbledore|McGonagall|Snape|Hagrid|Voldemort|Tom Riddle|Death Eater|Order of the Phoenix|Lupin|Sirius Black|James Potter|Lily Potter|Pettigrew|Neville|Longbottom|Lucius Malfoy|Draco Malfoy|Bellatrix Lestrange|Umbridge|Lockhart|Moody|Quirrell|Slughorn|Flitwick|Sprout|Filch|Mrs\.?\s*Norris|Newt Scamander|Scamander|Grindelwald|Cornelius Fudge|Scrimgeour|Shacklebolt|Skeeter|Cedric Diggory|Luna Lovegood|Pandora Lovegood|Cho Chang|Marauder|Half-Blood Prince|Bathilda Bagshot|Miranda Goshawk|Libatius Borage|Kennilworthy Whisp|Cassandra Vablatsky|Vablatsky|Adalbert Waffling|Damocles Belby|Garrick Ollivander|Hooch|Burbage|Septima Vector|Viktor Krum|Krum|Fleur Delacour|Barty Crouch|Karkaroff|Maxime|Dobby|Kreacher|Winky|Buckbeak|Aragog|Skrewt|Firenze|Archie|Quibbler|Sybill Trelawney|Pomfrey|Shooting Star|Tonks|Goldstein|Xenophilius|Grimmauld|Dursley|Ford Anglia|Croaker)\b|S\.P\.E\.W\./;
const ERA_1890_ITEMS_TECH =
  /\b(Sectumsempra|Muffliato|Levicorpus|Langlock|Wolfsbane|Nimbus|Firebolt|Cleansweep|Comet 260|Comet Two[- ]?Sixty|Moontrimmer|Twigger 90|Dark Mark|Whomping Willow|Peskipiksi|Constant Vigilance|Age Line|Goblet of Fire|Standard Book of Spells|Advanced Potion-Making|Fantastic Beasts|Quidditch Through the Ages|Unfogging the Future|A History of Magic|television|radio|wireless|airplane|aeroplane|aircraft|cinema|computer|satellite|Apollo|Pluto|antibiotic|penicillin|plastic|fridge|refrigerator|toaster|vinyl|combine harvester|GCSE|BBC|World War|Blitz|electronics|electronic|wristwatch|genetics|20th century|twenty-first century|Time-Turner|cassette|magnetic tape|battery|transistor|999|Sixth Form|A-Level|postcode|Fellytone|rotary|motorway|NHS|paper airplane)\b/i;
const OTHER_SLASH_CMD = /(^|\s)\/(?!me\b)[a-z]+/i;

const errors = [];
let totalLessons = 0;
let totalMeCommands = 0;

if (CURRICULUM.length !== 12) {
  errors.push(`Expected 12 subjects, got ${CURRICULUM.length}`);
}

const seenSubjectIds = new Set();
const seenLessonIds = new Set();

for (const subj of CURRICULUM) {
  seenSubjectIds.add(subj.id);
  for (const band of BANDS) {
    const lessons = subj.years[band];
    if (!Array.isArray(lessons) || lessons.length !== 10) {
      errors.push(`${subj.id}.${band}: expected 10 lessons, got ${lessons?.length ?? 0}`);
      continue;
    }

    for (const lesson of lessons) {
      totalLessons++;
      if (seenLessonIds.has(lesson.id)) {
        errors.push(`Duplicate lesson id: ${lesson.id}`);
      }
      seenLessonIds.add(lesson.id);

      const prefix = `${subj.id}.${band}.${lesson.id}`;

      if (!lesson.title?.trim()) errors.push(`${prefix}: missing title`);
      if (!lesson.canon?.trim()) errors.push(`${prefix}: missing canon`);
      if (!lesson.opening?.hook?.trim()) errors.push(`${prefix}: missing opening.hook`);
      if (!lesson.opening?.context?.trim()) errors.push(`${prefix}: missing opening.context`);
      if (!lesson.opening?.warmupPrompt?.question?.trim() || !lesson.opening?.warmupPrompt?.answer?.trim()) {
        errors.push(`${prefix}: incomplete opening.warmupPrompt`);
      }

      if (!Array.isArray(lesson.core?.points) || lesson.core.points.length < 4) {
        errors.push(`${prefix}: core.points must have >= 4 items (got ${lesson.core?.points?.length ?? 0})`);
      } else {
        lesson.core.points.forEach((p, idx) => {
          if (!p.heading?.trim() || !p.detail?.trim()) {
            errors.push(`${prefix}: core.points[${idx}] has empty heading or detail`);
          }
        });
      }

      if (!lesson.core?.pitfall?.mistake?.trim() || !lesson.core?.pitfall?.correction?.trim()) {
        errors.push(`${prefix}: incomplete core.pitfall`);
      }

      if (!lesson.practice?.activityTitle?.trim() || !lesson.practice?.setup?.trim()) {
        errors.push(`${prefix}: incomplete practice activityTitle/setup`);
      }
      if (!Array.isArray(lesson.practice?.steps) || lesson.practice.steps.length < 3) {
        errors.push(`${prefix}: practice.steps must have >= 3 items (got ${lesson.practice?.steps?.length ?? 0})`);
      }
      if (!lesson.practice?.stretchChallenge?.trim()) {
        errors.push(`${prefix}: missing practice.stretchChallenge`);
      }

      if (!Array.isArray(lesson.closing?.reviewQA) || lesson.closing.reviewQA.length < 2) {
        errors.push(`${prefix}: closing.reviewQA must have >= 2 items (got ${lesson.closing?.reviewQA?.length ?? 0})`);
      } else {
        lesson.closing.reviewQA.forEach((qa, idx) => {
          if (!qa.question?.trim() || !qa.answer?.trim()) {
            errors.push(`${prefix}: closing.reviewQA[${idx}] incomplete`);
          }
        });
      }
      if (!lesson.closing?.homework?.trim()) errors.push(`${prefix}: missing closing.homework`);
      if (!lesson.closing?.takeaway?.trim()) errors.push(`${prefix}: missing closing.takeaway`);

      const openMes = lesson.opening?.meCommands ?? [];
      const coreMes = lesson.core?.meCommands ?? [];
      const pracMes = lesson.practice?.meCommands ?? [];
      const closeMes = lesson.closing?.meCommands ?? [];

      if (openMes.length < 1) errors.push(`${prefix}: opening.meCommands needs >= 1`);
      if (coreMes.length < 1) errors.push(`${prefix}: core.meCommands needs >= 1`);
      if (pracMes.length < 2) errors.push(`${prefix}: practice.meCommands needs >= 2`);
      if (closeMes.length < 1) errors.push(`${prefix}: closing.meCommands needs >= 1`);

      const allMes = [...openMes, ...coreMes, ...pracMes, ...closeMes];
      totalMeCommands += allMes.length;
      if (allMes.length < 5) {
        errors.push(`${prefix}: total /me commands must be >= 5 (got ${allMes.length})`);
      }

      allMes.forEach((m, idx) => {
        if (!m.label?.trim()) errors.push(`${prefix}: meCommand[${idx}] missing label`);
        if (!/^\/me [a-z]/.test(m.command)) {
          errors.push(`${prefix}: meCommand[${idx}] must start with "/me " + lowercase: "${m.command}"`);
        }
        if (m.command.length > 180) {
          errors.push(`${prefix}: meCommand[${idx}] exceeds 180 chars (${m.command.length}): "${m.command}"`);
        }
        if (OTHER_SLASH_CMD.test(m.command)) {
          errors.push(`${prefix}: meCommand[${idx}] contains non-/me slash command: "${m.command}"`);
        }
      });

      const fullBlob = JSON.stringify(lesson);
      for (const pat of FORBIDDEN_PATTERNS) {
        if (pat.test(fullBlob)) {
          errors.push(`${prefix}: matched forbidden pattern ${pat}`);
        }
      }
      if (ERA_1890_POST_YEAR.test(fullBlob)) {
        errors.push(`${prefix}: contains post-1890 year (${fullBlob.match(ERA_1890_POST_YEAR)?.[0]})`);
      }
      if (ERA_1890_NAMES.test(fullBlob)) {
        errors.push(`${prefix}: contains post-1890 character (${fullBlob.match(ERA_1890_NAMES)?.[0]})`);
      }
      if (ERA_1890_ITEMS_TECH.test(fullBlob)) {
        errors.push(`${prefix}: contains post-1890 item/tech (${fullBlob.match(ERA_1890_ITEMS_TECH)?.[0]})`);
      }
    }
  }
}

for (const expected of EXPECTED_SUBJECTS) {
  if (!seenSubjectIds.has(expected)) {
    errors.push(`Missing subject: ${expected}`);
  }
}

// Validate 60 Classroom Twists (5 per subject)
if (!Array.isArray(CLASSROOM_TWISTS) || CLASSROOM_TWISTS.length !== 60) {
  errors.push(`Expected 60 classroom twists, got ${CLASSROOM_TWISTS?.length ?? 0}`);
} else {
  const twistCounts = new Map();
  for (const tw of CLASSROOM_TWISTS) {
    twistCounts.set(tw.subjectId, (twistCounts.get(tw.subjectId) || 0) + 1);
    if (!/^\/me [a-z]/.test(tw.meCommand)) {
      errors.push(`twist ${tw.id}: meCommand must start with "/me " + lowercase: "${tw.meCommand}"`);
    }
    if (tw.meCommand.length > 180) {
      errors.push(`twist ${tw.id}: meCommand exceeds 180 chars (${tw.meCommand.length})`);
    }
    if (OTHER_SLASH_CMD.test(tw.meCommand)) {
      errors.push(`twist ${tw.id}: meCommand contains non-/me slash command`);
    }
    const blob = JSON.stringify(tw);
    for (const pat of FORBIDDEN_PATTERNS) {
      if (pat.test(blob)) errors.push(`twist ${tw.id}: matched forbidden pattern ${pat}`);
    }
  }
  for (const subj of EXPECTED_SUBJECTS) {
    if (twistCounts.get(subj) !== 5) {
      errors.push(`Expected 5 twists for ${subj}, got ${twistCounts.get(subj) || 0}`);
    }
  }
}

// Validate 8 Default Quick Macros
if (!Array.isArray(DEFAULT_QUICK_MACROS) || DEFAULT_QUICK_MACROS.length !== 8) {
  errors.push(`Expected 8 default quick macros, got ${DEFAULT_QUICK_MACROS?.length ?? 0}`);
} else {
  for (const m of DEFAULT_QUICK_MACROS) {
    if (!/^\/me [a-z]/.test(m.command)) {
      errors.push(`macro ${m.id}: command must start with "/me " + lowercase: "${m.command}"`);
    }
    if (m.command.length > 180) {
      errors.push(`macro ${m.id}: command exceeds 180 chars (${m.command.length})`);
    }
    if (OTHER_SLASH_CMD.test(m.command)) {
      errors.push(`macro ${m.id}: command contains non-/me slash command`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Validation FAILED with ${errors.length} error(s):`);
  errors.slice(0, 60).forEach((e) => console.error(` - ${e}`));
  if (errors.length > 60) {
    console.error(` ... and ${errors.length - 60} more.`);
  }
  process.exit(1);
}

console.log(
  `Validation PASSED! Subjects: ${CURRICULUM.length}, Lessons: ${totalLessons}, Total /me commands: ${totalMeCommands}, Twists: ${CLASSROOM_TWISTS.length}, Macros: ${DEFAULT_QUICK_MACROS.length}`
);
