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
    if (typeof obj.updatedAt === 'number') result.updatedAt = obj.updatedAt;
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
    if (Array.isArray(obj.customLessons)) {
      result.customLessons = obj.customLessons.filter(
        (c): c is FolioBackupPayload['customLessons'][number] =>
          !!c &&
          typeof c === 'object' &&
          typeof (c as { id?: unknown }).id === 'string' &&
          typeof (c as { title?: unknown }).title === 'string' &&
          typeof (c as { subjectId?: unknown }).subjectId === 'string' &&
          typeof (c as { yearKey?: unknown }).yearKey === 'string' &&
          typeof (c as { opening?: unknown }).opening === 'object' &&
          typeof (c as { core?: unknown }).core === 'object' &&
          typeof (c as { practice?: unknown }).practice === 'object' &&
          typeof (c as { closing?: unknown }).closing === 'object'
      );
    }
    if (obj.lessonOverrides && typeof obj.lessonOverrides === 'object' && !Array.isArray(obj.lessonOverrides)) {
      const cleanOverrides: Record<string, LessonOverrideRecord> = {};
      for (const [k, v] of Object.entries(obj.lessonOverrides as Record<string, unknown>)) {
        if (
          v &&
          typeof v === 'object' &&
          typeof (v as { id?: unknown }).id === 'string' &&
          typeof (v as { title?: unknown }).title === 'string' &&
          typeof (v as { subjectId?: unknown }).subjectId === 'string' &&
          typeof (v as { yearKey?: unknown }).yearKey === 'string' &&
          typeof (v as { opening?: unknown }).opening === 'object' &&
          typeof (v as { core?: unknown }).core === 'object' &&
          typeof (v as { practice?: unknown }).practice === 'object' &&
          typeof (v as { closing?: unknown }).closing === 'object'
        ) {
          cleanOverrides[k] = v as LessonOverrideRecord;
        }
      }
      result.lessonOverrides = cleanOverrides;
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
    if (Array.isArray(obj.classLogbook)) {
      result.classLogbook = obj.classLogbook.filter(
        (e): e is ClassLogEntry =>
          !!e &&
          typeof e === 'object' &&
          typeof (e as { id?: unknown }).id === 'string' &&
          typeof (e as { lessonId?: unknown }).lessonId === 'string' &&
          typeof (e as { lessonTitle?: unknown }).lessonTitle === 'string' &&
          typeof (e as { taughtAt?: unknown }).taughtAt === 'string'
      );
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
    if (typeof obj.primarySubjectId === 'string') result.primarySubjectId = obj.primarySubjectId as SubjectId;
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
    if (typeof obj.lastSubjectId === 'string') result.lastSubjectId = obj.lastSubjectId as SubjectId;
    if (obj.lastYearKey === 'y12' || obj.lastYearKey === 'y34' || obj.lastYearKey === 'y57') {
      result.lastYearKey = obj.lastYearKey as YearBandKey;
    }
    if (typeof obj.lastTopicId === 'string') result.lastTopicId = obj.lastTopicId;
    const progress = obj.presentationProgress;
    if (progress && typeof progress === 'object' && 'lessonId' in progress && 'cueKey' in progress &&
        typeof progress.lessonId === 'string' && typeof progress.cueKey === 'string') {
      result.presentationProgress = { lessonId: progress.lessonId, cueKey: progress.cueKey };
    } else if ('presentationProgress' in obj) {
      result.presentationProgress = null;
    }
    if (Array.isArray(obj.recentLessonIds)) {
      result.recentLessonIds = obj.recentLessonIds.filter((x): x is string => typeof x === 'string').slice(0, 12);
    }
    if (Array.isArray(obj.classRoster)) {
      result.classRoster = obj.classRoster.filter(
        (r): r is RosterStudent =>
          !!r &&
          typeof r === 'object' &&
          typeof (r as { id?: unknown }).id === 'string' &&
          typeof (r as { name?: unknown }).name === 'string' &&
          typeof (r as { calledCount?: unknown }).calledCount === 'number'
      );
    }

    return { ok: true, data: result };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid JSON syntax.',
    };
  }
}
