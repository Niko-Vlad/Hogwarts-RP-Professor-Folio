export type YearBandKey = 'y12' | 'y34' | 'y57';

export type SubjectId =
  | 'charms'
  | 'dada'
  | 'potions'
  | 'transfiguration'
  | 'herbology'
  | 'history'
  | 'astronomy'
  | 'flying'
  | 'beasts'
  | 'divination'
  | 'muggle'
  | 'theory';

export type HouseTheme =
  | 'gryffindor'
  | 'slytherin'
  | 'ravenclaw'
  | 'hufflepuff';

export type SurfaceMode = 'dark' | 'parchment';

export type ReadingFontSize = 'sm' | 'md' | 'lg';
export type ReadingFontFamily = 'serif' | 'sans';
export type ReadingWidth = 'narrow' | 'comfortable' | 'wide';
export type ChatFormatStyle = 'me' | 'asterisk' | 'e' | 'do' | 'plain' | 'custom';
export type SkyMode = 'auto' | 'dawn' | 'day' | 'dusk' | 'night';

export interface LessonPackItem {
  sourceId: string;
  origin: 'custom' | 'builtin-edit' | 'builtin';
  subjectId: SubjectId;
  yearKey: YearBandKey;
  title: string;
  canon: string;
  opening: LessonPlan['opening'];
  core: LessonPlan['core'];
  practice: LessonPlan['practice'];
  closing: LessonPlan['closing'];
}

export type PackConflictResolution = 'keep-both' | 'use-theirs' | 'keep-mine';

export interface PackImportEntry {
  item: LessonPackItem;
  resolution?: PackConflictResolution;
}

export interface LessonPackFile {
  kind: 'hogwarts-folio-pack';
  version: 1;
  packTitle: string;
  authorName: string;
  exportedAt: string;
  lessons: LessonPackItem[];
}

export interface RosterStudent {
  id: string;
  name: string;
  calledCount: number;
  profileNotes?: string;
  house?: HouseTheme;
  attendance?: 'present' | 'absent';
}

export interface AttendanceRecord {
  studentId: string;
  name: string;
  status: 'present' | 'absent';
}

export interface MeCommand {
  label: string;
  command: string;
}

export interface QAItem {
  question: string;
  answer: string;
}

export interface CorePoint {
  heading: string;
  detail: string;
}

export interface LessonPlan {
  id: string;
  title: string;
  canon: string;
  opening: {
    meCommands: MeCommand[];
    hook: string;
    context: string;
    warmupPrompt: QAItem;
  };
  core: {
    meCommands: MeCommand[];
    points: CorePoint[];
    pitfall: {
      mistake: string;
      correction: string;
    };
  };
  practice: {
    meCommands: MeCommand[];
    activityTitle: string;
    setup: string;
    steps: string[];
    stretchChallenge: string;
  };
  closing: {
    meCommands: MeCommand[];
    reviewQA: QAItem[];
    homework: string;
    takeaway: string;
  };
}

export interface SubjectCurriculum {
  id: SubjectId;
  name: string;
  shortName: string;
  tagline: string;
  years: Record<YearBandKey, LessonPlan[]>;
}

export interface FlattenedLesson extends LessonPlan {
  subjectId: SubjectId;
  subjectName: string;
  yearKey: YearBandKey;
  yearLabel: string;
  indexInBand: number;
  bandTotal: number;
  isCustom?: boolean;
  isEdited?: boolean;
  createdAt?: number;
  updatedAt?: number;
}

export interface CustomLessonRecord extends LessonPlan {
  subjectId: SubjectId;
  yearKey: YearBandKey;
  isCustom: true;
  createdAt: number;
  updatedAt: number;
}

export interface LessonOverrideRecord extends LessonPlan {
  subjectId: SubjectId;
  yearKey: YearBandKey;
  updatedAt: number;
}

export interface QuickMacro {
  id: string;
  label: string;
  command: string;
}

export interface ClassLogEntry {
  attendance?: AttendanceRecord[];
  id: string;
  lessonId: string;
  lessonTitle: string;
  subjectId: SubjectId;
  subjectName: string;
  yearLabel: string;
  taughtAt: string;
  notes: string;
}

export interface FolioBackupPayload {
  version: 1;
  exportedAt: string;
  professorName: string;
  showChatPreview: boolean;
  houseTheme: HouseTheme;
  surfaceMode: SurfaceMode;
  candlesEnabled?: boolean;
  wandTrailEnabled?: boolean;
  sfxEnabled?: boolean;
  taughtIds: string[];
  taughtCounts?: Record<string, number>;
  favoriteIds: string[];
  scheduleIds: string[];
  marginNotes: Record<string, string>;
  customLessons: CustomLessonRecord[];
  lessonOverrides?: Record<string, LessonOverrideRecord>;
  hiddenBuiltinIds?: string[];
  quickMacros?: QuickMacro[];
  classLogbook?: ClassLogEntry[];
  readingFontSize?: ReadingFontSize;
  readingFontFamily?: ReadingFontFamily;
  readingWidth?: ReadingWidth;
  castleAtmosphereEnabled?: boolean;
  skyMode?: SkyMode;
  globalHotkeysEnabled?: boolean;
  onboardingCompleted?: boolean;
  primarySubjectId?: SubjectId;
  chatFormat?: ChatFormatStyle;
  customChatPrefix?: string;
  lastSubjectId?: SubjectId;
  lastYearKey?: YearBandKey;
  lastTopicId?: string;
  recentLessonIds?: string[];
  classRoster?: RosterStudent[];
  updatedAt?: number;
}
