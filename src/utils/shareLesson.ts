import { isValidLessonStructure } from './lessonValidation';
import type { CustomLessonRecord, FlattenedLesson, SubjectId, YearBandKey } from '../types/curriculum';

const SHARE_PREFIX = 'HOGWARTS_FOLIO_LESSON_V1:';

export function encodeSharedLesson(lesson: FlattenedLesson): string {
  const payload = {
    v: 1,
    subjectId: lesson.subjectId,
    yearKey: lesson.yearKey,
    title: lesson.title,
    canon: lesson.canon,
    opening: lesson.opening,
    core: lesson.core,
    practice: lesson.practice,
    closing: lesson.closing,
  };
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `${SHARE_PREFIX}${btoa(binary)}`;
}

export function decodeSharedLesson(
  raw: string
): { ok: true; record: CustomLessonRecord } | { ok: false; error: string } {
  try {
    const trimmed = raw.trim();
    if (!trimmed) return { ok: false, error: 'Paste a shared lesson code first.' };

    let parsed: Record<string, unknown>;
    if (trimmed.startsWith(SHARE_PREFIX)) {
      const b64 = trimmed.slice(SHARE_PREFIX.length).trim();
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const json = new TextDecoder().decode(bytes);
      parsed = JSON.parse(json) as Record<string, unknown>;
    } else if (trimmed.startsWith('{')) {
      parsed = JSON.parse(trimmed) as Record<string, unknown>;
    } else {
      return { ok: false, error: 'Unrecognized share code format.' };
    }

    if (parsed && 'v' in parsed && parsed.v !== 1) {
      return { ok: false, error: 'Unsupported shared lesson version.' };
    }
    if (!isValidLessonStructure(parsed)) {
      return { ok: false, error: 'Shared lesson contains incomplete or invalid lesson fields.' };
    }

    const now = Date.now();
    const record: CustomLessonRecord = {
      id: `shared-${now}-${Math.random().toString(36).slice(2, 6)}`,
      subjectId: parsed.subjectId as SubjectId,
      yearKey: parsed.yearKey as YearBandKey,
      title: parsed.title,
      canon: parsed.canon,
      opening: parsed.opening as CustomLessonRecord['opening'],
      core: parsed.core as CustomLessonRecord['core'],
      practice: parsed.practice as CustomLessonRecord['practice'],
      closing: parsed.closing as CustomLessonRecord['closing'],
      isCustom: true,
      createdAt: now,
      updatedAt: now,
    };

    return { ok: true, record };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid shared lesson snippet.',
    };
  }
}
