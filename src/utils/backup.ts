import { isRecord, isSubjectId, isValidLessonStructure } from './lessonValidation';
import { normalizeHouseTheme } from '../data/themes';
import type {
  ClassLogEntry,
  FolioBackupPayload,
  LessonOverrideRecord,
  QuickMacro,
  RosterStudent,
  SubjectId,
  YearBandKey,
} from '../types/curriculum';

export function exportBackupJson(payload: FolioBackupPayload) {
  const dateTag = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `hogwarts-folio-backup-${dateTag}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseBackupJson(
  rawText: string
): { ok: true; data: Partial<FolioBackupPayload> } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawText) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'Backup file must contain a JSON object.' };
    }
    const obj = parsed as Record<string, unknown>;
    if (obj.version !== 1) {
      return { ok: false, error: 'Unsupported backup version.' };
    }

    const result: Partial<FolioBackupPayload> = { version: 1 };

    if (typeof obj.professorName === 'string') result.professorName = obj.professorName;
    if (typeof obj.showChatPreview === 'boolean') result.showChatPreview = obj.showChatPreview;
    if (
      typeof obj.houseTheme === 'string' &&
      ['classic', 'gryffindor', 'slytherin', 'ravenclaw', 'hufflepuff'].includes(obj.houseTheme)
    ) {
      result.houseTheme = normalizeHouseTheme(obj.houseTheme);
    }
    if (obj.surfaceMode === 'dark' || obj.surfaceMode === 'parchment') {
      result.surfaceMode = obj.surfaceMode;
    }
    if (typeof obj.candlesEnabled === 'boolean') result.candlesEnabled = obj.candlesEnabled;
    if (typeof obj.wandTrailEnabled === 'boolean') result.wandTrailEnabled = obj.wandTrailEnabled;
    if (typeof obj.sfxEnabled === 'boolean') result.sfxEnabled = obj.sfxEnabled;
    if (typeof obj.updatedAt === 'number' && Number.isFinite(obj.updatedAt)) result.updatedAt = obj.updatedAt;
    if (Array.isArray(obj.taughtIds)) {
      result.taughtIds = obj.taughtIds.filter((x): x is string => typeof x === 'string');
    }
    if (obj.taughtCounts && typeof obj.taughtCounts === 'object' && !Array.isArray(obj.taughtCounts)) {
      const cleanCounts: Record<string, number> = {};
      for (const [k, v] of Object.entries(obj.taughtCounts as Record<string, unknown>)) {
        if (typeof v === 'number' && Number.isFinite(v) && Math.floor(v) >= 1) {
          cleanCounts[k] = Math.floor(v);
        }
      }
      result.taughtCounts = cleanCounts;
    }
    if (Array.isArray(obj.favoriteIds)) {
      result.favoriteIds = obj.favoriteIds.filter((x): x is string => typeof x === 'string');
    }
    if (Array.isArray(obj.scheduleIds)) {
      result.scheduleIds = obj.scheduleIds.filter((x): x is string => typeof x === 'string');
    }
    if (obj.marginNotes && typeof obj.marginNotes === 'object' && !Array.isArray(obj.marginNotes)) {
      const cleanNotes: Record<string, string> = {};
      for (const [k, v] of Object.entries(obj.marginNotes as Record<string, unknown>)) {
        if (typeof v === 'string') cleanNotes[k] = v;
      }
      result.marginNotes = cleanNotes;
    }
    if ('customLessons' in obj) {
      if (!Array.isArray(obj.customLessons) || obj.customLessons.some(
        (lesson) => !isValidLessonStructure(lesson) || typeof lesson.id !== 'string' || !lesson.id.trim()
      )) {
        return { ok: false, error: 'Backup contains an invalid custom lesson. Nothing was restored.' };
      }
      result.customLessons = obj.customLessons as FolioBackupPayload['customLessons'];
    }
    if ('lessonOverrides' in obj) {
      if (!isRecord(obj.lessonOverrides) || Object.entries(obj.lessonOverrides).some(
        ([id, lesson]) => !isValidLessonStructure(lesson) || lesson.id !== id
      )) {
        return { ok: false, error: 'Backup contains an invalid lesson edit. Nothing was restored.' };
      }
      result.lessonOverrides = obj.lessonOverrides as Record<string, LessonOverrideRecord>;
    }
    if (Array.isArray(obj.hiddenBuiltinIds)) {
      result.hiddenBuiltinIds = obj.hiddenBuiltinIds.filter((x): x is string => typeof x === 'string');
    }
    if (Array.isArray(obj.quickMacros)) {
      result.quickMacros = obj.quickMacros.filter(
        (m): m is QuickMacro =>
          !!m &&
          typeof m === 'object' &&
          typeof (m as { id?: unknown }).id === 'string' &&
          typeof (m as { label?: unknown }).label === 'string' &&
          typeof (m as { command?: unknown }).command === 'string'
      );
    }
    if ('classLogbook' in obj) {
      const validEntry = (entry: unknown): entry is ClassLogEntry =>
        isRecord(entry) && isSubjectId(entry.subjectId) &&
        ['id', 'lessonId', 'lessonTitle', 'subjectName', 'yearLabel', 'taughtAt', 'notes'].every(
          (key) => typeof entry[key] === 'string'
        ) && Number.isFinite(Date.parse(entry.taughtAt as string));
      if (!Array.isArray(obj.classLogbook) || !obj.classLogbook.every(validEntry)) {
        return { ok: false, error: 'Backup contains an invalid logbook entry. Nothing was restored.' };
      }
      result.classLogbook = obj.classLogbook;
    }
    if (obj.readingFontSize === 'sm' || obj.readingFontSize === 'md' || obj.readingFontSize === 'lg') {
      result.readingFontSize = obj.readingFontSize;
    }
    if (obj.readingFontFamily === 'serif' || obj.readingFontFamily === 'sans') {
      result.readingFontFamily = obj.readingFontFamily;
    }
    if (obj.readingWidth === 'narrow' || obj.readingWidth === 'comfortable' || obj.readingWidth === 'wide') {
      result.readingWidth = obj.readingWidth;
    }
    if (typeof obj.castleAtmosphereEnabled === 'boolean') {
      result.castleAtmosphereEnabled = obj.castleAtmosphereEnabled;
    }
    if (
      obj.skyMode === 'auto' ||
      obj.skyMode === 'dawn' ||
      obj.skyMode === 'day' ||
      obj.skyMode === 'dusk' ||
      obj.skyMode === 'night'
    ) {
      result.skyMode = obj.skyMode;
    }
    if (typeof obj.globalHotkeysEnabled === 'boolean') result.globalHotkeysEnabled = obj.globalHotkeysEnabled;
    if (typeof obj.onboardingCompleted === 'boolean') result.onboardingCompleted = obj.onboardingCompleted;
    if (isSubjectId(obj.primarySubjectId)) result.primarySubjectId = obj.primarySubjectId as SubjectId;
    if (
      obj.chatFormat === 'me' ||
      obj.chatFormat === 'asterisk' ||
      obj.chatFormat === 'e' ||
      obj.chatFormat === 'do' ||
      obj.chatFormat === 'plain' ||
      obj.chatFormat === 'custom'
    ) {
      result.chatFormat = obj.chatFormat;
    }
    if (typeof obj.customChatPrefix === 'string') result.customChatPrefix = obj.customChatPrefix;
    if (isSubjectId(obj.lastSubjectId)) result.lastSubjectId = obj.lastSubjectId as SubjectId;
    if (obj.lastYearKey === 'y12' || obj.lastYearKey === 'y34' || obj.lastYearKey === 'y57') {
      result.lastYearKey = obj.lastYearKey as YearBandKey;
    }
    if (typeof obj.lastTopicId === 'string') result.lastTopicId = obj.lastTopicId;
    if (Array.isArray(obj.recentLessonIds)) {
      result.recentLessonIds = obj.recentLessonIds.filter((x): x is string => typeof x === 'string').slice(0, 12);
    }
    if ('classRoster' in obj) {
      const validStudent = (student: unknown): student is RosterStudent =>
        isRecord(student) && typeof student.id === 'string' && typeof student.name === 'string' &&
        typeof student.calledCount === 'number' && Number.isSafeInteger(student.calledCount) && student.calledCount >= 0;
      if (!Array.isArray(obj.classRoster) || !obj.classRoster.every(validStudent)) {
        return { ok: false, error: 'Backup contains an invalid roster entry. Nothing was restored.' };
      }
      result.classRoster = obj.classRoster;
    }

    return { ok: true, data: result };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid JSON syntax.',
    };
  }
}
