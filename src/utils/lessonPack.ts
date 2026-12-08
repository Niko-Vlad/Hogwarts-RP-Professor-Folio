import type {
  FlattenedLesson,
  FolioBackupPayload,
  LessonPackFile,
  LessonPackItem,
  LessonPlan,
  SubjectId,
  YearBandKey,
} from '../types/curriculum';
import { parseBackupJson } from './backup';
import { decodeSharedLesson } from './shareLesson';

export const PACK_CODE_PREFIX = 'HOGWARTS_FOLIO_PACK_V1:';
export const MAX_CODE_SHARE_LESSONS = 12;

const VALID_SUBJECTS: SubjectId[] = [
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

const VALID_YEARS: YearBandKey[] = ['y12', 'y34', 'y57'];

export function isValidLessonStructure(item: unknown): item is Record<string, unknown> {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
  const obj = item as Record<string, unknown>;
  if (!VALID_SUBJECTS.includes(obj.subjectId as SubjectId)) return false;
  if (!VALID_YEARS.includes(obj.yearKey as YearBandKey)) return false;
  if (typeof obj.title !== 'string' || !obj.title.trim()) return false;
  if (typeof obj.canon !== 'string') return false;

  const opening = obj.opening as Record<string, unknown> | undefined;
  const core = obj.core as Record<string, unknown> | undefined;
  const practice = obj.practice as Record<string, unknown> | undefined;
  const closing = obj.closing as Record<string, unknown> | undefined;

  if (
    !opening ||
    typeof opening !== 'object' ||
    typeof opening.hook !== 'string' ||
    typeof opening.context !== 'string' ||
    !opening.warmupPrompt ||
    typeof opening.warmupPrompt !== 'object' ||
    !Array.isArray(opening.meCommands)
  ) {
    return false;
  }

  if (
    !core ||
    typeof core !== 'object' ||
    !Array.isArray(core.points) ||
    !core.pitfall ||
    typeof core.pitfall !== 'object' ||
    !Array.isArray(core.meCommands)
  ) {
    return false;
  }

  if (
    !practice ||
    typeof practice !== 'object' ||
    typeof practice.activityTitle !== 'string' ||
    typeof practice.setup !== 'string' ||
    !Array.isArray(practice.steps) ||
    typeof practice.stretchChallenge !== 'string' ||
    !Array.isArray(practice.meCommands)
  ) {
    return false;
  }

  if (
    !closing ||
    typeof closing !== 'object' ||
    !Array.isArray(closing.reviewQA) ||
    typeof closing.homework !== 'string' ||
    typeof closing.takeaway !== 'string' ||
    !Array.isArray(closing.meCommands)
  ) {
    return false;
  }

  return true;
}

export function buildLessonPack(
  lessons: FlattenedLesson[],
  options: { packTitle: string; authorName: string }
): LessonPackFile {
  const cleanTitle = options.packTitle.trim() || 'Hogwarts Faculty Lesson Pack';
  const cleanAuthor = options.authorName.trim() || 'Hogwarts Professor';

  return {
    kind: 'hogwarts-folio-pack',
    version: 1,
    packTitle: cleanTitle,
    authorName: cleanAuthor,
    exportedAt: new Date().toISOString(),
    lessons: lessons.map((l) => ({
      sourceId: l.id,
      origin: l.isCustom ? 'custom' : l.isEdited ? 'builtin-edit' : 'builtin',
      subjectId: l.subjectId,
      yearKey: l.yearKey,
      title: l.title,
      canon: l.canon,
      opening: {
        ...l.opening,
        meCommands: l.opening.meCommands.map((m) => ({ ...m })),
        warmupPrompt: { ...l.opening.warmupPrompt },
      },
      core: {
        ...l.core,
        meCommands: l.core.meCommands.map((m) => ({ ...m })),
        points: l.core.points.map((p) => ({ ...p })),
        pitfall: { ...l.core.pitfall },
      },
      practice: {
        ...l.practice,
        meCommands: l.practice.meCommands.map((m) => ({ ...m })),
        steps: [...l.practice.steps],
      },
      closing: {
        ...l.closing,
        meCommands: l.closing.meCommands.map((m) => ({ ...m })),
        reviewQA: l.closing.reviewQA.map((q) => ({ ...q })),
      },
    })),
  };
}

export function downloadLessonPack(pack: LessonPackFile): void {
  const slug =
    pack.packTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'hogwarts-lesson-pack';

  const blob = new Blob([JSON.stringify(pack, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug}.folio-pack.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function encodeLessonPackCode(pack: LessonPackFile): string {
  const json = JSON.stringify(pack);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `${PACK_CODE_PREFIX}${btoa(binary)}`;
}

function normalizePackItem(raw: Record<string, unknown>, idx: number): LessonPackItem {
  const originRaw = raw.origin;
  const origin: LessonPackItem['origin'] =
    originRaw === 'custom' || originRaw === 'builtin-edit' || originRaw === 'builtin'
      ? originRaw
      : 'custom';
  return {
    sourceId:
      typeof raw.sourceId === 'string' && raw.sourceId.trim()
        ? raw.sourceId
        : typeof raw.id === 'string' && raw.id.trim()
          ? raw.id
          : `pack-item-${idx}`,
    origin,
    subjectId: raw.subjectId as SubjectId,
    yearKey: raw.yearKey as YearBandKey,
    title: String(raw.title).trim(),
    canon: String(raw.canon ?? ''),
    opening: raw.opening as LessonPackItem['opening'],
    core: raw.core as LessonPackItem['core'],
    practice: raw.practice as LessonPackItem['practice'],
    closing: raw.closing as LessonPackItem['closing'],
  };
}

export type ParsedLessonExchangeResult =
  | { ok: true; kind: 'pack'; pack: LessonPackFile }
  | { ok: true; kind: 'backup'; data: Partial<FolioBackupPayload> }
  | { ok: false; error: string };

export function parseLessonExchangeInput(rawText: string): ParsedLessonExchangeResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { ok: false, error: 'Paste a share code or choose a .folio-pack.json file first.' };
  }

  try {
    if (trimmed.startsWith('HOGWARTS_FOLIO_LESSON_V1:')) {
      const single = decodeSharedLesson(trimmed);
      if (!single.ok) return { ok: false, error: single.error };
      const rec = single.record;
      return {
        ok: true,
        kind: 'pack',
        pack: {
          kind: 'hogwarts-folio-pack',
          version: 1,
          packTitle: rec.title,
          authorName: 'Shared Professor',
          exportedAt: new Date().toISOString(),
          lessons: [
            {
              sourceId: rec.id,
              origin: 'custom',
              subjectId: rec.subjectId,
              yearKey: rec.yearKey,
              title: rec.title,
              canon: rec.canon,
              opening: rec.opening,
              core: rec.core,
              practice: rec.practice,
              closing: rec.closing,
            },
          ],
        },
      };
    }

    let jsonText = trimmed;
    if (trimmed.startsWith(PACK_CODE_PREFIX)) {
      const b64 = trimmed.slice(PACK_CODE_PREFIX.length).trim();
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      jsonText = new TextDecoder().decode(bytes);
    }

    const parsed = JSON.parse(jsonText) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'Exchange payload must contain a JSON object or valid share code.' };
    }

    const obj = parsed as Record<string, unknown>;

    if (obj.kind === 'hogwarts-folio-pack') {
      if (!Array.isArray(obj.lessons)) {
        return { ok: false, error: 'Lesson pack is missing a lessons array.' };
      }
      const validItems = obj.lessons
        .filter((item): item is Record<string, unknown> => isValidLessonStructure(item))
        .map((item, idx) => normalizePackItem(item, idx));

      if (validItems.length === 0) {
        return { ok: false, error: 'No valid lessons were found in this lesson pack.' };
      }

      return {
        ok: true,
        kind: 'pack',
        pack: {
          kind: 'hogwarts-folio-pack',
          version: 1,
          packTitle:
            typeof obj.packTitle === 'string' && obj.packTitle.trim()
              ? obj.packTitle.trim()
              : 'Shared Hogwarts Lesson Pack',
          authorName:
            typeof obj.authorName === 'string' && obj.authorName.trim()
              ? obj.authorName.trim()
              : 'Fellow Professor',
          exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
          lessons: validItems,
        },
      };
    }

    if (
      obj.version === 1 &&
      ('taughtIds' in obj || 'customLessons' in obj || 'lessonOverrides' in obj)
    ) {
      const backup = parseBackupJson(jsonText);
      if (!backup.ok) return { ok: false, error: backup.error };
      return { ok: true, kind: 'backup', data: backup.data };
    }

    if (isValidLessonStructure(obj)) {
      const item = normalizePackItem(obj, 0);
      return {
        ok: true,
        kind: 'pack',
        pack: {
          kind: 'hogwarts-folio-pack',
          version: 1,
          packTitle: item.title,
          authorName: 'Shared Professor',
          exportedAt: new Date().toISOString(),
          lessons: [item],
        },
      };
    }

    return { ok: false, error: 'Unrecognized lesson pack or share code format.' };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Could not decode lesson pack.',
    };
  }
}

export function compareLessonContent(
  local: LessonPlan,
  incoming: LessonPackItem
): { identical: boolean; diffFields: string[] } {
  const eq = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
  const diffFields: string[] = [];

  if (local.title.trim() !== incoming.title.trim()) diffFields.push('Title');
  if ((local.canon ?? '').trim() !== (incoming.canon ?? '').trim()) diffFields.push('Canon');
  if (
    local.opening.hook.trim() !== incoming.opening.hook.trim() ||
    local.opening.context.trim() !== incoming.opening.context.trim() ||
    !eq(local.opening.warmupPrompt, incoming.opening.warmupPrompt)
  ) {
    diffFields.push('Opening');
  }
  if (!eq(local.core.points, incoming.core.points) || !eq(local.core.pitfall, incoming.core.pitfall)) {
    diffFields.push('Core Lore');
  }
  if (
    local.practice.activityTitle.trim() !== incoming.practice.activityTitle.trim() ||
    local.practice.setup.trim() !== incoming.practice.setup.trim() ||
    !eq(local.practice.steps, incoming.practice.steps) ||
    local.practice.stretchChallenge.trim() !== incoming.practice.stretchChallenge.trim()
  ) {
    diffFields.push('Practice');
  }
  if (
    !eq(local.closing.reviewQA, incoming.closing.reviewQA) ||
    local.closing.homework.trim() !== incoming.closing.homework.trim() ||
    local.closing.takeaway.trim() !== incoming.closing.takeaway.trim()
  ) {
    diffFields.push('Closing / Homework');
  }
  if (
    !eq(local.opening.meCommands, incoming.opening.meCommands) ||
    !eq(local.core.meCommands, incoming.core.meCommands) ||
    !eq(local.practice.meCommands, incoming.practice.meCommands) ||
    !eq(local.closing.meCommands, incoming.closing.meCommands)
  ) {
    diffFields.push('/me Emotes');
  }

  return { identical: diffFields.length === 0, diffFields };
}
