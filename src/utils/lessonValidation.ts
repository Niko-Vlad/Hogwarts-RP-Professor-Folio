import type { LessonPlan, SubjectId, YearBandKey } from '../types/curriculum';

const SUBJECTS: readonly string[] = [
  'charms', 'dada', 'potions', 'transfiguration', 'herbology', 'history',
  'astronomy', 'flying', 'beasts', 'divination', 'muggle', 'theory',
];

export const isSubjectId = (value: unknown): value is SubjectId =>
  typeof value === 'string' && SUBJECTS.includes(value);

export const isYearBandKey = (value: unknown): value is YearBandKey =>
  value === 'y12' || value === 'y34' || value === 'y57';

export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

const hasStrings = (value: unknown, keys: string[]): boolean =>
  isRecord(value) && keys.every((key) => typeof value[key] === 'string');

const isQA = (value: unknown) => hasStrings(value, ['question', 'answer']);
const isCommand = (value: unknown) => hasStrings(value, ['label', 'command']);
const isArrayOf = (value: unknown, check: (item: unknown) => boolean): boolean =>
  Array.isArray(value) && value.every(check);

/** Validate every field read by the renderer before accepting imported lessons. */
export function isValidLessonStructure(
  value: unknown
): value is LessonPlan & { subjectId: SubjectId; yearKey: YearBandKey } {
  if (!isRecord(value) || !isSubjectId(value.subjectId) || !isYearBandKey(value.yearKey)) return false;
  if (typeof value.title !== 'string' || !value.title.trim() || typeof value.canon !== 'string') return false;

  const { opening, core, practice, closing } = value;
  return (
    isRecord(opening) && hasStrings(opening, ['hook', 'context']) &&
    isQA(opening.warmupPrompt) && isArrayOf(opening.meCommands, isCommand) &&
    isRecord(core) && isArrayOf(core.points, (point) => hasStrings(point, ['heading', 'detail'])) &&
    hasStrings(core.pitfall, ['mistake', 'correction']) && isArrayOf(core.meCommands, isCommand) &&
    isRecord(practice) && hasStrings(practice, ['activityTitle', 'setup', 'stretchChallenge']) &&
    isArrayOf(practice.steps, (step) => typeof step === 'string') && isArrayOf(practice.meCommands, isCommand) &&
    isRecord(closing) && isArrayOf(closing.reviewQA, isQA) &&
    hasStrings(closing, ['homework', 'takeaway']) && isArrayOf(closing.meCommands, isCommand)
  );
}
