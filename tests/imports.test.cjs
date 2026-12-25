const { test } = require('node:test');
const assert = require('node:assert/strict');
const { ALL_LESSONS } = require('../src/data/index.ts');
const { parseBackupJson } = require('../src/utils/backup.ts');
const { isValidLessonStructure } = require('../src/utils/lessonValidation.ts');
const { encodeSharedLesson, decodeSharedLesson } = require('../src/utils/shareLesson.ts');
const { buildLessonPack, parseLessonExchangeInput, encodeLessonPackCode } = require('../src/utils/lessonPack.ts');

const fixture = () => structuredClone(ALL_LESSONS[0]);
const pack = (lessons) => ({ kind: 'hogwarts-folio-pack', version: 1, lessons });

test('every built-in lesson passes the shared validator and survives share-code round trip', () => {
  assert.equal(ALL_LESSONS.length, 360);
  for (const lesson of ALL_LESSONS) {
    assert.equal(isValidLessonStructure(lesson), true, lesson.id);
    const result = decodeSharedLesson(encodeSharedLesson(lesson));
    assert.equal(result.ok, true, lesson.id);
    assert.deepEqual(result.record.opening, lesson.opening);
  }
});

test('full curriculum pack survives JSON and Unicode share-code round trips', () => {
  const original = buildLessonPack(ALL_LESSONS, { packTitle: 'Lærernes leksjoner 🦉', authorName: 'Bjørn' });
  for (const input of [JSON.stringify(original), encodeLessonPackCode(original)]) {
    const result = parseLessonExchangeInput(input);
    assert.equal(result.ok, true);
    assert.deepEqual(result.pack, original);
  }
});

const corruptions = {
  'null phase': (l) => { l.opening = null; },
  'array phase': (l) => { l.core = []; },
  'missing warmup answer': (l) => { delete l.opening.warmupPrompt.answer; },
  'null emote': (l) => { l.opening.meCommands = [null]; },
  'non-string emote': (l) => { l.core.meCommands = [{ label: 'test', command: 10 }]; },
  'null core point': (l) => { l.core.points = [null]; },
  'missing pitfall correction': (l) => { l.core.pitfall = { mistake: 'test' }; },
  'object practice step': (l) => { l.practice.steps = [{}]; },
  'non-string review answer': (l) => { l.closing.reviewQA = [{ question: 'test', answer: 42 }]; },
  'unknown subject': (l) => { l.subjectId = 'unknown'; },
  'unknown year': (l) => { l.yearKey = 'unknown'; },
};

for (const [name, corrupt] of Object.entries(corruptions)) {
  test(`all import paths reject ${name} without applying a partial import`, () => {
    const broken = fixture();
    corrupt(broken);
    assert.equal(isValidLessonStructure(broken), false);
    assert.equal(decodeSharedLesson(JSON.stringify(broken)).ok, false);
    assert.equal(decodeSharedLesson(encodeSharedLesson(broken)).ok, false);
    const mixed = parseLessonExchangeInput(JSON.stringify(pack([fixture(), broken])));
    assert.equal(mixed.ok, false);
    assert.match(mixed.error, /Lesson 2/);
    assert.equal(parseBackupJson(JSON.stringify({ version: 1, customLessons: [broken] })).ok, false);
    assert.equal(parseBackupJson(JSON.stringify({ version: 1, lessonOverrides: { [broken.id]: broken } })).ok, false);
  });
}

test('valid existing backups and empty user collections remain supported', () => {
  const lesson = fixture();
  const original = { version: 1, customLessons: [lesson], lessonOverrides: { [lesson.id]: lesson } };
  assert.deepEqual(parseBackupJson(JSON.stringify(original)), { ok: true, data: original });
  assert.equal(parseBackupJson('{"version":1,"customLessons":[],"lessonOverrides":{}}').ok, true);
});

test('reject unsupported formats and malformed lesson containers', () => {
  assert.equal(parseLessonExchangeInput(JSON.stringify({ ...pack([fixture()]), version: 2 })).ok, false);
  assert.equal(decodeSharedLesson(JSON.stringify({ ...fixture(), v: 2 })).ok, false);
  for (const raw of ['null', '[]', '{}', '{', '{"version":2}', '{"version":1,"customLessons":null}']) {
    assert.equal(parseBackupJson(raw).ok, false, raw);
  }
});

test('logbook restore validates fields needed by Markdown and CSV exports', () => {
  const entry = {
    id: 'session', lessonId: 'lesson', lessonTitle: 'Charms', subjectId: 'charms',
    subjectName: 'Charms', yearLabel: 'Years 1–2', taughtAt: '2026-12-25T12:00:00Z', notes: 'Class notes',
  };
  assert.equal(parseBackupJson(JSON.stringify({ version: 1, classLogbook: [entry] })).ok, true);
  for (const overrides of [{ notes: null }, { taughtAt: 'invalid date' }, { subjectName: 42 }]) {
    assert.equal(parseBackupJson(JSON.stringify({ version: 1, classLogbook: [{ ...entry, ...overrides }] })).ok, false);
  }
});

test('roster restore rejects negative and fractional call counts', () => {
  for (const count of [-1, 0.5, '2']) {
    assert.equal(parseBackupJson(JSON.stringify({ version: 1, classRoster: [{ id: 'student', name: 'Test', calledCount: count }] })).ok, false);
  }
  assert.equal(parseBackupJson('{"version":1,"classRoster":[{"id":"student","name":"Test","calledCount":0}]}').ok, true);
});
