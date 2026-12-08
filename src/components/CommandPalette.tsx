import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Check,
  Clock,
  Copy,
  Dices,
  Image as ImageIcon,
  Keyboard,
  Maximize2,
  Minimize2,
  Moon,
  Package,
  PictureInPicture2,
  Plus,
  Presentation,
  ScrollText,
  Search,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  Volume2,
  Wand2,
  Zap,
} from 'lucide-react';
import { HOUSE_THEMES, HOUSE_THEME_ORDER } from '../data/themes';
import { matchSpellsForQuery, type SpellId } from '../data/spellbook';
import type { FlattenedLesson, HouseTheme, QuickMacro, SurfaceMode } from '../types/curriculum';
import { getAllMeCommands } from '../utils/exportLesson';
import { emitWandSparks } from '../utils/sparks';
import { SubjectIcon } from './SubjectIcon';

interface CommandPaletteProps {
  isOpen: boolean;
  allLessons: FlattenedLesson[];
  recentLessons: FlattenedLesson[];
  quickMacros: QuickMacro[];
  taughtIds: Set<string>;
  taughtCounts: Record<string, number>;
  favoriteIds: Set<string>;
  surfaceMode: SurfaceMode;
  liveMode: boolean;
  onSelectLesson: (lesson: FlattenedLesson) => void;
  onAccioLesson?: (lesson: FlattenedLesson) => void;
  onCopyMacro: (macro: QuickMacro) => void;
  onTriggerSpell: (spell: SpellId) => void;
  onOwlPost: () => void;
  onOpenTeleprompter: () => void;
  onToggleMiniMode: () => void;
  onOpenTwist: () => void;
  onOpenSoundMixer: () => void;
  onOpenLogbook: () => void;
  onOpenProfessor: () => void;
  onSaveBlackboardPng: () => void;
  onOpenCastRoll: () => void;
  onOpenLessonExchange: () => void;
  onOpenAppointmentLetter: () => void;
  onOpenShortcuts: () => void;
  onCreateNewLesson: () => void;
  onToggleSurface: () => void;
  onToggleLiveMode: () => void;
  onChangeHouse: (house: HouseTheme) => void;
  onClose: () => void;
}

type PaletteEntry =
  | {
      kind: 'spell';
      key: string;
      title: string;
      subtitle: string;
      spell: SpellId;
      secret?: boolean;
    }
  | {
      kind: 'recent';
      key: string;
      lesson: FlattenedLesson;
    }
  | {
      kind: 'lesson';
      key: string;
      lesson: FlattenedLesson;
      meCount: number;
      accio?: boolean;
    }
  | {
      kind: 'action';
      key: string;
      title: string;
      subtitle: string;
      keywords: string;
      badge?: string;
      icon:
        | 'new'
        | 'present'
        | 'mini'
        | 'owl'
        | 'twist'
        | 'surface'
        | 'live'
        | 'sound'
        | 'logbook'
        | 'settings'
        | 'handout'
        | 'roll'
        | 'exchange'
        | 'letter'
        | 'shortcuts';
      run: () => void;
    }
  | {
      kind: 'macro';
      key: string;
      macro: QuickMacro;
    }
  | {
      kind: 'theme';
      key: string;
      house: HouseTheme;
    };

export function CommandPalette({
  isOpen,
  allLessons,
  recentLessons,
  quickMacros,
  taughtIds,
  taughtCounts,
  favoriteIds,
  surfaceMode,
  liveMode,
  onSelectLesson,
  onAccioLesson,
  onCopyMacro,
  onTriggerSpell,
  onOwlPost,
  onOpenTeleprompter,
  onToggleMiniMode,
  onOpenTwist,
  onOpenSoundMixer,
  onOpenLogbook,
  onOpenProfessor,
  onSaveBlackboardPng,
  onOpenCastRoll,
  onOpenLessonExchange,
  onOpenAppointmentLetter,
  onOpenShortcuts,
  onCreateNewLesson,
  onToggleSurface,
  onToggleLiveMode,
  onChangeHouse,
  onClose,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [isOpen]);

  const actions = useMemo<Extract<PaletteEntry, { kind: 'action' }>[]>(
    () => [
      {
        kind: 'action',
        key: 'act-present',
        title: 'Present Class (Teleprompter View)',
        subtitle: 'Step-by-step cue presenter with automatic Copy & Next',
        keywords: 'present teleprompter cues slides step teach',
        badge: 'P',
        icon: 'present',
        run: onOpenTeleprompter,
      },
      {
        kind: 'action',
        key: 'act-mini',
        title: 'Pin Always-on-Top Mini Companion HUD',
        subtitle: 'Compact floating corner window for single-monitor RP',
        keywords: 'mini hud pip compact floating companion window',
        badge: 'H',
        icon: 'mini',
        run: onToggleMiniMode,
      },
      {
        kind: 'action',
        key: 'act-new',
        title: 'Create New Custom Lesson',
        subtitle: 'Open the full 4-phase lesson composer',
        keywords: 'new create custom lesson write modal',
        icon: 'new',
        run: onCreateNewLesson,
      },
      {
        kind: 'action',
        key: 'act-owl',
        title: 'Owl Post — Draw Random Lesson',
        subtitle: 'Jump to a surprise untaught lesson',
        keywords: 'owl post random surprise draw shuffle',
        icon: 'owl',
        run: onOwlPost,
      },
      {
        kind: 'action',
        key: 'act-twist',
        title: 'Draw Classroom RP Twist',
        subtitle: 'Open spontaneous classroom mishap deck',
        keywords: 'twist deck mishap event roll dice',
        icon: 'twist',
        run: onOpenTwist,
      },
      {
        kind: 'action',
        key: 'act-surface',
        title: surfaceMode === 'dark' ? 'Switch to Warm Parchment' : 'Switch to Dark Desk',
        subtitle: 'Toggle light sepia paper and dark studio ink',
        keywords: 'parchment dark desk theme light mode appearance lumos nox',
        icon: 'surface',
        run: onToggleSurface,
      },
      {
        kind: 'action',
        key: 'act-live',
        title: liveMode ? 'Exit Live Focus Mode' : 'Enter Live Focus Mode',
        subtitle: 'Pin the Live /me Launchpad beside the lesson sheet',
        keywords: 'live focus launchpad split mode',
        badge: 'F',
        icon: 'live',
        run: onToggleLiveMode,
      },
      {
        kind: 'action',
        key: 'act-sound',
        title: 'Castle Soundscape Mixer',
        subtitle: 'Hearth fire, highland rain, cauldron, tower wind',
        keywords: 'sound audio ambience music fireplace rain cauldron wind',
        icon: 'sound',
        run: onOpenSoundMixer,
      },
      {
        kind: 'action',
        key: 'act-logbook',
        title: 'Mastery Ledger & Term Logbook',
        subtitle: 'View subject mastery progress & taught history',
        keywords: 'logbook ledger mastery history export csv',
        icon: 'logbook',
        run: onOpenLogbook,
      },
      {
        kind: 'action',
        key: 'act-roll',
        title: 'Spell & Outcome Roll (1–100)',
        subtitle: 'Fair classroom 1–100 roll with plain-English tiers & RP emote',
        keywords: 'roll dice 1d100 d100 spell cast outcome check',
        badge: 'R',
        icon: 'roll',
        run: onOpenCastRoll,
      },
      {
        kind: 'action',
        key: 'act-handout',
        title: 'Save Blackboard Handout (.png)',
        subtitle: 'Export a Hogwarts-crested study & homework card image',
        keywords: 'png image chalkboard blackboard handout homework export',
        icon: 'handout',
        run: onSaveBlackboardPng,
      },
      {
        kind: 'action',
        key: 'act-exchange',
        title: 'Share & Exchange Lesson Packs',
        subtitle: 'Export or import custom & edited lessons (.folio-pack.json)',
        keywords: 'share pack export import exchange curriculum merge',
        icon: 'exchange',
        run: onOpenLessonExchange,
      },
      {
        kind: 'action',
        key: 'act-letter',
        title: 'Faculty Appointment Letter',
        subtitle: 'Edit Professor Name, Department, House, and Chat Emote Style',
        keywords: 'appointment letter onboarding setup profile chat format',
        icon: 'letter',
        run: onOpenAppointmentLetter,
      },
      {
        kind: 'action',
        key: 'act-shortcuts',
        title: 'Keyboard Shortcuts Sheet',
        subtitle: 'View all navigation, live teaching, and desktop shortcuts',
        keywords: 'keys hotkeys shortcuts help guide',
        badge: '?',
        icon: 'shortcuts',
        run: onOpenShortcuts,
      },
      {
        kind: 'action',
        key: 'act-settings',
        title: 'Professor Settings, Global Hotkeys & Backups',
        subtitle: 'RP name, system hotkeys, JSON backup, shortcuts',
        keywords: 'professor name settings tools backup import export json shortcuts hotkeys',
        icon: 'settings',
        run: onOpenProfessor,
      },
    ],
    [
      surfaceMode,
      liveMode,
      onOpenTeleprompter,
      onToggleMiniMode,
      onCreateNewLesson,
      onOwlPost,
      onOpenTwist,
      onToggleSurface,
      onToggleLiveMode,
      onOpenSoundMixer,
      onOpenLogbook,
      onSaveBlackboardPng,
      onOpenCastRoll,
      onOpenLessonExchange,
      onOpenAppointmentLetter,
      onOpenShortcuts,
      onOpenProfessor,
    ]
  );

  const entries = useMemo<PaletteEntry[]>(() => {
    const q = query.trim().toLowerCase();
    const out: PaletteEntry[] = [];

    if (!q) {
      for (const rl of recentLessons.slice(0, 3)) {
        out.push({ kind: 'recent', key: `recent-${rl.id}`, lesson: rl });
      }
      for (const act of actions) out.push(act);
      for (const macro of quickMacros.slice(0, 4)) {
        out.push({ kind: 'macro', key: `macro-${macro.id}`, macro });
      }
      return out;
    }

    const matchedSpells = matchSpellsForQuery(q);
    for (const sp of matchedSpells) {
      out.push({
        kind: 'spell',
        key: `spell-${sp.id}`,
        title: `Cast ${sp.incantation}`,
        subtitle: sp.subtitle,
        spell: sp.id,
        secret: sp.secret,
      });
    }

    const isAccioQuery = q.startsWith('accio ') && q.length > 6;
    const lessonSearchTerm = isAccioQuery ? q.slice(6).trim() : q;

    const scored: { lesson: FlattenedLesson; score: number; meCount: number }[] = [];
    if (lessonSearchTerm) {
      for (const l of allLessons) {
        const titleLower = l.title.toLowerCase();
        const subjLower = l.subjectName.toLowerCase();
        const meTexts = getAllMeCommands(l).join(' ').toLowerCase();
        const bodyHay = [
          l.yearLabel,
          l.canon,
          l.opening.hook,
          l.opening.context,
          l.core.points.map((p) => `${p.heading} ${p.detail}`).join(' '),
          l.practice.activityTitle,
          l.closing.takeaway,
          meTexts,
        ]
          .join(' ')
          .toLowerCase();

        let score = 0;
        if (titleLower.includes(lessonSearchTerm)) score += 10;
        if (titleLower.startsWith(lessonSearchTerm)) score += 6;
        if (subjLower.includes(lessonSearchTerm)) score += 4;
        if (bodyHay.includes(lessonSearchTerm)) score += 2;
        if (score > 0) {
          scored.push({ lesson: l, score, meCount: getAllMeCommands(l).length });
        }
      }
      scored.sort((a, b) => b.score - a.score);
      for (const s of scored.slice(0, 12)) {
        out.push({
          kind: 'lesson',
          key: `les-${s.lesson.id}`,
          lesson: s.lesson,
          meCount: s.meCount,
          accio: isAccioQuery,
        });
      }
    }

    for (const act of actions) {
      if (`${act.title} ${act.subtitle} ${act.keywords}`.toLowerCase().includes(q)) {
        out.push(act);
      }
    }

    for (const macro of quickMacros) {
      if (`${macro.label} ${macro.command}`.toLowerCase().includes(q)) {
        out.push({ kind: 'macro', key: `macro-${macro.id}`, macro });
      }
    }

    for (const house of HOUSE_THEME_ORDER) {
      const meta = HOUSE_THEMES[house];
      if (`${meta.name} ${meta.motto} house theme`.toLowerCase().includes(q)) {
        out.push({ kind: 'theme', key: `theme-${house}`, house });
      }
    }

    return out;
  }, [query, recentLessons, actions, quickMacros, allLessons]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-palette-idx="${selectedIndex}"]`);
    if (el instanceof HTMLElement) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  const activateEntry = (entry: PaletteEntry | undefined) => {
    if (!entry) return;
    if (entry.kind === 'spell') {
      onTriggerSpell(entry.spell);
      onClose();
    } else if (entry.kind === 'lesson' || entry.kind === 'recent') {
      if (entry.kind === 'lesson' && entry.accio && onAccioLesson) {
        emitWandSparks(window.innerWidth / 2, window.innerHeight * 0.28);
        onAccioLesson(entry.lesson);
      } else {
        onSelectLesson(entry.lesson);
      }
      onClose();
    } else if (entry.kind === 'action') {
      onClose();
      entry.run();
    } else if (entry.kind === 'macro') {
      onCopyMacro(entry.macro);
      onClose();
    } else if (entry.kind === 'theme') {
      onChangeHouse(entry.house);
      onClose();
    }
  };

  const renderActionIcon = (icon: Extract<PaletteEntry, { kind: 'action' }>['icon']) => {
    const cls = 'w-4 h-4';
    switch (icon) {
      case 'present':
        return <Presentation className={cls} />;
      case 'mini':
        return <PictureInPicture2 className={cls} />;
      case 'new':
        return <Plus className={cls} />;
      case 'owl':
        return <Shuffle className={cls} />;
      case 'twist':
        return <Dices className={cls} />;
      case 'surface':
        return surfaceMode === 'dark' ? <Sun className={cls} /> : <Moon className={cls} />;
      case 'live':
        return liveMode ? <Minimize2 className={cls} /> : <Maximize2 className={cls} />;
      case 'sound':
        return <Volume2 className={cls} />;
      case 'logbook':
        return <Award className={cls} />;
      case 'handout':
        return <ImageIcon className={cls} />;
      case 'roll':
        return <Dices className={cls} />;
      case 'exchange':
        return <Package className={cls} />;
      case 'letter':
        return <ScrollText className={cls} />;
      case 'shortcuts':
        return <Keyboard className={cls} />;
      case 'settings':
        return <SlidersHorizontal className={cls} />;
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-[10vh] px-3 sm:px-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight Command Palette"
    >
      <div
        className="apple-popover w-full max-w-xl rounded-2xl overflow-hidden flex flex-col max-h-[74vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 px-4 py-3.5 border-b"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-subtle)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex((i) => (entries.length ? (i + 1) % entries.length : 0));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex((i) => (entries.length ? (i - 1 + entries.length) % entries.length : 0));
              } else if (e.key === 'Enter') {
                e.preventDefault();
                activateEntry(entries[selectedIndex]);
              } else if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
              }
            }}
            placeholder={`Search ${allLessons.length} lessons, type 'Accio Boggart', or cast a spell (Expecto Patronum, Lumos...)`}
            className="flex-1 bg-transparent text-[14.5px] focus:outline-none"
            style={{ color: 'var(--ink)' }}
          />
          <kbd
            className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10.5px] font-medium border"
            style={{
              borderColor: 'var(--hairline)',
              color: 'var(--ink-subtle)',
              background: 'var(--surface-subtle)',
            }}
          >
            Esc
          </kbd>
        </div>

        <div ref={listRef} className="overflow-y-auto p-2 space-y-1">
          {entries.length === 0 ? (
            <div className="py-10 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
              No lessons or commands matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            entries.map((entry, idx) => {
              const active = idx === selectedIndex;
              const prev = idx > 0 ? entries[idx - 1] : null;
              const showGroupHeader = !prev || prev.kind !== entry.kind;
              const groupLabel =
                entry.kind === 'spell'
                  ? 'Spell'
                  : entry.kind === 'recent'
                  ? 'Recent Lessons'
                  : entry.kind === 'lesson'
                  ? 'Lessons'
                  : entry.kind === 'action'
                  ? 'Actions'
                  : entry.kind === 'macro'
                  ? 'Quick /me Macros'
                  : 'House Themes';

              return (
                <div key={entry.key}>
                  {showGroupHeader && (
                    <div
                      className="px-2.5 pt-2 pb-1 text-[11px] font-semibold tracking-wide"
                      style={{ color: 'var(--ink-subtle)' }}
                    >
                      {groupLabel}
                    </div>
                  )}

                  <button
                    type="button"
                    data-palette-idx={idx}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => activateEntry(entry)}
                    className="w-full text-left rounded-xl px-3 py-2 flex items-center justify-between gap-3 transition-colors"
                    style={{
                      background: active ? 'var(--accent-soft)' : 'transparent',
                      color: 'var(--ink)',
                    }}
                  >
                    {entry.kind === 'spell' && (
                      <>
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={{ background: 'var(--surface-subtle)', color: 'var(--accent-ink)' }}
                          >
                            <Wand2 className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-medium truncate">{entry.title}</div>
                            <div className="text-xs truncate" style={{ color: 'var(--ink-muted)' }}>
                              {entry.subtitle}
                            </div>
                          </div>
                        </div>
                        <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-ink)' }} />
                      </>
                    )}

                    {entry.kind === 'recent' && (
                      <>
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={{ background: 'var(--surface-subtle)', color: 'var(--ink-muted)' }}
                          >
                            <Clock className="w-3.5 h-3.5" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-medium truncate">{entry.lesson.title}</div>
                            <div className="text-xs truncate" style={{ color: 'var(--ink-muted)' }}>
                              {entry.lesson.subjectName} · {entry.lesson.yearLabel}
                            </div>
                          </div>
                        </div>
                        <span className="text-[11px] shrink-0" style={{ color: 'var(--ink-subtle)' }}>
                          Resume
                        </span>
                      </>
                    )}

                    {entry.kind === 'lesson' && (
                      <>
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={{ background: 'var(--surface-subtle)', color: 'var(--accent-ink)' }}
                          >
                            <SubjectIcon subjectId={entry.lesson.subjectId} className="w-3.5 h-3.5" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-medium truncate flex items-center gap-1.5">
                              <span className="truncate">{entry.lesson.title}</span>
                              {favoriteIds.has(entry.lesson.id) && (
                                <Star className="w-3 h-3 fill-amber-400 text-amber-400 shrink-0" />
                              )}
                              {taughtIds.has(entry.lesson.id) && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-500 shrink-0 tabular-nums">
                                  <Check className="w-3.5 h-3.5" />
                                  {(taughtCounts[entry.lesson.id] ?? 1) > 1 && (
                                    <span>×{taughtCounts[entry.lesson.id]}</span>
                                  )}
                                </span>
                              )}
                            </div>
                            <div className="text-xs truncate" style={{ color: 'var(--ink-muted)' }}>
                              {entry.lesson.subjectName} · {entry.lesson.yearLabel}
                            </div>
                          </div>
                        </div>
                        <span
                          className="text-[11px] font-medium shrink-0 tabular-nums flex items-center gap-1.5"
                          style={{ color: entry.accio ? 'var(--accent-ink)' : 'var(--ink-subtle)' }}
                        >
                          {entry.accio && (
                            <span
                              className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold border"
                              style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}
                            >
                              Accio Summon
                            </span>
                          )}
                          <span>{entry.meCount} /me</span>
                        </span>
                      </>
                    )}

                    {entry.kind === 'action' && (
                      <>
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={{ background: 'var(--surface-subtle)', color: 'var(--ink-muted)' }}
                          >
                            {renderActionIcon(entry.icon)}
                          </span>
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-medium truncate">{entry.title}</div>
                            <div className="text-xs truncate" style={{ color: 'var(--ink-muted)' }}>
                              {entry.subtitle}
                            </div>
                          </div>
                        </div>
                        {entry.badge && (
                          <kbd
                            className="px-1.5 py-0.5 rounded text-[11px] font-medium border shrink-0"
                            style={{
                              borderColor: 'var(--hairline)',
                              color: 'var(--ink-subtle)',
                              background: 'var(--surface-subtle)',
                            }}
                          >
                            {entry.badge}
                          </kbd>
                        )}
                      </>
                    )}

                    {entry.kind === 'macro' && (
                      <>
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={{ background: 'var(--surface-subtle)', color: 'var(--accent-ink)' }}
                          >
                            <Zap className="w-3.5 h-3.5" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-medium truncate">{entry.macro.label}</div>
                            <div className="text-xs font-mono-cmd truncate" style={{ color: 'var(--ink-muted)' }}>
                              {entry.macro.command}
                            </div>
                          </div>
                        </div>
                        <Copy className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--ink-subtle)' }} />
                      </>
                    )}

                    {entry.kind === 'theme' && (
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-6 h-6 rounded-full shrink-0 border"
                          style={{
                            background: HOUSE_THEMES[entry.house].swatchGradient,
                            borderColor: 'var(--hairline-strong)',
                          }}
                        />
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-medium truncate">
                            {HOUSE_THEMES[entry.house].name} Theme
                          </div>
                          <div className="text-xs truncate italic" style={{ color: 'var(--ink-muted)' }}>
                            {HOUSE_THEMES[entry.house].motto}
                          </div>
                        </div>
                      </div>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
