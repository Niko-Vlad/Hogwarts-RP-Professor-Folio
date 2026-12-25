const { test } = require('node:test');
const assert = require('node:assert/strict');
const { ALL_LESSONS } = require('../src/data/index.ts');
const { buildLessonSearchIndex, searchLessonIndex } = require('../src/utils/lessonSearch.ts');

test('search finds homework, practice steps and answers as well as lesson titles', () => {
  const lesson = structuredClone(ALL_LESSONS[0]);
  lesson.closing.homework = 'UniqueHomeworkToken';
  lesson.practice.steps = ['UniquePracticeToken'];
  lesson.opening.warmupPrompt.answer = 'UniqueAnswerToken';
  const index = buildLessonSearchIndex([lesson]);
  for (const query of ['uniquehomeworktoken', 'UniquePracticeToken', '  uniqueanswertoken  ', lesson.title]) {
    assert.equal(searchLessonIndex(index, query)[0]?.lesson.id, lesson.id);
  }
});

test('title matches rank above body matches and search respects the result limit', () => {
  const title = structuredClone(ALL_LESSONS[0]);
  const body = structuredClone(ALL_LESSONS[1]);
  title.title = 'UniqueQuery lesson';
  body.opening.hook = 'A UniqueQuery in the classroom';
  const index = buildLessonSearchIndex([body, title]);
  assert.equal(searchLessonIndex(index, 'uniquequery', 1)[0].lesson, title);
  assert.equal(searchLessonIndex(index, 'uniquequery', 1).length, 1);
  assert.deepEqual(searchLessonIndex(index, '   '), []);
  assert.deepEqual(searchLessonIndex(index, 'no-such-lesson-token'), []);
});
