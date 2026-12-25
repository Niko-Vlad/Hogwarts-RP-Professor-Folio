import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { CURRICULUM, ALL_LESSONS, YEAR_LABELS } from './data';
import { HOUSE_THEMES, normalizeHouseTheme } from './data/themes';
import { DEFAULT_QUICK_MACROS } from './data/defaultMacros';
import type { SpellId } from './data/spellbook';
import type {
  ChatFormatStyle,
  ClassLogEntry,
  CustomLessonRecord,
  FlattenedLesson,
  FolioBackupPayload,
  HouseTheme,
  LessonOverrideRecord,
  LessonPackFile,
  LessonPlan,
  PackImportEntry,
  QuickMacro,
  ReadingFontFamily,
  ReadingFontSize,
  ReadingWidth,
  RosterStudent,
  SkyMode,
  SubjectId,
  SurfaceMode,
  YearBandKey,
} from './types/curriculum';
import { useLocalStorage } from './hooks/useLocalStorage';
import { CastleAtmosphere, resolveSkyPhase } from './components/CastleAtmosphere';
import { CandlesCanvas, type CandleSpellCommand } from './components/CandlesCanvas';
import { SubjectMagicLayer } from './components/SubjectMagicLayer';
import { GoldenSnitchScroll } from './components/GoldenSnitchScroll';
import { WizardingEffectsOverlay } from './components/WizardingEffectsOverlay';
import { RestrictedSectionModal } from './components/RestrictedSectionModal';
import { WandTrail } from './components/WandTrail';
import { Header } from './components/Header';
import { Sidebar, type LessonFilter } from './components/Sidebar';
import { TeachingDock } from './components/TeachingDock';
import { CommandPalette } from './components/CommandPalette';
import { AppearancePopover } from './components/AppearancePopover';
import { ToolsPopover } from './components/ToolsPopover';
import { MiniCompanionView } from './components/MiniCompanionView';
import { TeleprompterModal } from './components/TeleprompterModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { LessonFolio } from './components/LessonFolio';
import { LiveMeLaunchpad } from './components/LiveMeLaunchpad';
import { ClassroomCompanionRail, type CompanionTab } from './components/ClassroomCompanionRail';
import { ShareLessonModal } from './components/ShareLessonModal';
import {
  LessonEditorModal,
  type LessonEditorMode,
  type LessonEditorResult,
} from './components/LessonEditorModal';
import { ProfessorModal, type SettingsTab } from './components/ProfessorModal';
import type { AmbientChannelsMap } from './components/SoundMixerPopover';
import { TermLogbookModal } from './components/TermLogbookModal';
import { AppointmentLetterModal } from './components/AppointmentLetterModal';
import { LessonExchangeModal } from './components/LessonExchangeModal';
import { CastRollModal } from './components/CastRollModal';
import { Toast, type ToastState } from './components/Toast';
import { emitWandSparks } from './utils/sparks';
import { downloadLessonMarkdown, getAllMeCommands } from './utils/exportLesson';
import { exportBlackboardHandoutPng } from './utils/exportHandoutPng';
import { formatEmoteForChat } from './utils/chatFormat';
import { parseLessonExchangeInput } from './utils/lessonPack';
import { exportBackupJson, parseBackupJson } from './utils/backup';
import { encodeSharedLesson } from './utils/shareLesson';
import { flushFolioDataBeacon, loadFolioDataFromDisk, saveFolioDataToDisk } from './utils/diskSync';
import { getDesktopBridge, isElectronDesktop } from './utils/desktopBridge';
import { soundEngine, type AmbientChannelId, type AmbientChannelState } from './utils/soundEngine';

async function copyText(text: string): Promise<boolean> {
  const desktop = getDesktopBridge();
  if (desktop) {
    try {
      const ok = await desktop.writeClipboard(text);
      if (ok) return true;
    } catch {
      // fall through to browser clipboard
    }
  }
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

const INITIAL_AMBIENT: AmbientChannelsMap = {
  hearth: { enabled: false, volume: 0.55 },
  rain: { enabled: false, volume: 0.45 },
  cauldron: { enabled: false, volume: 0.45 },
  wind: { enabled: false, volume: 0.4 },
};

function mergeTaughtCountsWithLegacyIds(
  counts: Record<string, number> | undefined,
  legacyIds: string[] | undefined
): Record<string, number> {
  const next: Record<string, number> = {};
  if (counts) {
    for (const [k, v] of Object.entries(counts)) {
      if (typeof v === 'number' && Number.isFinite(v) && Math.floor(v) >= 1) {
        next[k] = Math.floor(v);
      }
    }
  }
  if (Array.isArray(legacyIds)) {
    for (const id of legacyIds) {
      if (typeof id === 'string' && !(id in next)) {
        next[id] = 1;
      }
    }
  }
  return next;
}

function readInitialTaughtCounts(): Record<string, number> {
  try {
    const rawCounts = window.localStorage.getItem('clr_hogwarts_taught_counts_v1');
    const parsedCounts = rawCounts ? (JSON.parse(rawCounts) as Record<string, number>) : undefined;
    const rawLegacy = window.localStorage.getItem('clr_hogwarts_taught_v1');
    const parsedLegacy = rawLegacy ? (JSON.parse(rawLegacy) as string[]) : undefined;
    return mergeTaughtCountsWithLegacyIds(parsedCounts, parsedLegacy);
  } catch {
    return {};
  }
}

export default function App() {
  const [taughtCounts, setTaughtCounts] = useLocalStorage<Record<string, number>>(
    'clr_hogwarts_taught_counts_v1',
    readInitialTaughtCounts()
  );
  const [favoriteArray, setFavoriteArray] = useLocalStorage<string[]>('clr_hogwarts_favs_v1', []);
  const [scheduleArray, setScheduleArray] = useLocalStorage<string[]>('clr_hogwarts_schedule_v1', []);
  const [customLessons, setCustomLessons] = useLocalStorage<CustomLessonRecord[]>('clr_hogwarts_custom_v1', []);
  const [lessonOverrides, setLessonOverrides] = useLocalStorage<Record<string, LessonOverrideRecord>>(
    'clr_hogwarts_overrides_v1',
    {}
  );
  const [hiddenBuiltinIds, setHiddenBuiltinIds] = useLocalStorage<string[]>(
    'clr_hogwarts_hidden_builtins_v1',
    []
  );
  const hiddenBuiltinSet = useMemo(() => new Set(hiddenBuiltinIds), [hiddenBuiltinIds]);
  const [marginNotes, setMarginNotes] = useLocalStorage<Record<string, string>>('clr_hogwarts_notes_v1', {});
  const [quickMacros, setQuickMacros] = useLocalStorage<QuickMacro[]>(
    'clr_hogwarts_macros_v1',
    DEFAULT_QUICK_MACROS
  );
  const [classLogbook, setClassLogbook] = useLocalStorage<ClassLogEntry[]>('clr_hogwarts_logbook_v1', []);
  const [rawHouseTheme, setRawHouseTheme] = useLocalStorage<HouseTheme>('clr_hogwarts_house_v1', 'gryffindor');
  const houseTheme = normalizeHouseTheme(rawHouseTheme);
  const setHouseTheme = useCallback(
    (next: HouseTheme) => setRawHouseTheme(normalizeHouseTheme(next)),
    [setRawHouseTheme]
  );
  const [restrictedUnlocked, setRestrictedUnlocked] = useLocalStorage<boolean>(
    'clr_hogwarts_restricted_v1',
    false
  );
  const [surfaceMode, setSurfaceMode] = useLocalStorage<SurfaceMode>('clr_hogwarts_surface_v1', 'dark');
  const [candlesEnabled, setCandlesEnabled] = useLocalStorage<boolean>('clr_hogwarts_candles_v1', true);
  const [castleAtmosphereEnabled, setCastleAtmosphereEnabled] = useLocalStorage<boolean>(
    'clr_hogwarts_castle_atm_v1',
    true
  );
  const [skyMode, setSkyMode] = useLocalStorage<SkyMode>('clr_hogwarts_sky_mode_v1', 'auto');
  const [wandTrailEnabled, setWandTrailEnabled] = useLocalStorage<boolean>('clr_hogwarts_wand_trail_v1', false);
  const [sfxEnabled, setSfxEnabled] = useLocalStorage<boolean>('clr_hogwarts_sfx_v1', true);
  const [professorName, setProfessorName] = useLocalStorage<string>('clr_hogwarts_prof_name_v1', '');
  const [showChatPreview, setShowChatPreview] = useLocalStorage<boolean>('clr_hogwarts_chat_preview_v1', true);
  const [chatFormat, setChatFormat] = useLocalStorage<ChatFormatStyle>('clr_hogwarts_chat_format_v1', 'me');
  const [customChatPrefix, setCustomChatPrefix] = useLocalStorage<string>('clr_hogwarts_chat_prefix_v1', '/me');
  const [onboardingCompleted, setOnboardingCompleted] = useLocalStorage<boolean>('clr_hogwarts_onboarded_v1', false);
  const [primarySubjectId, setPrimarySubjectId] = useLocalStorage<SubjectId>('clr_hogwarts_primary_subject_v1', 'charms');
  const [liveMode, setLiveMode] = useLocalStorage<boolean>('clr_hogwarts_live_mode_v1', false);
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage<boolean>(
    'clr_hogwarts_sidebar_collapsed_v1',
    false
  );
  const [readingFontSize, setReadingFontSize] = useLocalStorage<ReadingFontSize>(
    'clr_hogwarts_font_size_v1',
    'md'
  );
  const [readingFontFamily, setReadingFontFamily] = useLocalStorage<ReadingFontFamily>(
    'clr_hogwarts_reading_font_v1',
    'serif'
  );
  const [readingWidth, setReadingWidth] = useLocalStorage<ReadingWidth>(
    'clr_hogwarts_reading_width_v1',
    'comfortable'
  );
  const [globalHotkeysEnabled, setGlobalHotkeysEnabled] = useLocalStorage<boolean>(
    'clr_hogwarts_global_hotkeys_v1',
    false
  );
  const [recentLessonIds, setRecentLessonIds] = useLocalStorage<string[]>('clr_hogwarts_recents_v1', []);
  const [classRoster, setClassRoster] = useLocalStorage<RosterStudent[]>('clr_hogwarts_roster_v1', []);
  const eligibleStudents = classRoster.filter((s) => s.attendance !== 'absent');
  const [activeStudentId, setActiveStudentId] = useState<string | null>(null);

  const [subjectId, setSubjectId] = useLocalStorage<SubjectId>('clr_hogwarts_last_subject_v1', 'charms');
  const [yearKey, setYearKey] = useLocalStorage<YearBandKey>('clr_hogwarts_last_year_v1', 'y12');
  const [topicId, setTopicId] = useLocalStorage<string>(
    'clr_hogwarts_last_topic_v1',
    ALL_LESSONS[0]?.id ?? 'ch-12-1'
  );

  const [checkedBeatsByLesson, setCheckedBeatsByLesson] = useLocalStorage<Record<string, Record<string, boolean>>>(
    'clr_hogwarts_beats_v1',
    {}
  );
  const [copiedCommands, setCopiedCommands] = useState<Record<string, boolean>>({});

  const [searchQuery, setSearchQuery] = useState('');
  const [lessonFilter, setLessonFilter] = useState<LessonFilter>('all');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [companionTab, setCompanionTab] = useState<CompanionTab | null>(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [macrosOpen, setMacrosOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [miniMode, setMiniMode] = useState(false);
  const [teleprompterOpen, setTeleprompterOpen] = useState(false);
  const [professorModalOpen, setProfessorModalOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTab>('profile');
  const [logbookModalOpen, setLogbookModalOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [appointmentFirstRun, setAppointmentFirstRun] = useState(false);
  const [exchangeState, setExchangeState] = useState<{
    open: boolean;
    tab: 'export' | 'import';
    preselectCurrent: boolean;
    pendingPack: LessonPackFile | null;
  }>({ open: false, tab: 'export', preselectCurrent: false, pendingPack: null });
  const [castRollOpen, setCastRollOpen] = useState(false);
  const [dragFileOver, setDragFileOver] = useState(false);
  const [diskDataPath, setDiskDataPath] = useState<string>('');
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    description: string;
    confirmLabel: string;
    destructive?: boolean;
    onConfirm: () => void;
  } | null>(null);
  const [editorState, setEditorState] = useState<{
    open: boolean;
    mode: LessonEditorMode;
    sourceLesson: FlattenedLesson | null;
  }>({ open: false, mode: 'create', sourceLesson: null });
  const [toast, setToast] = useState<ToastState | null>(null);
  const [flashMode, setFlashMode] = useState<'lumos' | 'nox' | null>(null);
  const [restrictedOpen, setRestrictedOpen] = useState(false);
  const [marauderMapActive, setMarauderMapActive] = useState(false);
  const [leviosaActive, setLeviosaActive] = useState(false);
  const [peevesActive, setPeevesActive] = useState(false);
  const [patronusPulseId, setPatronusPulseId] = useState(0);
  const [owlFlightId, setOwlFlightId] = useState(0);
  const [timeTurnerPulseId, setTimeTurnerPulseId] = useState(0);
  const [obliviatePulseId, setObliviatePulseId] = useState(0);
  const [riddikulusPulseId, setRiddikulusPulseId] = useState(0);
  const [candleCommand, setCandleCommand] = useState<CandleSpellCommand | null>(null);

  const [masterVolume, setMasterVolume] = useState(0.5);
  const [ambientChannels, setAmbientChannels] = useState<AmbientChannelsMap>(INITIAL_AMBIENT);
  const [diskSyncStatus, setDiskSyncStatus] = useState<'synced' | 'syncing' | 'browser-only'>('browser-only');
  const [diskSyncAvailable, setDiskSyncAvailable] = useState(false);
  const [diskHydrated, setDiskHydrated] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const lastTopicRef = useRef<string>(topicId);
  const onboardingCheckedRef = useRef(false);
  const latestPayloadRef = useRef<FolioBackupPayload | null>(null);
  const dragDepthRef = useRef(0);

  const taughtIds = useMemo(
    () => new Set(Object.keys(taughtCounts).filter((k) => (taughtCounts[k] ?? 0) > 0)),
    [taughtCounts]
  );
  const taughtArray = useMemo(() => Array.from(taughtIds), [taughtIds]);
  const favoriteIds = useMemo(() => new Set(favoriteArray), [favoriteArray]);
  const scheduleIds = useMemo(() => new Set(scheduleArray), [scheduleArray]);

  const showToast = useCallback(
    (msg: string, action?: { label: string; onAction: () => void }) => {
      setToast(
        action ? { message: msg, actionLabel: action.label, onAction: action.onAction } : { message: msg }
      );
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => setToast(null), action ? 4800 : 2300);
    },
    []
  );

  // Sync body attributes for House, Surface, Typography & Electron Desktop
  useEffect(() => {
    document.body.setAttribute('data-electron', isElectronDesktop() ? 'true' : 'false');
  }, []);

  useEffect(() => {
    if ((rawHouseTheme as string) === 'classic') {
      setRawHouseTheme('gryffindor');
    }
  }, [rawHouseTheme, setRawHouseTheme]);

  useEffect(() => {
    document.body.setAttribute('data-house', houseTheme);
  }, [houseTheme]);

  useEffect(() => {
    document.body.setAttribute('data-surface', surfaceMode);
    getDesktopBridge()?.setTitleBarSurface(surfaceMode);
  }, [surfaceMode]);

  useEffect(() => {
    document.body.setAttribute('data-font-size', readingFontSize);
  }, [readingFontSize]);

  useEffect(() => {
    document.body.setAttribute('data-reading-font', readingFontFamily);
  }, [readingFontFamily]);

  useEffect(() => {
    document.body.setAttribute('data-reading-width', readingWidth);
  }, [readingWidth]);

  useEffect(() => {
    return () => soundEngine.stopAllAmbient();
  }, []);

  // Hydrate from local disk (folio-data.json via Electron server or Vite dev middleware)
  useEffect(() => {
    let active = true;
    loadFolioDataFromDisk()
      .then((res) => {
        if (!active) return;
        if (!res.available) {
          setDiskSyncAvailable(false);
          setDiskSyncStatus('browser-only');
          return;
        }
        setDiskSyncAvailable(true);
        setDiskSyncStatus('synced');
        if (res.dataPath) setDiskDataPath(res.dataPath);
        if (res.recoveredFromBackup) {
          showToast('Recovered your Folio automatically from backup.');
        }
        if (res.exists && res.data && typeof res.data === 'object') {
          const d = res.data;
          if (typeof d.professorName === 'string') setProfessorName(d.professorName);
          if (typeof d.showChatPreview === 'boolean') setShowChatPreview(d.showChatPreview);
          if (d.chatFormat) setChatFormat(d.chatFormat);
          if (typeof d.customChatPrefix === 'string') setCustomChatPrefix(d.customChatPrefix);
          if (typeof d.onboardingCompleted === 'boolean') setOnboardingCompleted(d.onboardingCompleted);
          if (d.primarySubjectId) setPrimarySubjectId(d.primarySubjectId);
          if (d.houseTheme) setHouseTheme(d.houseTheme);
          if (d.surfaceMode) setSurfaceMode(d.surfaceMode);
          if (typeof d.candlesEnabled === 'boolean') setCandlesEnabled(d.candlesEnabled);
          if (typeof d.castleAtmosphereEnabled === 'boolean') {
            setCastleAtmosphereEnabled(d.castleAtmosphereEnabled);
          }
          if (d.skyMode) setSkyMode(d.skyMode);
          if (typeof d.wandTrailEnabled === 'boolean') setWandTrailEnabled(d.wandTrailEnabled);
          if (typeof d.sfxEnabled === 'boolean') setSfxEnabled(d.sfxEnabled);
          if (d.taughtCounts || Array.isArray(d.taughtIds)) {
            setTaughtCounts(mergeTaughtCountsWithLegacyIds(d.taughtCounts, d.taughtIds));
          }
          if (Array.isArray(d.favoriteIds)) setFavoriteArray(d.favoriteIds);
          if (Array.isArray(d.scheduleIds)) setScheduleArray(d.scheduleIds);
          if (d.marginNotes && typeof d.marginNotes === 'object') setMarginNotes(d.marginNotes);
          if (Array.isArray(d.customLessons)) setCustomLessons(d.customLessons);
          if (d.lessonOverrides && typeof d.lessonOverrides === 'object') setLessonOverrides(d.lessonOverrides);
          if (Array.isArray(d.hiddenBuiltinIds)) setHiddenBuiltinIds(d.hiddenBuiltinIds);
          if (Array.isArray(d.quickMacros) && d.quickMacros.length > 0) setQuickMacros(d.quickMacros);
          if (Array.isArray(d.classLogbook)) setClassLogbook(d.classLogbook);
          if (d.readingFontSize) setReadingFontSize(d.readingFontSize);
          if (d.readingFontFamily) setReadingFontFamily(d.readingFontFamily);
          if (d.readingWidth) setReadingWidth(d.readingWidth);
          if (typeof d.globalHotkeysEnabled === 'boolean') setGlobalHotkeysEnabled(d.globalHotkeysEnabled);
          if (d.lastSubjectId) setSubjectId(d.lastSubjectId);
          if (d.lastYearKey) setYearKey(d.lastYearKey);
          if (typeof d.lastTopicId === 'string') setTopicId(d.lastTopicId);
          if (Array.isArray(d.recentLessonIds)) setRecentLessonIds(d.recentLessonIds);
          if (Array.isArray(d.classRoster)) setClassRoster(d.classRoster);
        }
      })
      .catch(() => {
        if (active) {
          setDiskSyncAvailable(false);
          setDiskSyncStatus('browser-only');
        }
      })
      .finally(() => {
        if (active) setDiskHydrated(true);
      });
    void getDesktopBridge()
      ?.getDataPath()
      .then((p) => {
        if (active && p) setDiskDataPath(p);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Show Faculty Appointment Letter on first run for fresh profiles (wait for disk hydration first)
  useEffect(() => {
    if (!diskHydrated || onboardingCheckedRef.current) return;
    onboardingCheckedRef.current = true;
    if (!onboardingCompleted) {
      const hasExistingData =
        professorName.trim() !== '' ||
        taughtArray.length > 0 ||
        customLessons.length > 0 ||
        Object.keys(lessonOverrides).length > 0;
      if (hasExistingData) {
        setOnboardingCompleted(true);
      } else {
        setAppointmentFirstRun(true);
        setAppointmentOpen(true);
      }
    }
  }, [
    diskHydrated,
    onboardingCompleted,
    professorName,
    taughtArray.length,
    customLessons.length,
    lessonOverrides,
    setOnboardingCompleted,
  ]);

  const currentPayload = useMemo<FolioBackupPayload>(
    () => ({
      version: 1,
      exportedAt: new Date().toISOString(),
      updatedAt: Date.now(),
      professorName,
      showChatPreview,
      chatFormat,
      customChatPrefix,
      onboardingCompleted,
      primarySubjectId,
      houseTheme,
      surfaceMode,
      candlesEnabled,
      castleAtmosphereEnabled,
      skyMode,
      wandTrailEnabled,
      sfxEnabled,
      taughtIds: taughtArray,
      taughtCounts,
      favoriteIds: favoriteArray,
      scheduleIds: scheduleArray,
      marginNotes,
      customLessons,
      lessonOverrides,
      hiddenBuiltinIds,
      quickMacros,
      classLogbook,
      readingFontSize,
      readingFontFamily,
      readingWidth,
      globalHotkeysEnabled,
      lastSubjectId: subjectId,
      lastYearKey: yearKey,
      lastTopicId: topicId,
      recentLessonIds,
      classRoster,
    }),
    [
      professorName,
      showChatPreview,
      chatFormat,
      customChatPrefix,
      onboardingCompleted,
      primarySubjectId,
      houseTheme,
      surfaceMode,
      candlesEnabled,
      castleAtmosphereEnabled,
      skyMode,
      wandTrailEnabled,
      sfxEnabled,
      taughtArray,
      taughtCounts,
      favoriteArray,
      scheduleArray,
      marginNotes,
      customLessons,
      lessonOverrides,
      hiddenBuiltinIds,
      quickMacros,
      classLogbook,
      readingFontSize,
      readingFontFamily,
      readingWidth,
      globalHotkeysEnabled,
      subjectId,
      yearKey,
      topicId,
      recentLessonIds,
      classRoster,
    ]
  );

  useEffect(() => {
    latestPayloadRef.current = currentPayload;
  }, [currentPayload]);

  // Flush unsaved state immediately if the window closes or hides before the 450ms debounce fires
  useEffect(() => {
    const flushNow = () => {
      if (!diskHydrated || !diskSyncAvailable || !latestPayloadRef.current) return;
      flushFolioDataBeacon(latestPayloadRef.current);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') flushNow();
    };
    window.addEventListener('beforeunload', flushNow);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('beforeunload', flushNow);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [diskHydrated, diskSyncAvailable]);

  // Debounced auto-save to disk (folio-data.json) after hydration
  useEffect(() => {
    if (!diskHydrated || !diskSyncAvailable) return;
    setDiskSyncStatus('syncing');
    const handle = window.setTimeout(() => {
      saveFolioDataToDisk(currentPayload)
        .then((ok) => {
          setDiskSyncStatus(ok ? 'synced' : 'browser-only');
        })
        .catch(() => {
          setDiskSyncStatus('browser-only');
        });
    }, 450);
    return () => window.clearTimeout(handle);
  }, [diskHydrated, diskSyncAvailable, currentPayload]);

  // Sync Electron Global System Hotkeys
  useEffect(() => {
    if (!diskHydrated) return;
    void getDesktopBridge()?.setGlobalHotkeys(globalHotkeysEnabled);
  }, [diskHydrated, globalHotkeysEnabled]);

  const mergedLessons = useMemo<FlattenedLesson[]>(() => {
    const subjectMap = new Map(CURRICULUM.map((s) => [s.id, s.name]));
    const visibleBuiltins = ALL_LESSONS.filter((l) => !hiddenBuiltinSet.has(l.id));
    const totalCountsByBand = new Map<string, number>();

    const tempBuiltins: FlattenedLesson[] = visibleBuiltins.map((l) => {
      const ov = lessonOverrides[l.id];
      const base = ov
        ? {
            ...l,
            ...ov,
            subjectName: subjectMap.get(ov.subjectId) ?? ov.subjectId,
            yearLabel: YEAR_LABELS[ov.yearKey],
            isEdited: true,
          }
        : l;
      const k = `${base.subjectId}:${base.yearKey}`;
      totalCountsByBand.set(k, (totalCountsByBand.get(k) ?? 0) + 1);
      return base;
    });

    for (const cl of customLessons) {
      const k = `${cl.subjectId}:${cl.yearKey}`;
      totalCountsByBand.set(k, (totalCountsByBand.get(k) ?? 0) + 1);
    }

    const runningIdxByBand = new Map<string, number>();
    const builtinWithOverrides: FlattenedLesson[] = tempBuiltins.map((l) => {
      const k = `${l.subjectId}:${l.yearKey}`;
      const nextIdx = (runningIdxByBand.get(k) ?? 0) + 1;
      runningIdxByBand.set(k, nextIdx);
      return {
        ...l,
        indexInBand: nextIdx,
        bandTotal: totalCountsByBand.get(k) ?? 1,
      };
    });

    const customFlattened: FlattenedLesson[] = customLessons.map((cl) => {
      const k = `${cl.subjectId}:${cl.yearKey}`;
      const nextIdx = (runningIdxByBand.get(k) ?? 0) + 1;
      runningIdxByBand.set(k, nextIdx);
      return {
        ...cl,
        subjectName: subjectMap.get(cl.subjectId) ?? cl.subjectId,
        yearLabel: YEAR_LABELS[cl.yearKey],
        indexInBand: nextIdx,
        bandTotal: totalCountsByBand.get(k) ?? 1,
        isCustom: true,
      };
    });
    return [...builtinWithOverrides, ...customFlattened];
  }, [lessonOverrides, customLessons, hiddenBuiltinSet]);

  const bandLessons = useMemo(
    () => mergedLessons.filter((l) => l.subjectId === subjectId && l.yearKey === yearKey),
    [mergedLessons, subjectId, yearKey]
  );

  const visibleLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let pool: FlattenedLesson[];
    if (q) {
      pool = mergedLessons.filter((l) => {
        const meTexts = getAllMeCommands(l).join(' ');
        const haystack = [
          l.title,
          l.subjectName,
          l.yearLabel,
          l.canon,
          l.opening.hook,
          l.opening.context,
          l.opening.warmupPrompt.question,
          l.opening.warmupPrompt.answer,
          l.core.points.map((p) => `${p.heading} ${p.detail}`).join(' '),
          l.core.pitfall.mistake,
          l.core.pitfall.correction,
          l.practice.activityTitle,
          l.practice.setup,
          l.practice.steps.join(' '),
          l.practice.stretchChallenge,
          l.closing.reviewQA.map((qa) => `${qa.question} ${qa.answer}`).join(' '),
          l.closing.homework,
          l.closing.takeaway,
          meTexts,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    } else if (lessonFilter === 'favs') {
      pool = mergedLessons.filter((l) => favoriteIds.has(l.id));
    } else if (lessonFilter === 'custom') {
      pool = mergedLessons.filter((l) => l.isCustom || l.isEdited);
    } else {
      pool = bandLessons;
    }

    if (lessonFilter === 'favs') return pool.filter((l) => favoriteIds.has(l.id));
    if (lessonFilter === 'custom') return pool.filter((l) => l.isCustom || l.isEdited);
    if (lessonFilter === 'taught') return pool.filter((l) => taughtIds.has(l.id));
    if (lessonFilter === 'untaught') return pool.filter((l) => !taughtIds.has(l.id));
    return pool;
  }, [searchQuery, mergedLessons, bandLessons, lessonFilter, taughtIds, favoriteIds]);

  const activeLesson = useMemo(() => {
    const inVisible = visibleLessons.find((l) => l.id === topicId);
    if (inVisible) return inVisible;
    if (visibleLessons.length > 0) return visibleLessons[0];
    return mergedLessons.find((l) => l.id === topicId) ?? mergedLessons[0];
  }, [visibleLessons, mergedLessons, topicId]);

  const recentLessons = useMemo(() => {
    const byId = new Map(mergedLessons.map((l) => [l.id, l]));
    return recentLessonIds
      .map((id) => byId.get(id))
      .filter((l): l is FlattenedLesson => !!l)
      .slice(0, 6);
  }, [mergedLessons, recentLessonIds]);

  useEffect(() => {
    if (visibleLessons.length > 0 && !visibleLessons.some((l) => l.id === topicId)) {
      setTopicId(visibleLessons[0].id);
    }
  }, [visibleLessons, topicId, setTopicId]);

  // Track Recent Lessons & play subtle page turn
  useEffect(() => {
    if (activeLesson && activeLesson.id !== lastTopicRef.current) {
      lastTopicRef.current = activeLesson.id;
      soundEngine.playSfx('pageTurn', sfxEnabled);
      setRecentLessonIds((prev) => [activeLesson.id, ...prev.filter((id) => id !== activeLesson.id)].slice(0, 10));
    }
  }, [activeLesson, sfxEnabled, setRecentLessonIds]);

  // Ensure initial active lesson is in recents once mounted
  useEffect(() => {
    if (activeLesson && recentLessonIds.length === 0) {
      setRecentLessonIds([activeLesson.id]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLesson?.id]);

  const activeIndex = visibleLessons.findIndex((l) => l.id === activeLesson?.id);
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex >= 0 && activeIndex < visibleLessons.length - 1;

  const scheduledLessons = useMemo(() => {
    const byId = new Map(mergedLessons.map((l) => [l.id, l]));
    return scheduleArray.map((id) => byId.get(id)).filter((l): l is FlattenedLesson => !!l);
  }, [mergedLessons, scheduleArray]);

  const activeStudent = useMemo(
    () => classRoster.find((s) => s.id === activeStudentId && s.attendance !== 'absent') ?? null,
    [classRoster, activeStudentId]
  );

  // Clear session "/me Copied" indicators whenever switching to a different lesson so reteaching starts clean
  useEffect(() => {
    setCopiedCommands({});
  }, [activeLesson?.id]);

  const activeCopiedMap = copiedCommands;
  const activeAllMes = useMemo(() => (activeLesson ? getAllMeCommands(activeLesson) : []), [activeLesson]);
  const unsentMeCount = useMemo(
    () => activeAllMes.filter((cmd) => !activeCopiedMap[cmd]).length,
    [activeAllMes, activeCopiedMap]
  );
  const nextMeCommand = useMemo(
    () => activeAllMes.find((cmd) => !activeCopiedMap[cmd]) ?? activeAllMes[0] ?? null,
    [activeAllMes, activeCopiedMap]
  );

  const handleCopyCommand = useCallback(
    async (command: string) => {
      if (!activeLesson) return;
      const formatted = formatEmoteForChat(
        command,
        chatFormat,
        customChatPrefix,
        activeStudent?.name ?? null
      );
      const ok = await copyText(formatted);
      if (ok) {
        setCopiedCommands((prev) => ({
          ...prev,
          [command]: true,
          [formatted]: true,
        }));
        showToast(chatFormat === 'me' ? 'Copied /me command!' : 'Copied formatted emote!');
      } else {
        showToast('Could not copy automatically.');
      }
    },
    [activeLesson, activeStudent, chatFormat, customChatPrefix, showToast]
  );

  const handleCopyNextMe = useCallback(() => {
    if (!activeLesson || !nextMeCommand) return;
    void handleCopyCommand(nextMeCommand);
  }, [activeLesson, nextMeCommand, handleCopyCommand]);

  // Refs for Electron background global hotkeys (never stale)
  const copyNextMeRef = useRef(handleCopyNextMe);
  const copyTopMacroRef = useRef<() => void>(() => {});

  useEffect(() => {
    copyNextMeRef.current = handleCopyNextMe;
  }, [handleCopyNextMe]);

  useEffect(() => {
    copyTopMacroRef.current = () => {
      const top = quickMacros[0];
      if (!top) return;
      const formatted = formatEmoteForChat(top.command, chatFormat, customChatPrefix);
      void copyText(formatted).then((ok) => {
        if (ok) showToast(`Copied "${top.label}" macro!`);
      });
    };
  }, [quickMacros, chatFormat, customChatPrefix, showToast]);

  useEffect(() => {
    const desktop = getDesktopBridge();
    if (!desktop) return;
    return desktop.onHotkey((action) => {
      if (action === 'copy-next-me') copyNextMeRef.current();
      else if (action === 'copy-top-macro') copyTopMacroRef.current();
    });
  }, []);

  const handleToggleMiniMode = useCallback(() => {
    setMiniMode((prev) => {
      const next = !prev;
      setAppearanceOpen(false);
      setCommandPaletteOpen(false);
      void getDesktopBridge()?.setMiniMode(next);
      return next;
    });
  }, []);

  const anyModalOpen =
    commandPaletteOpen ||
    appearanceOpen ||
    toolsOpen ||
    teleprompterOpen ||
    Boolean(confirmState?.open) ||
    editorState.open ||
    professorModalOpen ||
    logbookModalOpen ||
    appointmentOpen ||
    exchangeState.open ||
    shareModalOpen ||
    restrictedOpen ||
    castRollOpen;

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (miniMode) return;
        setAppearanceOpen(false);
        setToolsOpen(false);
        setCommandPaletteOpen((o) => !o);
        return;
      }

      if (e.key === 'Escape') {
        if (confirmState?.open) {
          setConfirmState(null);
          return;
        }
        if (teleprompterOpen) {
          setTeleprompterOpen(false);
          return;
        }
        if (commandPaletteOpen) {
          setCommandPaletteOpen(false);
          return;
        }
        if (toolsOpen) {
          setToolsOpen(false);
          return;
        }
        if (appearanceOpen) {
          setAppearanceOpen(false);
          return;
        }
        if (editorState.open) {
          return;
        }
        if (professorModalOpen) {
          setProfessorModalOpen(false);
          return;
        }
        if (shareModalOpen) {
          setShareModalOpen(false);
          return;
        }
        if (restrictedOpen) {
          setRestrictedOpen(false);
          return;
        }
        if (logbookModalOpen) {
          setLogbookModalOpen(false);
          return;
        }
        if (appointmentOpen) {
          setOnboardingCompleted(true);
          setAppointmentOpen(false);
          return;
        }
        if (exchangeState.open) {
          setExchangeState((s) => ({ ...s, open: false, pendingPack: null }));
          return;
        }
        if (castRollOpen) {
          setCastRollOpen(false);
          return;
        }
        if (companionTab) {
          setCompanionTab(null);
          return;
        }
        if (mobileDrawerOpen) {
          setMobileDrawerOpen(false);
          return;
        }
      }

      if (anyModalOpen) return;

      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isTyping) return;

      if ((e.key === '/' && !miniMode) || (e.key === '?' && !miniMode && !e.ctrlKey && !e.metaKey)) {
        e.preventDefault();
        if (e.key === '?') {
          setSettingsTab('shortcuts');
          setProfessorModalOpen(true);
        } else {
          setCommandPaletteOpen(true);
        }
      } else if ((e.key === 'h' || e.key === 'H') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        handleToggleMiniMode();
      } else if ((e.key === 'p' || e.key === 'P') && !e.ctrlKey && !e.metaKey && !e.altKey && !miniMode) {
        e.preventDefault();
        setTeleprompterOpen((o) => !o);
      } else if ((e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        if (miniMode) {
          setCastRollOpen(true);
        } else {
          setLiveMode(false);
          setCompanionTab((prev) => (prev === 'roll' ? null : 'roll'));
        }
      } else if ((e.key === 'b' || e.key === 'B') && !e.ctrlKey && !e.metaKey && !e.altKey && !miniMode) {
        e.preventDefault();
        setSidebarCollapsed((prev) => !prev);
      } else if ((e.key === 'c' || e.key === 'C') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        handleCopyNextMe();
      } else if (
        (e.key === '[' || ((e.key === 'k' || e.key === 'K') && !e.ctrlKey && !e.metaKey && !e.altKey)) &&
        hasPrev &&
        !miniMode
      ) {
        e.preventDefault();
        setTopicId(visibleLessons[activeIndex - 1].id);
      } else if (
        (e.key === ']' || ((e.key === 'j' || e.key === 'J') && !e.ctrlKey && !e.metaKey && !e.altKey)) &&
        hasNext &&
        !miniMode
      ) {
        e.preventDefault();
        setTopicId(visibleLessons[activeIndex + 1].id);
      } else if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey && !miniMode) {
        e.preventDefault();
        setLiveMode((prev) => {
          const next = !prev;
          if (next) setCompanionTab(null);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    anyModalOpen,
    miniMode,
    confirmState,
    teleprompterOpen,
    commandPaletteOpen,
    toolsOpen,
    appearanceOpen,
    editorState.open,
    professorModalOpen,
    shareModalOpen,
    restrictedOpen,
    logbookModalOpen,
    appointmentOpen,
    exchangeState.open,
    castRollOpen,
    companionTab,
    mobileDrawerOpen,
    setOnboardingCompleted,
    handleCopyNextMe,
    handleToggleMiniMode,
    hasPrev,
    hasNext,
    visibleLessons,
    activeIndex,
    setLiveMode,
    setSidebarCollapsed,
    setTopicId,
  ]);

  const handleTriggerSpell = (spell: SpellId) => {
    switch (spell) {
      case 'lumos':
        setSurfaceMode('parchment');
        setFlashMode('lumos');
        soundEngine.playSfx('lumos', sfxEnabled);
        window.setTimeout(() => setFlashMode(null), 680);
        showToast('Lumos Maxima! Switched to Warm Parchment');
        break;
      case 'nox':
        setSurfaceMode('dark');
        setFlashMode('nox');
        soundEngine.playSfx('nox', sfxEnabled);
        window.setTimeout(() => setFlashMode(null), 580);
        showToast('Nox — Switched to Dark Desk');
        break;
      case 'marauder':
        setMarauderMapActive(true);
        soundEngine.playSfx('marauder', sfxEnabled);
        showToast('Messrs Moony, Wormtail, Padfoot & Prongs present the Marauder’s Map');
        break;
      case 'mischief-managed':
        setMarauderMapActive(false);
        soundEngine.playSfx('finite', sfxEnabled);
        showToast('Mischief Managed.');
        break;
      case 'patronus': {
        setPatronusPulseId((n) => n + 1);
        setPeevesActive(false);
        setCandleCommand((prev) => ({ id: (prev?.id ?? 0) + 1, type: 'calm' }));
        soundEngine.playSfx('patronus', sfxEnabled);
        const beastMap: Record<HouseTheme, string> = {
          gryffindor: 'Stag',
          slytherin: 'Silver Serpent',
          ravenclaw: 'Soaring Eagle',
          hufflepuff: 'Loyal Badger',
        };
        showToast(`Expecto Patronum! Your ${beastMap[houseTheme]} Patronus guards the hall`);
        break;
      }
      case 'leviosa':
        setLeviosaActive(true);
        soundEngine.playSfx('leviosa', sfxEnabled);
        showToast('Wingardium Leviosa! Cast Finite Incantatem to settle.');
        break;
      case 'finite':
        setLeviosaActive(false);
        setMarauderMapActive(false);
        setPeevesActive(false);
        setCandleCommand((prev) => ({ id: (prev?.id ?? 0) + 1, type: 'calm' }));
        soundEngine.playSfx('finite', sfxEnabled);
        showToast('Finite Incantatem — all active charms settled.');
        break;
      case 'incendio':
        setCandleCommand((prev) => ({ id: (prev?.id ?? 0) + 1, type: 'incendio' }));
        setAmbientChannels((prev) => {
          const next = { ...prev, hearth: { enabled: true, volume: Math.max(0.45, prev.hearth.volume) } };
          soundEngine.setChannel('hearth', true, next.hearth.volume);
          return next;
        });
        soundEngine.playSfx('incendio', sfxEnabled);
        showToast('Incendio! Floating candles lit & Hearth kindled.');
        break;
      case 'aguamenti':
        setCandleCommand((prev) => ({ id: (prev?.id ?? 0) + 1, type: 'aguamenti' }));
        setAmbientChannels((prev) => {
          const next = { ...prev, rain: { enabled: true, volume: Math.max(0.45, prev.rain.volume) } };
          soundEngine.setChannel('rain', true, next.rain.volume);
          return next;
        });
        soundEngine.playSfx('aguamenti', sfxEnabled);
        showToast('Aguamenti! Candles doused & Castle Rain summoned.');
        break;
      case 'sonorus':
        setReadingFontSize('lg');
        setTeleprompterOpen(true);
        soundEngine.playSfx('lumos', sfxEnabled);
        showToast('Sonorus! Presentation lectern enlarged.');
        break;
      case 'quietus':
        soundEngine.stopAllAmbient();
        setAmbientChannels((prev) => ({
          hearth: { ...prev.hearth, enabled: false },
          rain: { ...prev.rain, enabled: false },
          cauldron: { ...prev.cauldron, enabled: false },
          wind: { ...prev.wind, enabled: false },
        }));
        soundEngine.playSfx('quietus', sfxEnabled);
        showToast('Quietus — All Castle Soundscapes silenced.');
        break;
      case 'alohomora':
        setRestrictedUnlocked(true);
        setRestrictedOpen(true);
        soundEngine.playSfx('alohomora', sfxEnabled);
        showToast('Alohomora! The Restricted Section lock clicks open.');
        break;
      case 'obliviate':
        setObliviatePulseId((n) => n + 1);
        soundEngine.playSfx('obliviate', sfxEnabled);
        showToast('Wait… what chapter were we teaching again?');
        break;
      case 'riddikulus':
        setRiddikulusPulseId((n) => n + 1);
        emitWandSparks(window.innerWidth / 2, window.innerHeight * 0.35);
        soundEngine.playSfx('riddikulus', sfxEnabled);
        showToast(
          activeLesson?.title.toLowerCase().includes('boggart')
            ? 'Riddikulus! The Boggart stumbles into roller skates and dissolves in laughter!'
            : 'Riddikulus! Classroom tension pops into golden confetti.'
        );
        break;
      case 'time-turner': {
        const order: SkyMode[] = ['dawn', 'day', 'dusk', 'night'];
        const curPhase = resolveSkyPhase(skyMode);
        const nextPhase = order[(order.indexOf(curPhase) + 1) % order.length];
        setSkyMode(nextPhase);
        setCastleAtmosphereEnabled(true);
        setTimeTurnerPulseId((n) => n + 1);
        soundEngine.playSfx('timeTurner', sfxEnabled);
        const label = nextPhase.charAt(0).toUpperCase() + nextPhase.slice(1);
        showToast(`Time-Turner spun — Castle sky shifted to ${label}.`);
        break;
      }
      case 'peeves':
        setPeevesActive(true);
        setCandleCommand((prev) => ({ id: (prev?.id ?? 0) + 1, type: 'peeves' }));
        soundEngine.playSfx('peeves', sfxEnabled);
        showToast('Peeves cackles overhead and flips a floating candle upside down!');
        break;
    }
  };

  const handleSelectSubject = (id: SubjectId) => {
    setSubjectId(id);
    setSearchQuery('');
    if (lessonFilter === 'favs' || lessonFilter === 'custom') {
      setLessonFilter('all');
    }
    const first = mergedLessons.find((l) => l.subjectId === id && l.yearKey === yearKey);
    if (first) setTopicId(first.id);
  };

  const handleSelectYear = (yk: YearBandKey) => {
    setYearKey(yk);
    setSearchQuery('');
    if (lessonFilter === 'favs' || lessonFilter === 'custom') {
      setLessonFilter('all');
    }
    const first = mergedLessons.find((l) => l.subjectId === subjectId && l.yearKey === yk);
    if (first) setTopicId(first.id);
  };

  const handleSelectLesson = (lesson: FlattenedLesson) => {
    setSubjectId(lesson.subjectId);
    setYearKey(lesson.yearKey);
    setTopicId(lesson.id);
  };

  const handleChangeHouse = (house: HouseTheme) => {
    setHouseTheme(house);
    showToast(`${HOUSE_THEMES[house].name} Theme · ${HOUSE_THEMES[house].atmosphereLabel}`);
  };

  const triggerOwlPost = (origin?: { x: number; y: number }) => {
    const untaughtPool = mergedLessons.filter((l) => !taughtIds.has(l.id));
    const pool = untaughtPool.length > 0 ? untaughtPool : mergedLessons;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!pick) return;

    setSearchQuery('');
    setLessonFilter('all');
    setSubjectId(pick.subjectId);
    setYearKey(pick.yearKey);
    setTopicId(pick.id);

    soundEngine.playSfx('owlPost', sfxEnabled);
    setOwlFlightId((n) => n + 1);
    if (origin) {
      emitWandSparks(origin.x, origin.y);
    }
    showToast(`Owl Post swoops in: ${pick.subjectName} (${pick.yearLabel})`);
  };

  const handleIncrementTaught = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!activeLesson) return;
    const id = activeLesson.id;
    const nextCount = (taughtCounts[id] ?? 0) + 1;
    setTaughtCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    soundEngine.playSfx('waxSeal', sfxEnabled);
    const rect = e.currentTarget.getBoundingClientRect();
    emitWandSparks(rect.left + rect.width / 2, rect.top + rect.height / 2);

    const attendance = classRoster.flatMap(({ id, name, attendance }) =>
      attendance ? [{ studentId: id, name, status: attendance }] : []
    );
    const newEntry: ClassLogEntry = {
      attendance,
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      lessonId: activeLesson.id,
      lessonTitle: activeLesson.title,
      subjectId: activeLesson.subjectId,
      subjectName: activeLesson.subjectName,
      yearLabel: activeLesson.yearLabel,
      taughtAt: new Date().toISOString(),
      notes: marginNotes[activeLesson.id]?.trim() || '',
    };
    setClassLogbook((prev) => [newEntry, ...prev]);
    if (attendance.length) {
      setClassRoster((prev) => prev.map((student) => ({ ...student, attendance: undefined })));
    }
    showToast(
      nextCount === 1
        ? `Stamped "${activeLesson.title}" as Taught`
        : `Logged "${activeLesson.title}" · Taught ×${nextCount}`
    );
  };

  const handleDecrementTaught = () => {
    if (!activeLesson) return;
    const id = activeLesson.id;
    const curr = taughtCounts[id] ?? 0;
    if (curr <= 0) return;
    const nextCount = curr - 1;
    setTaughtCounts((prev) => {
      const next = { ...prev };
      if (nextCount <= 0) delete next[id];
      else next[id] = nextCount;
      return next;
    });
    showToast(
      nextCount <= 0
        ? `Cleared Taught counter for "${activeLesson.title}"`
        : `Taught counter updated · ×${nextCount}`
    );
  };

  const handleToggleFavorite = (id: string) => {
    const removing = favoriteIds.has(id);
    setFavoriteArray((prev) => (removing ? prev.filter((x) => x !== id) : [...prev, id]));
    showToast(removing ? 'Removed from Favourites' : 'Added to ★ Favourites');
  };

  const handleToggleSchedule = (id: string) => {
    const removing = scheduleIds.has(id);
    setScheduleArray((prev) => (removing ? prev.filter((x) => x !== id) : [...prev, id]));
    if (!removing) {
      setLiveMode(false);
      setCompanionTab('schedule');
    }
    showToast(removing ? 'Removed from Queue' : 'Added to Class Queue');
  };

  const handleAddLessonToScheduleById = (id: string) => {
    if (!id) return;
    setScheduleArray((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setLiveMode(false);
    setCompanionTab('schedule');
    const matched = mergedLessons.find((l) => l.id === id);
    showToast(matched ? `Queued "${matched.title}"` : 'Added to Class Queue');
  };

  const handleMoveSchedule = (index: number, direction: -1 | 1) => {
    setScheduleArray((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const handleReorderSchedule = (fromIndex: number, toIndex: number) => {
    setScheduleArray((prev) => {
      if (fromIndex < 0 || toIndex < 0 || fromIndex >= prev.length || toIndex >= prev.length) {
        return prev;
      }
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const handleNextScheduled = () => {
    if (scheduledLessons.length === 0) return;
    const curIdx = scheduledLessons.findIndex((l) => l.id === activeLesson?.id);
    const nextLesson =
      curIdx >= 0 && curIdx < scheduledLessons.length - 1
        ? scheduledLessons[curIdx + 1]
        : scheduledLessons[0];
    handleSelectLesson(nextLesson);
    showToast(`Next Class: ${nextLesson.title}`);
  };

  // Active Class Roster handlers
  const handleAddStudents = (rawNames: string) => {
    const names = rawNames
      .split(/[,\n]+/)
      .map((n) => n.trim())
      .filter(Boolean);
    if (names.length === 0) return;

    setClassRoster((prev) => {
      const existing = new Set(prev.map((s) => s.name.toLowerCase()));
      const additions: RosterStudent[] = [];
      for (const name of names) {
        if (!existing.has(name.toLowerCase())) {
          existing.add(name.toLowerCase());
          additions.push({
            id: `stu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name,
            calledCount: 0,
          });
        }
      }
      return additions.length > 0 ? [...prev, ...additions] : prev;
    });
  };

  const handleCallStudent = (student: RosterStudent) => {
    setActiveStudentId(student.id);
    setClassRoster((prev) =>
      prev.map((s) => (s.id === student.id ? { ...s, calledCount: s.calledCount + 1 } : s))
    );
    showToast(`Called on ${student.name}`);
  };

  const handleFairPickStudent = () => {
    if (!eligibleStudents.length) return showToast('No students available to call');
    const minCalls = Math.min(...eligibleStudents.map((s) => s.calledCount));
    const pool = eligibleStudents.filter((s) => s.calledCount === minCalls);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    if (!chosen) return;
    setActiveStudentId(chosen.id);
    setClassRoster((prev) =>
      prev.map((s) => (s.id === chosen.id ? { ...s, calledCount: s.calledCount + 1 } : s))
    );
    showToast(`Fair Pick: ${chosen.name}`);
  };

  const handleRemoveStudent = (id: string) => {
    const student = classRoster.find((s) => s.id === id);
    if (!student) return;
    const remove = () => {
      setClassRoster((prev) => prev.filter((s) => s.id !== id));
      if (activeStudentId === id) setActiveStudentId(null);
    };
    if (student.house || student.profileNotes || student.attendance) {
      setConfirmState({
        open: true,
        title: 'Remove student profile?',
        description: 'This deletes the profile and current attendance for ' + student.name + '. Logged attendance stays in the logbook.',
        confirmLabel: 'Remove',
        destructive: true,
        onConfirm: () => {
          remove();
          setConfirmState(null);
        },
      });
    } else remove();
  };

  const handleClearRoster = () => {
    if (classRoster.some((s) => s.house || s.profileNotes || s.attendance)) {
      setConfirmState({
        open: true,
        title: 'Clear student profiles?',
        description: 'This removes all profiles, notes and current marks. Logged attendance stays in the logbook.',
        confirmLabel: 'Clear roster',
        destructive: true,
        onConfirm: () => {
          setConfirmState(null);
          clearRoster();
        },
      });
    } else clearRoster();
  };

  const clearRoster = () => {
    const prevRoster = [...classRoster];
    setClassRoster([]);
    setActiveStudentId(null);
    showToast('Roster cleared', {
      label: 'Undo',
      onAction: () => {
        setClassRoster(prevRoster);
        showToast('Roster restored');
      },
    });
  };

  const handleSaveLesson = (result: LessonEditorResult) => {
    const now = Date.now();
    if (result.isExistingBuiltin) {
      const override: LessonOverrideRecord = {
        ...result.lesson,
        subjectId: result.subjectId,
        yearKey: result.yearKey,
        updatedAt: now,
      };
      setLessonOverrides((prev) => ({
        ...prev,
        [result.lesson.id]: override,
      }));
      if (!result.keepOpen) {
        setEditorState({ open: false, mode: 'create', sourceLesson: null });
      }
      setSearchQuery('');
      setLessonFilter('all');
      setSubjectId(result.subjectId);
      setYearKey(result.yearKey);
      setTopicId(result.lesson.id);
      showToast(result.keepOpen ? 'Progress saved — keep editing anytime!' : 'Lesson changes saved!');
      return;
    }

    const record: CustomLessonRecord = {
      ...result.lesson,
      subjectId: result.subjectId,
      yearKey: result.yearKey,
      isCustom: true,
      createdAt: result.createdAt ?? now,
      updatedAt: now,
    };
    setCustomLessons((prev) => {
      const exists = prev.some((c) => c.id === record.id);
      return exists ? prev.map((c) => (c.id === record.id ? record : c)) : [...prev, record];
    });
    if (!result.keepOpen) {
      setEditorState({ open: false, mode: 'create', sourceLesson: null });
    }
    setSearchQuery('');
    setLessonFilter('all');
    setSubjectId(record.subjectId);
    setYearKey(record.yearKey);
    setTopicId(record.id);
    showToast(result.keepOpen ? 'Progress saved — keep editing anytime!' : 'Custom lesson saved!');
  };

  const handleInlineUpdateLesson = (nextPlan: LessonPlan) => {
    if (!activeLesson) return;
    const now = Date.now();
    if (activeLesson.isCustom) {
      setCustomLessons((prev) =>
        prev.map((c) =>
          c.id === activeLesson.id ? { ...c, ...nextPlan, updatedAt: now } : c
        )
      );
    } else {
      const override: LessonOverrideRecord = {
        ...nextPlan,
        subjectId: activeLesson.subjectId,
        yearKey: activeLesson.yearKey,
        updatedAt: now,
      };
      setLessonOverrides((prev) => ({
        ...prev,
        [activeLesson.id]: override,
      }));
    }
    showToast('Saved inline edit');
  };

  const handleRevertBuiltinLesson = (lesson: FlattenedLesson) => {
    if (lesson.isCustom || !lesson.isEdited) return;
    const previousOverride = lessonOverrides[lesson.id];
    setLessonOverrides((prev) => {
      const next = { ...prev };
      delete next[lesson.id];
      return next;
    });
    showToast('Reverted lesson to default', {
      label: 'Undo',
      onAction: () => {
        if (previousOverride) {
          setLessonOverrides((prev) => ({ ...prev, [lesson.id]: previousOverride }));
          showToast('Restored edited lesson');
        }
      },
    });
  };

  const handleHideBuiltinLesson = (lesson: FlattenedLesson) => {
    if (lesson.isCustom) return;
    setHiddenBuiltinIds((prev) => (prev.includes(lesson.id) ? prev : [...prev, lesson.id]));
    showToast(`Removed "${lesson.title}"`, {
      label: 'Undo',
      onAction: () => {
        setHiddenBuiltinIds((prev) => prev.filter((id) => id !== lesson.id));
        setSubjectId(lesson.subjectId);
        setYearKey(lesson.yearKey);
        setTopicId(lesson.id);
        showToast('Restored default lesson');
      },
    });
  };

  const handleRestoreAllDefaultLessons = () => {
    setHiddenBuiltinIds([]);
    showToast(`Restored all ${ALL_LESSONS.length} default lessons`);
  };

  const handleDeleteAllDefaultLessons = () => {
    const prevHidden = [...hiddenBuiltinIds];
    setConfirmState({
      open: true,
      title: 'Delete All Default Lessons?',
      description: `This hides all ${ALL_LESSONS.length} built-in default lessons so you can start cleanly with your own custom or shared lessons. Your custom lessons, favourites, notes, and logbook stay untouched—and you can restore defaults anytime in Settings.`,
      confirmLabel: 'Delete All Defaults',
      destructive: true,
      onConfirm: () => {
        setHiddenBuiltinIds(ALL_LESSONS.map((l) => l.id));
        setConfirmState(null);
        showToast(`Deleted all ${ALL_LESSONS.length} default lessons`, {
          label: 'Undo',
          onAction: () => {
            setHiddenBuiltinIds(prevHidden);
            showToast('Restored default lessons');
          },
        });
      },
    });
  };

  const handleDeleteCustomLesson = (lesson: FlattenedLesson) => {
    if (!lesson.isCustom) return;
    const deletedRecord = customLessons.find((c) => c.id === lesson.id);
    const wasFav = favoriteIds.has(lesson.id);
    const wasScheduled = scheduleIds.has(lesson.id);
    const prevTaughtCount = taughtCounts[lesson.id] ?? 0;

    setCustomLessons((prev) => prev.filter((c) => c.id !== lesson.id));
    setFavoriteArray((prev) => prev.filter((id) => id !== lesson.id));
    setScheduleArray((prev) => prev.filter((id) => id !== lesson.id));
    setTaughtCounts((prev) => {
      const next = { ...prev };
      delete next[lesson.id];
      return next;
    });

    showToast(`Deleted "${lesson.title}"`, {
      label: 'Undo',
      onAction: () => {
        if (deletedRecord) {
          setCustomLessons((prev) => [...prev, deletedRecord]);
          if (wasFav) setFavoriteArray((prev) => [...prev, deletedRecord.id]);
          if (wasScheduled) setScheduleArray((prev) => [...prev, deletedRecord.id]);
          if (prevTaughtCount > 0) {
            setTaughtCounts((prev) => ({ ...prev, [deletedRecord.id]: prevTaughtCount }));
          }
          setSubjectId(deletedRecord.subjectId);
          setYearKey(deletedRecord.yearKey);
          setTopicId(deletedRecord.id);
          showToast('Custom lesson restored');
        }
      },
    });
  };

  const applyBackupPayload = useCallback(
    (d: Partial<FolioBackupPayload>) => {
      if (d.professorName !== undefined) setProfessorName(d.professorName);
      if (d.showChatPreview !== undefined) setShowChatPreview(d.showChatPreview);
      if (d.chatFormat) setChatFormat(d.chatFormat);
      if (d.customChatPrefix !== undefined) setCustomChatPrefix(d.customChatPrefix);
      if (d.onboardingCompleted !== undefined) setOnboardingCompleted(d.onboardingCompleted);
      if (d.primarySubjectId) setPrimarySubjectId(d.primarySubjectId);
      if (d.houseTheme) setHouseTheme(d.houseTheme);
      if (d.surfaceMode) setSurfaceMode(d.surfaceMode);
      if (d.candlesEnabled !== undefined) setCandlesEnabled(d.candlesEnabled);
      if (d.castleAtmosphereEnabled !== undefined) {
        setCastleAtmosphereEnabled(d.castleAtmosphereEnabled);
      }
      if (d.skyMode) setSkyMode(d.skyMode);
      if (d.wandTrailEnabled !== undefined) setWandTrailEnabled(d.wandTrailEnabled);
      if (d.sfxEnabled !== undefined) setSfxEnabled(d.sfxEnabled);
      if (d.taughtCounts || d.taughtIds) {
        setTaughtCounts(mergeTaughtCountsWithLegacyIds(d.taughtCounts, d.taughtIds));
      }
      if (d.favoriteIds) setFavoriteArray(d.favoriteIds);
      if (d.scheduleIds) setScheduleArray(d.scheduleIds);
      if (d.marginNotes) setMarginNotes(d.marginNotes);
      if (d.customLessons) setCustomLessons(d.customLessons);
      if (d.lessonOverrides) setLessonOverrides(d.lessonOverrides);
      if (Array.isArray(d.hiddenBuiltinIds)) setHiddenBuiltinIds(d.hiddenBuiltinIds);
      if (d.quickMacros && d.quickMacros.length > 0) setQuickMacros(d.quickMacros);
      if (d.classLogbook) setClassLogbook(d.classLogbook);
      if (d.readingFontSize) setReadingFontSize(d.readingFontSize);
      if (d.readingFontFamily) setReadingFontFamily(d.readingFontFamily);
      if (d.readingWidth) setReadingWidth(d.readingWidth);
      if (d.globalHotkeysEnabled !== undefined) setGlobalHotkeysEnabled(d.globalHotkeysEnabled);
      if (d.lastSubjectId) setSubjectId(d.lastSubjectId);
      if (d.lastYearKey) setYearKey(d.lastYearKey);
      if (d.lastTopicId) setTopicId(d.lastTopicId);
      if (d.recentLessonIds) setRecentLessonIds(d.recentLessonIds);
      if (d.classRoster) setClassRoster(d.classRoster);
      showToast('Folio backup restored!');
    },
    [
      setProfessorName,
      setShowChatPreview,
      setChatFormat,
      setCustomChatPrefix,
      setOnboardingCompleted,
      setPrimarySubjectId,
      setHouseTheme,
      setSurfaceMode,
      setCandlesEnabled,
      setCastleAtmosphereEnabled,
      setSkyMode,
      setWandTrailEnabled,
      setSfxEnabled,
      setTaughtCounts,
      setFavoriteArray,
      setScheduleArray,
      setMarginNotes,
      setCustomLessons,
      setLessonOverrides,
      setHiddenBuiltinIds,
      setQuickMacros,
      setClassLogbook,
      setReadingFontSize,
      setReadingFontFamily,
      setReadingWidth,
      setGlobalHotkeysEnabled,
      setSubjectId,
      setYearKey,
      setTopicId,
      setRecentLessonIds,
      setClassRoster,
      showToast,
    ]
  );

  const handleExportBackup = () => {
    exportBackupJson(currentPayload);
    showToast('Downloaded Folio JSON backup');
  };

  const handleImportBackupFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = parseBackupJson(text);
      if (!parsed.ok) {
        showToast(`Import failed: ${parsed.error}`);
        return;
      }
      applyBackupPayload(parsed.data);
    } catch {
      showToast('Could not read backup file.');
    }
  };

  const handleImportLessonPack = (
    entries: PackImportEntry[],
    builtinStrategy: 'custom-copy' | 'builtin-override',
    packTitle: string,
    authorName: string
  ) => {
    if (entries.length === 0) return;
    const prevCustom = [...customLessons];
    const prevOverrides = { ...lessonOverrides };
    const prevHiddenBuiltins = [...hiddenBuiltinIds];
    const builtinIdSet = new Set(ALL_LESSONS.map((l) => l.id));
    const now = Date.now();
    const authorTag = authorName.trim() || 'Shared';

    let nextCustom = [...customLessons];
    const nextOverrides = { ...lessonOverrides };
    let nextHiddenBuiltins = [...hiddenBuiltinIds];
    let firstImportedNav: { subjectId: SubjectId; yearKey: YearBandKey; id: string } | null = null;
    let appliedCount = 0;
    let replacedCount = 0;
    let copiedCount = 0;
    let skippedCount = 0;

    entries.forEach(({ item, resolution }, idx) => {
      if (resolution === 'keep-mine') {
        skippedCount++;
        return;
      }

      const isBuiltinItem =
        (item.origin === 'builtin-edit' || item.origin === 'builtin') &&
        builtinIdSet.has(item.sourceId);

      const shouldOverrideBuiltin =
        isBuiltinItem &&
        (resolution === 'use-theirs' ||
          (!resolution && builtinStrategy === 'builtin-override'));

      if (shouldOverrideBuiltin) {
        nextHiddenBuiltins = nextHiddenBuiltins.filter((id) => id !== item.sourceId);
        nextOverrides[item.sourceId] = {
          id: item.sourceId,
          subjectId: item.subjectId,
          yearKey: item.yearKey,
          title: item.title,
          canon: item.canon,
          opening: item.opening,
          core: item.core,
          practice: item.practice,
          closing: item.closing,
          updatedAt: now,
        };
        if (resolution === 'use-theirs') replacedCount++;
        appliedCount++;
        if (!firstImportedNav) {
          firstImportedNav = { subjectId: item.subjectId, yearKey: item.yearKey, id: item.sourceId };
        }
        return;
      }

      const matchedCustomIdx = nextCustom.findIndex(
        (c) =>
          (item.origin === 'custom' && c.id === item.sourceId) ||
          (resolution !== undefined &&
            c.subjectId === item.subjectId &&
            c.yearKey === item.yearKey &&
            c.title.trim().toLowerCase() === item.title.trim().toLowerCase())
      );

      if (resolution === 'use-theirs' && matchedCustomIdx >= 0) {
        const existing = nextCustom[matchedCustomIdx];
        nextCustom[matchedCustomIdx] = {
          id: existing.id,
          subjectId: item.subjectId,
          yearKey: item.yearKey,
          title: item.title,
          canon: item.canon,
          opening: item.opening,
          core: item.core,
          practice: item.practice,
          closing: item.closing,
          isCustom: true,
          createdAt: existing.createdAt,
          updatedAt: now,
        };
        replacedCount++;
        appliedCount++;
        if (!firstImportedNav) {
          firstImportedNav = { subjectId: item.subjectId, yearKey: item.yearKey, id: existing.id };
        }
        return;
      }

      const titleLower = item.title.trim().toLowerCase();
      const collidesTitle =
        resolution === 'keep-both' ||
        nextCustom.some(
          (c) =>
            c.subjectId === item.subjectId &&
            c.yearKey === item.yearKey &&
            c.title.trim().toLowerCase() === titleLower
        );
      const targetId =
        resolution !== 'keep-both' && matchedCustomIdx >= 0
          ? nextCustom[matchedCustomIdx].id
          : `pack-${now}-${idx}-${Math.random().toString(36).slice(2, 6)}`;

      const finalTitle =
        collidesTitle && !item.title.includes(`(${authorTag})`)
          ? `${item.title} (${authorTag})`
          : item.title;

      const record: CustomLessonRecord = {
        id: targetId,
        subjectId: item.subjectId,
        yearKey: item.yearKey,
        title: finalTitle,
        canon: item.canon,
        opening: item.opening,
        core: item.core,
        practice: item.practice,
        closing: item.closing,
        isCustom: true,
        createdAt:
          resolution !== 'keep-both' && matchedCustomIdx >= 0
            ? nextCustom[matchedCustomIdx].createdAt
            : now,
        updatedAt: now,
      };

      if (resolution !== 'keep-both' && matchedCustomIdx >= 0) {
        nextCustom[matchedCustomIdx] = record;
      } else {
        nextCustom = [...nextCustom, record];
        if (resolution === 'keep-both') copiedCount++;
      }

      appliedCount++;
      if (!firstImportedNav) {
        firstImportedNav = { subjectId: item.subjectId, yearKey: item.yearKey, id: record.id };
      }
    });

    if (appliedCount === 0) {
      showToast(`Kept all local versions from "${packTitle}" (0 overwritten)`);
      return;
    }

    setCustomLessons(nextCustom);
    setLessonOverrides(nextOverrides);
    setHiddenBuiltinIds(nextHiddenBuiltins);
    soundEngine.playSfx('owlPost', sfxEnabled);

    if (firstImportedNav && appliedCount <= 3) {
      const target = firstImportedNav as { subjectId: SubjectId; yearKey: YearBandKey; id: string };
      setSearchQuery('');
      setLessonFilter('all');
      setSubjectId(target.subjectId);
      setYearKey(target.yearKey);
      setTopicId(target.id);
    }

    const detailParts: string[] = [];
    if (replacedCount > 0) detailParts.push(`${replacedCount} replaced`);
    if (copiedCount > 0) detailParts.push(`${copiedCount} kept as copy`);
    if (skippedCount > 0) detailParts.push(`${skippedCount} skipped`);
    const detailSuffix = detailParts.length > 0 ? ` (${detailParts.join(', ')})` : '';

    showToast(`Imported ${appliedCount} lesson${appliedCount === 1 ? '' : 's'} from "${packTitle}"${detailSuffix}`, {
      label: 'Undo',
      onAction: () => {
        setCustomLessons(prevCustom);
        setLessonOverrides(prevOverrides);
        setHiddenBuiltinIds(prevHiddenBuiltins);
        showToast('Reverted pack import');
      },
    });
  };

  const handleSaveBlackboardPng = async () => {
    if (!activeLesson) return;
    const ok = await exportBlackboardHandoutPng(activeLesson, professorName);
    showToast(ok ? 'Saved Blackboard Handout (.png)' : 'Could not export Blackboard image.');
  };

  // Global window drag-and-drop for .folio-pack.json / .json files (ignores internal lesson dragging)
  useEffect(() => {
    const hasFiles = (e: DragEvent) =>
      Array.from(e.dataTransfer?.types ?? []).includes('Files');

    const onDragEnter = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepthRef.current += 1;
      setDragFileOver(true);
    };

    const onDragOver = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    };

    const onDragLeave = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
      if (dragDepthRef.current === 0) setDragFileOver(false);
    };

    const onDrop = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepthRef.current = 0;
      setDragFileOver(false);

      const file = e.dataTransfer?.files?.[0];
      if (!file) return;
      void file
        .text()
        .then((text) => {
          const parsed = parseLessonExchangeInput(text);
          if (!parsed.ok) {
            showToast(parsed.error);
            return;
          }
          if (parsed.kind === 'backup') {
            setConfirmState({
              open: true,
              title: 'Restore Full Folio Backup?',
              description: `Applying "${file.name}" will restore settings, seals, favourites, notes, custom lessons, and logbook from that backup.`,
              confirmLabel: 'Restore Backup',
              onConfirm: () => {
                applyBackupPayload(parsed.data);
                setConfirmState(null);
              },
            });
            return;
          }
          setExchangeState({
            open: true,
            tab: 'import',
            preselectCurrent: false,
            pendingPack: parsed.pack,
          });
        })
        .catch(() => {
          showToast('Could not read dropped file.');
        });
    };

    window.addEventListener('dragenter', onDragEnter);
    window.addEventListener('dragover', onDragOver);
    window.addEventListener('dragleave', onDragLeave);
    window.addEventListener('drop', onDrop);
    return () => {
      window.removeEventListener('dragenter', onDragEnter);
      window.removeEventListener('dragover', onDragOver);
      window.removeEventListener('dragleave', onDragLeave);
      window.removeEventListener('drop', onDrop);
    };
  }, [applyBackupPayload, showToast]);

  const handleShareLesson = async () => {
    if (!activeLesson) return;
    const code = encodeSharedLesson(activeLesson);
    const ok = await copyText(code);
    showToast(ok ? 'Copied shareable lesson code!' : 'Could not copy share code.');
  };

  const handleToggleBeat = (beatKey: string) => {
    if (!activeLesson) return;
    const id = activeLesson.id;
    setCheckedBeatsByLesson((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] ?? {}),
        [beatKey]: !prev[id]?.[beatKey],
      },
    }));
  };

  const handleCopySpokenText = async (text: string, label: string) => {
    const ok = await copyText(text);
    showToast(ok ? `Copied ${label}!` : 'Could not copy automatically.');
  };

  const handleCopyAllMes = async () => {
    if (!activeLesson) return;
    const allMes = getAllMeCommands(activeLesson);
    const formattedMes = allMes.map((m) =>
      formatEmoteForChat(m, chatFormat, customChatPrefix, activeStudent?.name ?? null)
    );
    const ok = await copyText(formattedMes.join('\n'));
    if (ok) {
      const marked: Record<string, boolean> = {};
      for (const cmd of allMes) marked[cmd] = true;
      for (const cmd of formattedMes) marked[cmd] = true;
      setCopiedCommands((prev) => ({ ...prev, ...marked }));
      showToast(`Copied all ${allMes.length} emotes!`);
    } else {
      showToast('Could not copy automatically.');
    }
  };

  const handleResetLessonState = () => {
    if (!activeLesson) return;
    const id = activeLesson.id;
    const prevBeats = checkedBeatsByLesson[id];
    const prevCopied = copiedCommands;

    setCheckedBeatsByLesson((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setCopiedCommands({});
    showToast('Lesson checklist & /me status reset', {
      label: 'Undo',
      onAction: () => {
        if (prevBeats) setCheckedBeatsByLesson((prev) => ({ ...prev, [id]: prevBeats }));
        if (Object.keys(prevCopied).length > 0) setCopiedCommands(prevCopied);
        showToast('Restored checkmarks');
      },
    });
  };

  const handleUpdateAmbientChannel = (id: AmbientChannelId, next: AmbientChannelState) => {
    setAmbientChannels((prev) => ({ ...prev, [id]: next }));
    soundEngine.setChannel(id, next.enabled, next.volume);
  };

  const handleChangeMasterVolume = (vol: number) => {
    setMasterVolume(vol);
    soundEngine.setMasterVolume(vol);
  };

  const handleStopAllAmbient = () => {
    soundEngine.stopAllAmbient();
    setAmbientChannels((prev) => ({
      hearth: { ...prev.hearth, enabled: false },
      rain: { ...prev.rain, enabled: false },
      cauldron: { ...prev.cauldron, enabled: false },
      wind: { ...prev.wind, enabled: false },
    }));
  };

  const ambientActive = Object.values(ambientChannels).some((c) => c.enabled);

  // Mini Companion Mode View
  if (miniMode && activeLesson) {
    return (
      <>
        <MiniCompanionView
          lesson={activeLesson}
          houseTheme={houseTheme}
          unsentMeCount={unsentMeCount}
          nextMeCommand={nextMeCommand}
          copiedCommands={activeCopiedMap}
          quickMacros={quickMacros}
          professorName={professorName}
          showChatPreview={showChatPreview}
          chatFormat={chatFormat}
          customChatPrefix={customChatPrefix}
          rosterStudents={eligibleStudents}
          activeStudentName={activeStudent?.name ?? null}
          onCopyNextMe={handleCopyNextMe}
          onCopyCommand={handleCopyCommand}
          onCopyMacro={async (m) => {
            const ok = await copyText(formatEmoteForChat(m.command, chatFormat, customChatPrefix));
            showToast(ok ? `Copied "${m.label}" macro!` : 'Could not copy automatically.');
          }}
          onFairPickStudent={handleFairPickStudent}
          onOpenCastRoll={() => setCastRollOpen(true)}
          onExitMiniMode={handleToggleMiniMode}
        />
        <CastRollModal
          isOpen={castRollOpen}
          lesson={activeLesson}
          professorName={professorName}
          chatFormat={chatFormat}
          customChatPrefix={customChatPrefix}
          rosterStudents={eligibleStudents}
          activeStudentName={activeStudent?.name ?? null}
          sfxEnabled={sfxEnabled}
          onFairPickStudent={handleFairPickStudent}
          onCopyText={async (text, label) => {
            const ok = await copyText(text);
            showToast(ok ? label : 'Could not copy automatically.');
          }}
          onClose={() => setCastRollOpen(false)}
        />
        <Toast toast={toast} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative antialiased selection:bg-amber-700/30">
      <CastleAtmosphere
        enabled={castleAtmosphereEnabled}
        surfaceMode={surfaceMode}
        houseTheme={houseTheme}
        skyMode={skyMode}
        ambientChannels={ambientChannels}
      />
      <SubjectMagicLayer
        activeSubjectId={activeLesson?.subjectId ?? subjectId}
        surfaceMode={surfaceMode}
        enabled={castleAtmosphereEnabled}
      />
      <CandlesCanvas
        enabled={candlesEnabled}
        surfaceMode={surfaceMode}
        windActive={ambientChannels.wind.enabled}
        leviosaActive={leviosaActive}
        candleCommand={candleCommand}
        onCandleToast={(msg) => showToast(msg)}
      />
      <GoldenSnitchScroll
        visible={!liveMode && !miniMode && Boolean(activeLesson)}
        houseTheme={houseTheme}
        onCatchSnitch={(houseName) => {
          soundEngine.playSfx('snitch', sfxEnabled);
          showToast(`Caught the Golden Snitch! 150 Points to ${houseName}!`);
        }}
      />
      <WizardingEffectsOverlay
        houseTheme={houseTheme}
        marauderMapActive={marauderMapActive}
        peevesActive={peevesActive}
        patronusPulseId={patronusPulseId}
        owlFlightId={owlFlightId}
        timeTurnerPulseId={timeTurnerPulseId}
        obliviatePulseId={obliviatePulseId}
        rosterStudents={eligibleStudents}
        onDismissPeeves={() => {
          setPeevesActive(false);
          setCandleCommand((prev) => ({ id: (prev?.id ?? 0) + 1, type: 'calm' }));
          soundEngine.playSfx('finite', sfxEnabled);
          showToast('Banished Peeves — floating candle righted.');
        }}
        onDismissMarauder={() => {
          setMarauderMapActive(false);
          soundEngine.playSfx('finite', sfxEnabled);
          showToast('Mischief Managed.');
        }}
      />
      <WandTrail enabled={wandTrailEnabled} />

      {flashMode === 'lumos' && <div className="lumos-flash-overlay" aria-hidden="true" />}
      {flashMode === 'nox' && <div className="nox-flash-overlay" aria-hidden="true" />}

      <Header
        professorName={professorName}
        activeSubjectName={activeLesson?.subjectName ?? 'Curriculum'}
        activeYearLabel={activeLesson?.yearLabel ?? YEAR_LABELS[yearKey]}
        houseTheme={houseTheme}
        liveMode={liveMode}
        sidebarCollapsed={sidebarCollapsed}
        toolsOpen={toolsOpen}
        appearanceOpen={appearanceOpen}
        hasActiveTools={
          companionTab !== null ||
          scheduledLessons.length > 0 ||
          ambientActive ||
          liveMode ||
          miniMode
        }
        onToggleSidebar={() => setSidebarCollapsed((c) => !c)}
        onToggleMobileDrawer={() => setMobileDrawerOpen((o) => !o)}
        onOpenCommandPalette={() => {
          setAppearanceOpen(false);
          setToolsOpen(false);
          setCommandPaletteOpen(true);
        }}
        onOpenTeleprompter={() => setTeleprompterOpen(true)}
        onOpenAppointmentLetter={() => {
          setAppointmentFirstRun(false);
          setAppointmentOpen(true);
        }}
        onExitLiveMode={() => setLiveMode(false)}
        onDropLessonToSchedule={handleAddLessonToScheduleById}
        onToggleTools={() => {
          setAppearanceOpen(false);
          setToolsOpen((o) => !o);
        }}
        onToggleAppearance={() => {
          setToolsOpen(false);
          setAppearanceOpen((o) => !o);
        }}
      />

      <div className="relative flex-1 flex min-w-0">
        <Sidebar
          curriculum={CURRICULUM}
          allLessons={mergedLessons}
          visibleLessons={visibleLessons}
          recentLessons={recentLessons}
          activeSubjectId={subjectId}
          activeYearKey={yearKey}
          yearLabels={YEAR_LABELS}
          activeTopicId={activeLesson?.id ?? ''}
          houseTheme={houseTheme}
          taughtIds={taughtIds}
          taughtCounts={taughtCounts}
          favoriteIds={favoriteIds}
          lessonFilter={lessonFilter}
          liveMode={liveMode}
          sidebarCollapsed={sidebarCollapsed}
          onChangeFilter={setLessonFilter}
          onSelectSubject={handleSelectSubject}
          onSelectYear={handleSelectYear}
          onSelectLesson={handleSelectLesson}
          onToggleFavorite={handleToggleFavorite}
          onCreateNewLesson={() =>
            setEditorState({ open: true, mode: 'create', sourceLesson: null })
          }
          onClearSearch={() => setSearchQuery('')}
          mobileOpen={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
        />

        <main className="relative z-10 flex-1 min-w-0 flex flex-col justify-between">
          <div className="flex-1 flex flex-col gap-6 px-5 sm:px-10 pt-6 pb-12">
            {activeLesson ? (
              <LessonFolio
                lesson={activeLesson}
                surfaceMode={surfaceMode}
                taughtCount={taughtCounts[activeLesson.id] ?? 0}
                isFavorite={favoriteIds.has(activeLesson.id)}
                isScheduled={scheduleIds.has(activeLesson.id)}
                hasPrev={hasPrev}
                hasNext={hasNext}
                checkedBeats={checkedBeatsByLesson[activeLesson.id] ?? {}}
                copiedCommands={activeCopiedMap}
                marginNote={marginNotes[activeLesson.id] ?? ''}
                professorName={professorName}
                showChatPreview={showChatPreview}
                chatFormat={chatFormat}
                customChatPrefix={customChatPrefix}
                activeStudentName={activeStudent?.name ?? null}
                onPrev={() => {
                  if (hasPrev) setTopicId(visibleLessons[activeIndex - 1].id);
                }}
                onNext={() => {
                  if (hasNext) setTopicId(visibleLessons[activeIndex + 1].id);
                }}
                onIncrementTaught={handleIncrementTaught}
                onDecrementTaught={handleDecrementTaught}
                onToggleFavorite={() => handleToggleFavorite(activeLesson.id)}
                onToggleScheduled={() => handleToggleSchedule(activeLesson.id)}
                onToggleBeat={handleToggleBeat}
                onCopyCommand={handleCopyCommand}
                onCopySpokenText={handleCopySpokenText}
                onResetLessonState={handleResetLessonState}
                onChangeMarginNote={(val) =>
                  setMarginNotes((prev) => ({ ...prev, [activeLesson.id]: val }))
                }
                onOpenShareSheet={() => setShareModalOpen(true)}
                onRemixLesson={() =>
                  setEditorState({ open: true, mode: 'remix', sourceLesson: activeLesson })
                }
                onEditLesson={() =>
                  setEditorState({ open: true, mode: 'edit', sourceLesson: activeLesson })
                }
                onInlineUpdateLesson={handleInlineUpdateLesson}
                onRevertBuiltinLesson={() => handleRevertBuiltinLesson(activeLesson)}
                onHideBuiltinLesson={() => handleHideBuiltinLesson(activeLesson)}
                onDeleteCustomLesson={() => handleDeleteCustomLesson(activeLesson)}
                leviosaActive={leviosaActive}
                riddikulusPulseId={riddikulusPulseId}
              />
            ) : (
              <div
                className="folio-sheet folio-measure rounded-2xl p-10 text-center w-full mx-auto space-y-4"
                style={{ color: 'var(--ink-muted)' }}
              >
                <div className="space-y-1.5">
                  <h2 className="font-cinzel text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                    {mergedLessons.length === 0 ? 'Clean Slate Folio' : 'No Lessons Shown Here'}
                  </h2>
                  <p className="text-sm leading-relaxed max-w-md mx-auto">
                    {mergedLessons.length === 0
                      ? 'All built-in lessons have been removed. Create your own lesson, import a lesson pack from another professor, or restore the default curriculum anytime.'
                      : 'No lessons matched this year band or filter.'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setEditorState({ open: true, mode: 'create', sourceLesson: null })
                    }
                    className="px-4 py-2 rounded-xl text-xs folio-cta"
                  >
                    + Create Lesson
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setExchangeState({
                        open: true,
                        tab: 'import',
                        preselectCurrent: false,
                        pendingPack: null,
                      })
                    }
                    className="px-3.5 py-2 rounded-xl text-xs font-medium border folio-hover"
                    style={{
                      background: 'var(--surface-elevated)',
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink)',
                    }}
                  >
                    Import Lesson Pack
                  </button>
                  {(searchQuery.trim() || lessonFilter !== 'all') && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setLessonFilter('all');
                      }}
                      className="px-3.5 py-2 rounded-xl text-xs font-medium border folio-hover"
                      style={{
                        background: 'var(--surface-elevated)',
                        borderColor: 'var(--hairline-strong)',
                        color: 'var(--ink)',
                      }}
                    >
                      Clear Filter
                    </button>
                  )}
                  {hiddenBuiltinIds.length > 0 && (
                    <button
                      type="button"
                      onClick={handleRestoreAllDefaultLessons}
                      className="px-3.5 py-2 rounded-xl text-xs font-medium border folio-hover"
                      style={{
                        background: 'var(--accent-soft)',
                        borderColor: 'var(--accent-border)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      Restore Default Lessons ({hiddenBuiltinIds.length})
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          <TeachingDock
            unsentMeCount={unsentMeCount}
            nextMeCommand={nextMeCommand}
            macros={quickMacros}
            macrosOpen={macrosOpen}
            professorName={professorName}
            showChatPreview={showChatPreview}
            chatFormat={chatFormat}
            customChatPrefix={customChatPrefix}
            rosterCount={classRoster.length}
            activeCompanionTab={companionTab}
            onCopyNextMe={handleCopyNextMe}
            onToggleMacros={() => setMacrosOpen((o) => !o)}
            onOpenCastRoll={() => {
              setLiveMode(false);
              setCompanionTab((t) => (t === 'roll' ? null : 'roll'));
            }}
            onToggleRoster={() => {
              setLiveMode(false);
              setCompanionTab((t) => (t === 'roster' ? null : 'roster'));
            }}
            onCopyMacro={async (m) => {
              const ok = await copyText(formatEmoteForChat(m.command, chatFormat, customChatPrefix));
              showToast(ok ? `Copied "${m.label}" macro!` : 'Could not copy automatically.');
            }}
            onAddMacro={(m) => {
              setQuickMacros((prev) => [...prev, m]);
              showToast(`Added macro "${m.label}"`);
            }}
            onDeleteMacro={(id) => setQuickMacros((prev) => prev.filter((m) => m.id !== id))}
            onResetDefaultMacros={() => {
              setQuickMacros(DEFAULT_QUICK_MACROS);
              showToast('Restored default professor macros');
            }}
          />
        </main>

        {/* Non-blocking Classroom Companion Rail (Roll, Twist, Roster, Queue) */}
        {!liveMode && (
          <ClassroomCompanionRail
            activeTab={companionTab}
            curriculum={CURRICULUM}
            activeLesson={activeLesson}
            activeSubjectId={activeLesson?.subjectId ?? subjectId}
            professorName={professorName}
            showChatPreview={showChatPreview}
            chatFormat={chatFormat}
            customChatPrefix={customChatPrefix}
            sfxEnabled={sfxEnabled}
            rosterStudents={classRoster}
            activeStudentId={activeStudentId}
            scheduledLessons={scheduledLessons}
            activeTopicId={activeLesson?.id ?? ''}
            isCurrentScheduled={activeLesson ? scheduleIds.has(activeLesson.id) : false}
            onChangeTab={setCompanionTab}
            onClose={() => setCompanionTab(null)}
            logbook={classLogbook}
            onEditStudent={(student) => {
              setClassRoster((prev) => prev.map((s) => s.id === student.id ? student : s));
              if (student.attendance === 'absent' && activeStudentId === student.id) setActiveStudentId(null);
            }}
            onAddStudents={handleAddStudents}
            onCallStudent={handleCallStudent}
            onFairPickStudent={handleFairPickStudent}
            onRemoveStudent={handleRemoveStudent}
            onClearRoster={handleClearRoster}
            onClearActiveStudent={() => setActiveStudentId(null)}
            onToggleCurrentScheduled={() => {
              if (activeLesson) handleToggleSchedule(activeLesson.id);
            }}
            onSelectLesson={handleSelectLesson}
            onMoveSchedule={handleMoveSchedule}
            onReorderSchedule={handleReorderSchedule}
            onAddLessonById={handleAddLessonToScheduleById}
            onRemoveScheduleItem={(id) => setScheduleArray((prev) => prev.filter((x) => x !== id))}
            onClearSchedule={() => {
              const prevSchedule = [...scheduleArray];
              setScheduleArray([]);
              showToast('Queue cleared', {
                label: 'Undo',
                onAction: () => {
                  setScheduleArray(prevSchedule);
                  showToast('Queue restored');
                },
              });
            }}
            onNextScheduled={handleNextScheduled}
            onCopyText={async (text, label) => {
              const ok = await copyText(text);
              showToast(ok ? label : 'Could not copy automatically.');
            }}
          />
        )}

        {/* Split-Screen Pinned /me Launchpad when Live Mode is active */}
        {liveMode && activeLesson && (
          <LiveMeLaunchpad
            lesson={activeLesson}
            copiedCommands={activeCopiedMap}
            professorName={professorName}
            showChatPreview={showChatPreview}
            chatFormat={chatFormat}
            customChatPrefix={customChatPrefix}
            onCopyCommand={handleCopyCommand}
            onCopyNextMe={handleCopyNextMe}
          />
        )}
      </div>

      <ToolsPopover
        isOpen={toolsOpen}
        liveMode={liveMode}
        miniMode={miniMode}
        activeCompanionTab={companionTab}
        scheduleCount={scheduledLessons.length}
        masterVolume={masterVolume}
        ambientChannels={ambientChannels}
        taughtCount={taughtIds.size}
        totalCount={mergedLessons.length}
        onSetViewMode={(mode) => {
          if (mode === 'standard') {
            if (miniMode) handleToggleMiniMode();
            setLiveMode(false);
          } else if (mode === 'split') {
            if (miniMode) handleToggleMiniMode();
            setCompanionTab(null);
            setLiveMode(true);
          } else {
            setCompanionTab(null);
            if (!miniMode) handleToggleMiniMode();
          }
        }}
        onOpenCompanionTab={(tab) => {
          setLiveMode(false);
          setCompanionTab(tab);
        }}
        onChangeMasterVolume={handleChangeMasterVolume}
        onUpdateAmbientChannel={handleUpdateAmbientChannel}
        onStopAllAmbient={handleStopAllAmbient}
        onOwlPost={() => triggerOwlPost()}
        onOpenLessonExchange={() =>
          setExchangeState({
            open: true,
            tab: 'export',
            preselectCurrent: false,
            pendingPack: null,
          })
        }
        onOpenLogbookModal={() => setLogbookModalOpen(true)}
        onOpenSettings={(tab = 'profile') => {
          setSettingsTab(tab);
          setProfessorModalOpen(true);
        }}
        restrictedUnlocked={restrictedUnlocked}
        onOpenRestrictedSection={() => setRestrictedOpen(true)}
        onClose={() => setToolsOpen(false)}
      />

      <AppearancePopover
        isOpen={appearanceOpen}
        houseTheme={houseTheme}
        surfaceMode={surfaceMode}
        readingFontSize={readingFontSize}
        readingFontFamily={readingFontFamily}
        readingWidth={readingWidth}
        castleAtmosphereEnabled={castleAtmosphereEnabled}
        skyMode={skyMode}
        candlesEnabled={candlesEnabled}
        wandTrailEnabled={wandTrailEnabled}
        sfxEnabled={sfxEnabled}
        onChangeHouse={handleChangeHouse}
        onSetSurface={(mode) => setSurfaceMode(mode)}
        onSetReadingFontSize={setReadingFontSize}
        onSetReadingFontFamily={setReadingFontFamily}
        onSetReadingWidth={setReadingWidth}
        onToggleCastleAtmosphere={() => {
          setCastleAtmosphereEnabled((prev) => {
            const next = !prev;
            showToast(next ? 'Hogwarts Castle Skyline Lit' : 'Castle Skyline Hidden');
            return next;
          });
        }}
        onSetSkyMode={setSkyMode}
        onToggleCandles={() => {
          setCandlesEnabled((prev) => {
            const next = !prev;
            showToast(next ? 'Great Hall Candles Lit' : 'Candles Dimmed');
            return next;
          });
        }}
        onToggleWandTrail={() => setWandTrailEnabled((p) => !p)}
        onToggleSfx={() => setSfxEnabled((p) => !p)}
        onClose={() => setAppearanceOpen(false)}
      />

      <CommandPalette
        isOpen={commandPaletteOpen}
        allLessons={mergedLessons}
        recentLessons={recentLessons}
        quickMacros={quickMacros}
        taughtIds={taughtIds}
        taughtCounts={taughtCounts}
        favoriteIds={favoriteIds}
        surfaceMode={surfaceMode}
        liveMode={liveMode}
        onSelectLesson={handleSelectLesson}
        onAccioLesson={(lesson) => {
          handleSelectLesson(lesson);
          soundEngine.playSfx('lumos', sfxEnabled);
          showToast(`Accio! Summoned “${lesson.title}”`);
        }}
        onCopyMacro={async (m) => {
          const ok = await copyText(formatEmoteForChat(m.command, chatFormat, customChatPrefix));
          showToast(ok ? `Copied "${m.label}" macro!` : 'Could not copy automatically.');
        }}
        onTriggerSpell={handleTriggerSpell}
        onOwlPost={() => triggerOwlPost()}
        onOpenTeleprompter={() => setTeleprompterOpen(true)}
        onToggleMiniMode={handleToggleMiniMode}
        onOpenTwist={() => {
          setLiveMode(false);
          setCompanionTab('twist');
        }}
        onOpenSoundMixer={() => setToolsOpen(true)}
        onOpenLogbook={() => setLogbookModalOpen(true)}
        onOpenProfessor={() => {
          setSettingsTab('profile');
          setProfessorModalOpen(true);
        }}
        onSaveBlackboardPng={handleSaveBlackboardPng}
        onOpenCastRoll={() => {
          setLiveMode(false);
          setCompanionTab('roll');
        }}
        onOpenLessonExchange={() =>
          setExchangeState({
            open: true,
            tab: 'export',
            preselectCurrent: false,
            pendingPack: null,
          })
        }
        onOpenAppointmentLetter={() => {
          setAppointmentFirstRun(false);
          setAppointmentOpen(true);
        }}
        onOpenShortcuts={() => {
          setSettingsTab('shortcuts');
          setProfessorModalOpen(true);
        }}
        onCreateNewLesson={() =>
          setEditorState({ open: true, mode: 'create', sourceLesson: null })
        }
        onToggleSurface={() =>
          setSurfaceMode((prev) => (prev === 'dark' ? 'parchment' : 'dark'))
        }
        onToggleLiveMode={() =>
          setLiveMode((prev) => {
            const next = !prev;
            if (next) setCompanionTab(null);
            return next;
          })
        }
        onChangeHouse={handleChangeHouse}
        onClose={() => setCommandPaletteOpen(false)}
      />

      {activeLesson && (
        <TeleprompterModal
          isOpen={teleprompterOpen}
          lesson={activeLesson}
          copiedCommands={activeCopiedMap}
          professorName={professorName}
          showChatPreview={showChatPreview}
          chatFormat={chatFormat}
          customChatPrefix={customChatPrefix}
          rosterStudents={eligibleStudents}
          activeStudent={activeStudent}
          onCopyCommand={handleCopyCommand}
          onCopySpokenText={handleCopySpokenText}
          onFairPickStudent={handleFairPickStudent}
          onClose={() => setTeleprompterOpen(false)}
        />
      )}

      <LessonEditorModal
        isOpen={editorState.open}
        mode={editorState.mode}
        curriculum={CURRICULUM}
        yearLabels={YEAR_LABELS}
        defaultSubjectId={subjectId}
        defaultYearKey={yearKey}
        sourceLesson={editorState.sourceLesson}
        onClose={() => setEditorState((s) => ({ ...s, open: false }))}
        onSave={handleSaveLesson}
      />

      <ProfessorModal
        isOpen={professorModalOpen}
        initialTab={settingsTab}
        curriculum={CURRICULUM}
        professorName={professorName}
        primarySubjectId={primarySubjectId}
        showChatPreview={showChatPreview}
        chatFormat={chatFormat}
        customChatPrefix={customChatPrefix}
        globalHotkeysEnabled={globalHotkeysEnabled}
        diskSyncStatus={diskSyncStatus}
        dataPath={diskDataPath}
        customCount={customLessons.length}
        editedCount={Object.keys(lessonOverrides).length}
        hiddenBuiltinCount={hiddenBuiltinIds.length}
        totalBuiltinCount={ALL_LESSONS.length}
        favoriteCount={favoriteIds.size}
        taughtCount={taughtIds.size}
        onChangeProfessorName={setProfessorName}
        onChangePrimarySubject={setPrimarySubjectId}
        onToggleChatPreview={() => setShowChatPreview((p) => !p)}
        onChangeChatFormat={setChatFormat}
        onChangeCustomChatPrefix={setCustomChatPrefix}
        onToggleGlobalHotkeys={() => setGlobalHotkeysEnabled((p) => !p)}
        onOpenAppointmentLetter={() => {
          setAppointmentFirstRun(false);
          setAppointmentOpen(true);
        }}
        onOpenLessonExchange={() =>
          setExchangeState({
            open: true,
            tab: 'export',
            preselectCurrent: false,
            pendingPack: null,
          })
        }
        onExportBackup={handleExportBackup}
        onImportBackupFile={handleImportBackupFile}
        onDeleteAllDefaultLessons={handleDeleteAllDefaultLessons}
        onRestoreAllDefaultLessons={handleRestoreAllDefaultLessons}
        onClose={() => setProfessorModalOpen(false)}
      />

      <TermLogbookModal
        isOpen={logbookModalOpen}
        curriculum={CURRICULUM}
        allLessons={mergedLessons}
        taughtIds={taughtIds}
        taughtCounts={taughtCounts}
        logbook={classLogbook}
        onCorrectAttendance={(entryId, studentId, status) =>
          setClassLogbook((prev) => prev.map((entry) => entry.id !== entryId ? entry : {
            ...entry,
            attendance: entry.attendance?.map((row) => row.studentId === studentId ? { ...row, status } : row),
          }))
        }
        onSelectSubject={handleSelectSubject}
        onUpdateLogNote={(entryId, notes) =>
          setClassLogbook((prev) => prev.map((e) => (e.id === entryId ? { ...e, notes } : e)))
        }
        onDeleteLogEntry={(entryId) =>
          setClassLogbook((prev) => prev.filter((e) => e.id !== entryId))
        }
        onClearLogbook={() => {
          setConfirmState({
            open: true,
            title: 'Clear Term Logbook?',
            description:
              'This will remove all dated teaching history notes from your Term Logbook. Your Taught seals remain untouched.',
            confirmLabel: 'Clear Logbook',
            destructive: true,
            onConfirm: () => {
              setClassLogbook([]);
              setConfirmState(null);
              showToast('Term Logbook cleared');
            },
          });
        }}
        onClose={() => setLogbookModalOpen(false)}
      />

      <AppointmentLetterModal
        isOpen={appointmentOpen}
        isFirstRun={appointmentFirstRun}
        curriculum={CURRICULUM}
        professorName={professorName}
        primarySubjectId={primarySubjectId}
        houseTheme={houseTheme}
        surfaceMode={surfaceMode}
        chatFormat={chatFormat}
        customChatPrefix={customChatPrefix}
        onChangeProfessorName={setProfessorName}
        onChangePrimarySubject={setPrimarySubjectId}
        onChangeHouse={handleChangeHouse}
        onSetSurface={(mode) => setSurfaceMode(mode)}
        onChangeChatFormat={setChatFormat}
        onChangeCustomChatPrefix={setCustomChatPrefix}
        onComplete={(switchToPrimary) => {
          setOnboardingCompleted(true);
          setAppointmentOpen(false);
          if (switchToPrimary) {
            handleSelectSubject(primarySubjectId);
          }
          soundEngine.playSfx('waxSeal', sfxEnabled);
          showToast('Faculty Appointment sealed & saved');
        }}
        onClose={() => {
          setOnboardingCompleted(true);
          setAppointmentOpen(false);
        }}
      />

      <LessonExchangeModal
        isOpen={exchangeState.open}
        initialTab={exchangeState.tab}
        preselectCurrent={exchangeState.preselectCurrent}
        initialImportPack={exchangeState.pendingPack}
        curriculum={CURRICULUM}
        allLessons={mergedLessons}
        activeLesson={activeLesson}
        activeSubjectId={subjectId}
        favoriteIds={favoriteIds}
        customLessonIds={new Set(customLessons.map((c) => c.id))}
        editedBuiltinIds={new Set(Object.keys(lessonOverrides))}
        professorName={professorName}
        onImportLessons={handleImportLessonPack}
        onImportFullBackupFile={(file) => {
          setConfirmState({
            open: true,
            title: 'Restore Full Folio Backup?',
            description: `Applying "${file.name}" will restore settings, seals, favourites, notes, custom lessons, and logbook.`,
            confirmLabel: 'Restore Backup',
            onConfirm: () => {
              void handleImportBackupFile(file);
              setConfirmState(null);
            },
          });
        }}
        onNotify={(msg) => showToast(msg)}
        onClose={() => setExchangeState((s) => ({ ...s, open: false, pendingPack: null }))}
      />

      <ShareLessonModal
        isOpen={shareModalOpen}
        lesson={activeLesson}
        professorName={professorName}
        meCount={activeAllMes.length}
        onSaveBlackboardPng={handleSaveBlackboardPng}
        onOpenLessonExchange={() =>
          setExchangeState({
            open: true,
            tab: 'export',
            preselectCurrent: true,
            pendingPack: null,
          })
        }
        onCopyQuickShareCode={handleShareLesson}
        onPrint={() => window.print()}
        onDownloadMarkdown={() => {
          if (!activeLesson) return;
          downloadLessonMarkdown(activeLesson, marginNotes[activeLesson.id], professorName);
          showToast('Downloaded Markdown lesson sheet');
        }}
        onCopyAllMes={handleCopyAllMes}
        onClose={() => setShareModalOpen(false)}
      />

      <CastRollModal
        isOpen={castRollOpen}
        lesson={activeLesson}
        professorName={professorName}
        chatFormat={chatFormat}
        customChatPrefix={customChatPrefix}
        rosterStudents={eligibleStudents}
        activeStudentName={activeStudent?.name ?? null}
        sfxEnabled={sfxEnabled}
        onFairPickStudent={handleFairPickStudent}
        onCopyText={async (text, label) => {
          const ok = await copyText(text);
          showToast(ok ? label : 'Could not copy automatically.');
        }}
        onClose={() => setCastRollOpen(false)}
      />

      {dragFileOver && (
        <div
          aria-hidden="true"
          className="no-print fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-6 pointer-events-none"
        >
          <div
            className="apple-popover rounded-3xl px-8 py-7 text-center border-2 border-dashed max-w-md space-y-2"
            style={{ borderColor: 'var(--accent-border)' }}
          >
            <p className="font-cinzel text-lg font-semibold" style={{ color: 'var(--ink)' }}>
              Drop Lesson Pack to Import
            </p>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Release a <code className="font-mono-cmd">.folio-pack.json</code> or Folio backup file
              to preview &amp; merge lessons safely.
            </p>
          </div>
        </div>
      )}

      <RestrictedSectionModal
        isOpen={restrictedOpen}
        onCastSpell={handleTriggerSpell}
        onClose={() => setRestrictedOpen(false)}
      />

      <ConfirmDialog
        isOpen={Boolean(confirmState?.open)}
        title={confirmState?.title ?? ''}
        description={confirmState?.description ?? ''}
        confirmLabel={confirmState?.confirmLabel}
        destructive={confirmState?.destructive}
        onConfirm={() => confirmState?.onConfirm()}
        onCancel={() => setConfirmState(null)}
      />

      <Toast toast={toast} />
    </div>
  );
}
