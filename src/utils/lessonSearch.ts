import type { FlattenedLesson } from '../types/curriculum';
import { getAllMeCommands } from './exportLesson';

interface SearchEntry {
  lesson: FlattenedLesson;
  title: string;
  subject: string;
  body: string;
  meCount: number;
}

/** Build once per curriculum change rather than rebuilding lesson text on each keystroke. */
export function buildLessonSearchIndex(lessons: FlattenedLesson[]): SearchEntry[] {
  return lessons.map((lesson) => {
    const commands = getAllMeCommands(lesson);
    return {
      lesson,
      title: lesson.title.toLowerCase(),
      subject: lesson.subjectName.toLowerCase(),
      meCount: commands.length,
      body: [
        lesson.yearLabel, lesson.canon, lesson.opening.hook, lesson.opening.context,
        lesson.opening.warmupPrompt.question, lesson.opening.warmupPrompt.answer,
        ...lesson.core.points.flatMap((point) => [point.heading, point.detail]),
        lesson.core.pitfall.mistake, lesson.core.pitfall.correction,
        lesson.practice.activityTitle, lesson.practice.setup, ...lesson.practice.steps,
        lesson.practice.stretchChallenge,
        ...lesson.closing.reviewQA.flatMap((qa) => [qa.question, qa.answer]),
        lesson.closing.homework, lesson.closing.takeaway, ...commands,
      ].join(' ').toLowerCase(),
    };
  });
}

export function searchLessonIndex(index: SearchEntry[], query: string, limit = 12) {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  return index.map((entry) => ({
    lesson: entry.lesson,
    meCount: entry.meCount,
    score: (entry.title.includes(term) ? 10 : 0) + (entry.title.startsWith(term) ? 6 : 0) +
      (entry.subject.includes(term) ? 4 : 0) + (entry.body.includes(term) ? 2 : 0),
  })).filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score).slice(0, limit);
}
