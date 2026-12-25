import { StudentProfile } from './StudentProfile';
import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CalendarCheck,
  CalendarClock,
  CalendarPlus,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Copy,
  Dices,
  Plus,
  Shuffle,
  Sparkles,
  Trash2,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { CLASSROOM_TWISTS, type ClassroomTwist } from '../data/twists';
import type {
  ChatFormatStyle,
  FlattenedLesson,
  RosterStudent,
  ClassLogEntry,
  SubjectCurriculum,
  SubjectId,
} from '../types/curriculum';
import { formatChatPreview, formatEmoteForChat } from '../utils/chatFormat';
import { soundEngine } from '../utils/soundEngine';

export type CompanionTab = 'roll' | 'twist' | 'roster' | 'schedule';

interface ClassroomCompanionRailProps {
  activeTab: CompanionTab | null;
  curriculum: SubjectCurriculum[];
  activeLesson: FlattenedLesson | null;
  activeSubjectId: SubjectId;
  professorName: string;
  showChatPreview: boolean;
  chatFormat: ChatFormatStyle;
  customChatPrefix: string;
  sfxEnabled: boolean;
  rosterStudents: RosterStudent[];
  activeStudentId: string | null;
  scheduledLessons: FlattenedLesson[];
  activeTopicId: string;
  isCurrentScheduled: boolean;
  onChangeTab: (tab: CompanionTab) => void;
  onClose: () => void;
  logbook: ClassLogEntry[];
  onEditStudent: (student: RosterStudent) => void;
  onAddStudents: (rawNames: string) => void;
  onCallStudent: (student: RosterStudent) => void;
  onFairPickStudent: () => void;
  onRemoveStudent: (id: string) => void;
  onClearRoster: () => void;
  onClearActiveStudent: () => void;
  onToggleCurrentScheduled: () => void;
  onSelectLesson: (lesson: FlattenedLesson) => void;
  onMoveSchedule: (index: number, delta: -1 | 1) => void;
  onReorderSchedule: (fromIndex: number, toIndex: number) => void;
  onAddLessonById: (lessonId: string) => void;
  onRemoveScheduleItem: (lessonId: string) => void;
  onClearSchedule: () => void;
  onNextScheduled: () => void;
  onCopyText: (text: string, toastLabel: string) => void;
}

type PresetId = 'beginner' | 'standard' | 'strict';
type OutcomeTier = 'mishap' | 'partial' | 'success' | 'mastery';

interface Thresholds {
  mishapMax: number;
  partialMax: number;
  successMax: number;
}

interface RollEntry {
  roll: number;
  tier: OutcomeTier;
  student: string;
  task: string;
  emoteRaw: string;
  shortLine: string;
  timestamp: string;
}

const PRESET_THRESHOLDS: Record<PresetId, { label: string; thresholds: Thresholds }> = {
  beginner: {
    label: 'Y1–2 Easy',
    thresholds: { mishapMax: 10, partialMax: 35, successMax: 80 },
  },
  standard: {
    label: 'Y3–4 Std',
    thresholds: { mishapMax: 15, partialMax: 45, successMax: 85 },
  },
  strict: {
    label: 'Y5–7 Strict',
    thresholds: { mishapMax: 20, partialMax: 55, successMax: 90 },
  },
};

const TIER_META: Record<
  OutcomeTier,
  { label: string; badgeBg: string; badgeText: string; barColor: string }
> = {
  mishap: {
    label: 'Magical Mishap',
    badgeBg: 'var(--danger-bg)',
    badgeText: 'var(--danger-ink)',
    barColor: '#e11d48',
  },
  partial: {
    label: 'Partial Attempt',
    badgeBg: 'var(--warning-bg)',
    badgeText: 'var(--warning-ink)',
    barColor: '#f59e0b',
  },
  success: {
    label: 'Clean Success',
    badgeBg: 'var(--success-bg)',
    badgeText: 'var(--success-ink)',
    barColor: '#10b981',
  },
  mastery: {
    label: 'Exceptional Mastery',
    badgeBg: 'var(--accent-soft)',
    badgeText: 'var(--accent-ink)',
    barColor: '#d9b35c',
  },
};

function fairRoll100(): number {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    const limit = Math.floor(0xffffffff / 100) * 100;
    let x = 0;
    do {
      crypto.getRandomValues(buf);
      x = buf[0];
    } while (x >= limit);
    return (x % 100) + 1;
  }
  return Math.floor(Math.random() * 100) + 1;
}

function classifyRoll(roll: number, t: Thresholds): OutcomeTier {
  if (roll <= t.mishapMax) return 'mishap';
  if (roll <= t.partialMax) return 'partial';
  if (roll <= t.successMax) return 'success';
  return 'mastery';
}

function buildOutcomeNarrative(
  tier: OutcomeTier,
  subjectId: SubjectId | undefined,
  studentLabel: string,
  taskLabel: string
): string {
  const actor = studentLabel || 'the student';
  const task = taskLabel ? ` on ${taskLabel}` : '';

  const subjectFlavor: Partial<Record<SubjectId, Record<OutcomeTier, string[]>>> = {
    potions: {
      mishap: [
        `watches thin acrid steam hiss out of ${actor}'s pewter cauldron before quickly waving a clearing charm`,
        `steps in swiftly as ${actor}'s brew sputters and spills over the stone bench`,
      ],
      partial: [
        `peers into ${actor}'s cauldron as the draught holds an uneven swirl of sparks${task}`,
        `notes the faint shimmer in ${actor}'s mixture, close but still needing steadier stirring${task}`,
      ],
      success: [
        `nods in approval as ${actor}'s potion settles into a clear, even pearlescent sheen${task}`,
        `marks down a clean brew as aromatic silver steam rises neatly from ${actor}'s cauldron${task}`,
      ],
      mastery: [
        `pauses with quiet admiration as ${actor}'s draught reaches a textbook pearlescent gloss without a single bubble out of place${task}`,
      ],
    },
    herbology: {
      mishap: [
        `catches a thrashing vine just in time as ${actor}'s repotting slips off balance${task}`,
      ],
      partial: [
        `steadies the loam beside ${actor} as the specimen rustles uneasily before settling${task}`,
      ],
      success: [
        `smiles warmly as ${actor} secures the root system neatly in fresh dragon-dung compost${task}`,
      ],
      mastery: [
        `commends ${actor} as the enchanted plant settles contentedly under calm, assured handling${task}`,
      ],
    },
  };

  const genericFlavor: Record<OutcomeTier, string[]> = {
    mishap: [
      `steps in smoothly with a shielding flick as ${actor}'s cast fizzles into harmless silver smoke${task}`,
      `steadies the desk as a bright, erratic spark pops harmlessly overhead from ${actor}'s wand${task}`,
    ],
    partial: [
      `tilts head thoughtfully as ${actor}'s spell flickers into brief form before fading early${task}`,
      `guides ${actor}'s wrist half an inch higher after a hesitant, flickering first attempt${task}`,
    ],
    success: [
      `gives an approving nod as ${actor} executes a crisp, steady cast cleanly on target${task}`,
      `observes calm wand control and clear results across the desk from ${actor}${task}`,
    ],
    mastery: [
      `watches with marked approval as golden sparks trace an effortless, textbook mastery from ${actor}${task}`,
      `announces an exemplary demonstration after ${actor}'s seamless, luminous execution${task}`,
    ],
  };

  const pool = subjectFlavor[subjectId ?? 'charms']?.[tier] ?? genericFlavor[tier];
  return pool[Math.floor(Math.random() * pool.length)] ?? genericFlavor[tier][0];
}

function drawRandomTwist(subjectId: SubjectId, excludeId?: string): ClassroomTwist {
  const pool = CLASSROOM_TWISTS.filter((t) => t.subjectId === subjectId);
  const candidates = pool.filter((t) => t.id !== excludeId);
  const pickFrom = candidates.length > 0 ? candidates : pool;
  return pickFrom[Math.floor(Math.random() * pickFrom.length)] ?? CLASSROOM_TWISTS[0];
}

export function ClassroomCompanionRail({
  activeTab,
  curriculum,
  activeLesson,
  activeSubjectId,
  professorName,
  showChatPreview,
  chatFormat,
  customChatPrefix,
  sfxEnabled,
  rosterStudents,
  activeStudentId,
  scheduledLessons,
  activeTopicId,
  isCurrentScheduled,
  onChangeTab,
  onClose,
  logbook,
  onEditStudent,
  onAddStudents,
  onCallStudent,
  onFairPickStudent,
  onRemoveStudent,
  onClearRoster,
  onClearActiveStudent,
  onToggleCurrentScheduled,
  onSelectLesson,
  onMoveSchedule,
  onReorderSchedule,
  onAddLessonById,
  onRemoveScheduleItem,
  onClearSchedule,
  onNextScheduled,
  onCopyText,
}: ClassroomCompanionRailProps) {
  // Roll 1-100 state
  const [preset, setPreset] = useState<PresetId>('standard');
  const [thresholds, setThresholds] = useState<Thresholds>(PRESET_THRESHOLDS.standard.thresholds);
  const [showCustomRanges, setShowCustomRanges] = useState(false);
  const [studentInput, setStudentInput] = useState('');
  const [taskInput, setTaskInput] = useState('');
  const [latestRoll, setLatestRoll] = useState<RollEntry | null>(null);
  const [rollHistory, setRollHistory] = useState<RollEntry[]>([]);

  // Twist Deck state
  const [twistSubject, setTwistSubject] = useState<SubjectId>(activeSubjectId);
  const [twist, setTwist] = useState<ClassroomTwist>(() => drawRandomTwist(activeSubjectId));

  // Roster input
  const [rosterDraft, setRosterDraft] = useState('');

  // Schedule drag state
  const [dragChipIndex, setDragChipIndex] = useState<number | null>(null);
  const [dragOverQueue, setDragOverQueue] = useState(false);

  const activeStudent = rosterStudents.find((s) => s.id === activeStudentId) ?? null;

  useEffect(() => {
    const defaultPreset: PresetId =
      activeLesson?.yearKey === 'y12'
        ? 'beginner'
        : activeLesson?.yearKey === 'y57'
          ? 'strict'
          : 'standard';
    setPreset(defaultPreset);
    setThresholds(PRESET_THRESHOLDS[defaultPreset].thresholds);
  }, [activeLesson?.id, activeLesson?.yearKey]);

  useEffect(() => {
    if (activeStudent) {
      setStudentInput(activeStudent.name);
    }
  }, [activeStudent]);

  useEffect(() => {
    setTwistSubject(activeSubjectId);
    setTwist(drawRandomTwist(activeSubjectId));
  }, [activeSubjectId]);

  if (!activeTab) return null;

  const selectPreset = (id: PresetId) => {
    setPreset(id);
    setThresholds({ ...PRESET_THRESHOLDS[id].thresholds });
  };

  const updateBound = (field: keyof Thresholds, rawVal: number) => {
    const val = Math.max(1, Math.min(99, Math.round(rawVal) || 1));
    setThresholds((prev) => {
      const next = { ...prev, [field]: val };
      next.mishapMax = Math.max(1, Math.min(next.mishapMax, 97));
      next.partialMax = Math.max(next.mishapMax + 1, Math.min(next.partialMax, 98));
      next.successMax = Math.max(next.partialMax + 1, Math.min(next.successMax, 99));
      return next;
    });
  };

  const handleRoll = () => {
    const roll = fairRoll100();
    const tier = classifyRoll(roll, thresholds);
    const tierLabel = TIER_META[tier].label;
    const student = studentInput.trim();
    const task = taskInput.trim();
    const body = buildOutcomeNarrative(tier, activeLesson?.subjectId, student, task);

    const entry: RollEntry = {
      roll,
      tier,
      student: student || 'Class',
      task: task || activeLesson?.title || 'Practical Cast',
      emoteRaw: `/me ${body} [Roll ${roll}/100 · ${tierLabel}]`,
      shortLine: `[Roll ${roll}/100 · ${tierLabel}] ${student || 'Student'} — ${task || activeLesson?.title || 'Spell Check'}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    soundEngine.playSfx('waxSeal', sfxEnabled);
    setLatestRoll(entry);
    setRollHistory((prev) => [entry, ...prev].slice(0, 6));
  };

  const handleAddRosterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!rosterDraft.trim()) return;
    onAddStudents(rosterDraft);
    setRosterDraft('');
  };

  const mishapWidth = thresholds.mishapMax;
  const partialWidth = thresholds.partialMax - thresholds.mishapMax;
  const successWidth = thresholds.successMax - thresholds.partialMax;
  const masteryWidth = 100 - thresholds.successMax;

  return (
    <>
      {activeTab && (
        <div
          onClick={onClose}
          className="no-print fixed inset-0 bg-black/45 backdrop-blur-xs z-40 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Live Classroom Companion Panel"
        className="no-print fixed lg:sticky inset-y-0 lg:top-[52px] right-0 z-50 lg:z-20 w-[min(356px,92vw)] shrink-0 lg:h-[calc(100vh-52px)] border-l flex flex-col"
        style={{ background: 'var(--sidebar-bg)', borderColor: 'var(--hairline-strong)' }}
      >
        {/* Top 4-Tab Bar + Close */}
        <div
          className="px-3 py-2.5 border-b flex items-center gap-2 shrink-0"
          style={{ borderColor: 'var(--hairline-strong)', background: 'var(--surface-elevated)' }}
        >
          <div className="apple-segmented flex-1 min-w-0">
            <button
              type="button"
              data-active={activeTab === 'roll'}
              onClick={() => onChangeTab('roll')}
              className="apple-segmented-item flex-1 py-1.5 px-1 text-[11.5px] inline-flex items-center justify-center gap-1"
            >
              <Dices className="w-3 h-3 shrink-0" />
              <span>Roll</span>
            </button>
            <button
              type="button"
              data-active={activeTab === 'twist'}
              onClick={() => onChangeTab('twist')}
              className="apple-segmented-item flex-1 py-1.5 px-1 text-[11.5px] inline-flex items-center justify-center gap-1"
            >
              <Sparkles className="w-3 h-3 shrink-0" />
              <span>Twist</span>
            </button>
            <button
              type="button"
              data-active={activeTab === 'roster'}
              onClick={() => onChangeTab('roster')}
              className="apple-segmented-item flex-1 py-1.5 px-1 text-[11.5px] inline-flex items-center justify-center gap-1"
            >
              <Users className="w-3 h-3 shrink-0" />
              <span>Roster</span>
              {rosterStudents.length > 0 && (
                <span className="tabular-nums opacity-80">({rosterStudents.length})</span>
              )}
            </button>
            <button
              type="button"
              data-active={activeTab === 'schedule'}
              onClick={() => onChangeTab('schedule')}
              className="apple-segmented-item flex-1 py-1.5 px-1 text-[11.5px] inline-flex items-center justify-center gap-1"
            >
              <CalendarClock className="w-3 h-3 shrink-0" />
              <span>Queue</span>
              {scheduledLessons.length > 0 && (
                <span className="tabular-nums opacity-80">({scheduledLessons.length})</span>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="apple-icon-btn w-7 h-7 border shrink-0"
            style={{ borderColor: 'var(--hairline)' }}
            aria-label="Close Classroom Companion"
            title="Close Panel (Esc)"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Scrollable Panel Body */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-4 text-sm" style={{ color: 'var(--ink)' }}>
          {/* TAB 1: ROLL 1-100 */}
          {activeTab === 'roll' && (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-ink)' }}>
                    Spell &amp; Outcome Roll (1–100)
                  </h3>
                  <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    Read your lesson while rolling outcomes side-by-side
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCustomRanges((s) => !s)}
                  className="inline-flex items-center gap-1 text-[11px] font-medium shrink-0"
                  style={{ color: 'var(--accent-ink)' }}
                >
                  <span>Ranges</span>
                  {showCustomRanges ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </button>
              </div>

              <div className="apple-segmented w-full">
                {(Object.keys(PRESET_THRESHOLDS) as PresetId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    data-active={preset === id}
                    onClick={() => selectPreset(id)}
                    className="apple-segmented-item flex-1 py-1.5 px-1.5 text-[11.5px]"
                  >
                    {PRESET_THRESHOLDS[id].label}
                  </button>
                ))}
              </div>

              {/* Visual Scale */}
              <div className="space-y-1.5">
                <div className="relative h-2.5 w-full rounded-full overflow-hidden flex">
                  <div style={{ width: `${mishapWidth}%`, background: TIER_META.mishap.barColor }} />
                  <div style={{ width: `${partialWidth}%`, background: TIER_META.partial.barColor }} />
                  <div style={{ width: `${successWidth}%`, background: TIER_META.success.barColor }} />
                  <div style={{ width: `${masteryWidth}%`, background: TIER_META.mastery.barColor }} />
                </div>
                {latestRoll && (
                  <div className="relative h-1.5 -mt-1.5 pointer-events-none">
                    <span
                      className="absolute top-0 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
                      style={{ left: `${latestRoll.roll}%`, background: 'var(--ink)' }}
                    />
                  </div>
                )}
                <div className="grid grid-cols-4 gap-1 text-[10px] tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
                  <span>1–{thresholds.mishapMax}</span>
                  <span>{thresholds.mishapMax + 1}–{thresholds.partialMax}</span>
                  <span>{thresholds.partialMax + 1}–{thresholds.successMax}</span>
                  <span className="text-right">{thresholds.successMax + 1}–100</span>
                </div>
              </div>

              {showCustomRanges && (
                <div
                  className="grid grid-cols-3 gap-2 p-2.5 rounded-xl border"
                  style={{ background: 'var(--surface-elevated)', borderColor: 'var(--hairline-strong)' }}
                >
                  <label className="space-y-1">
                    <span className="block text-[10px]" style={{ color: 'var(--ink-muted)' }}>Mishap ≤</span>
                    <input
                      type="number"
                      min={1}
                      max={97}
                      value={thresholds.mishapMax}
                      onChange={(e) => updateBound('mishapMax', Number(e.target.value))}
                      className="w-full rounded-lg px-2 py-1 text-xs border tabular-nums focus:outline-none"
                      style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline-strong)', color: 'var(--ink)' }}
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="block text-[10px]" style={{ color: 'var(--ink-muted)' }}>Partial ≤</span>
                    <input
                      type="number"
                      min={2}
                      max={98}
                      value={thresholds.partialMax}
                      onChange={(e) => updateBound('partialMax', Number(e.target.value))}
                      className="w-full rounded-lg px-2 py-1 text-xs border tabular-nums focus:outline-none"
                      style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline-strong)', color: 'var(--ink)' }}
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="block text-[10px]" style={{ color: 'var(--ink-muted)' }}>Success ≤</span>
                    <input
                      type="number"
                      min={3}
                      max={99}
                      value={thresholds.successMax}
                      onChange={(e) => updateBound('successMax', Number(e.target.value))}
                      className="w-full rounded-lg px-2 py-1 text-xs border tabular-nums focus:outline-none"
                      style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline-strong)', color: 'var(--ink)' }}
                    />
                  </label>
                </div>
              )}

              <div className="space-y-2">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Student (optional)
                    </span>
                    {rosterStudents.length > 0 && (
                      <button
                        type="button"
                        onClick={onFairPickStudent}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold"
                        style={{ color: 'var(--accent-ink)' }}
                      >
                        <Shuffle className="w-2.5 h-2.5" />
                        <span>Pick from Roster</span>
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={studentInput}
                    onChange={(e) => setStudentInput(e.target.value)}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full rounded-xl px-3 py-1.5 text-xs border focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline-strong)', color: 'var(--ink)' }}
                  />
                </div>

                <div className="space-y-1">
                  <span className="block text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                    Spell or Task (optional)
                  </span>
                  <input
                    type="text"
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                    placeholder={activeLesson?.title ?? 'e.g. Wingardium Leviosa'}
                    className="w-full rounded-xl px-3 py-1.5 text-xs border focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline-strong)', color: 'var(--ink)' }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleRoll}
                className="w-full py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 folio-cta"
              >
                <Dices className="w-4 h-4" />
                <span>Roll 1–100</span>
              </button>

              {latestRoll && (
                <div
                  className="rounded-2xl p-3.5 border space-y-2.5"
                  style={{ background: 'var(--surface-elevated)', borderColor: 'var(--accent-border)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-cinzel text-2xl font-bold tabular-nums" style={{ color: 'var(--ink)' }}>
                        {latestRoll.roll}
                      </span>
                      <span className="text-xs tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
                        / 100
                      </span>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                      style={{
                        background: TIER_META[latestRoll.tier].badgeBg,
                        color: TIER_META[latestRoll.tier].badgeText,
                      }}
                    >
                      {TIER_META[latestRoll.tier].label}
                    </span>
                  </div>

                  <p
                    className="font-mono-cmd text-[11.5px] leading-relaxed break-words rounded-xl p-2.5 border"
                    style={{ background: 'var(--me-bg)', borderColor: 'var(--hairline)', color: 'var(--me-ink)' }}
                  >
                    {formatEmoteForChat(latestRoll.emoteRaw, chatFormat, customChatPrefix)}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onCopyText(
                          formatEmoteForChat(latestRoll.emoteRaw, chatFormat, customChatPrefix),
                          'Copied roll RP emote!'
                        )
                      }
                      className="flex-1 py-1.5 px-2.5 rounded-lg text-xs inline-flex items-center justify-center gap-1.5 folio-cta"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Emote</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onCopyText(latestRoll.shortLine, 'Copied roll result!')}
                      className="py-1.5 px-2.5 rounded-lg text-xs font-medium border folio-hover"
                      style={{
                        background: 'var(--me-bg)',
                        borderColor: 'var(--hairline-strong)',
                        color: 'var(--ink)',
                      }}
                    >
                      Short Text
                    </button>
                  </div>
                </div>
              )}

              {rollHistory.length > 1 && (
                <div className="space-y-1.5">
                  <div className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-subtle)' }}>
                    Recent Rolls
                  </div>
                  <div className="space-y-1">
                    {rollHistory.slice(1).map((h, i) => (
                      <div
                        key={`${h.timestamp}-${i}`}
                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border text-xs"
                        style={{ background: 'var(--me-bg)', borderColor: 'var(--hairline)' }}
                      >
                        <span className="truncate" style={{ color: 'var(--ink-muted)' }}>
                          <strong className="tabular-nums mr-1.5" style={{ color: 'var(--ink)' }}>
                            {h.roll}
                          </strong>
                          {h.student} · {TIER_META[h.tier].label}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onCopyText(
                              formatEmoteForChat(h.emoteRaw, chatFormat, customChatPrefix),
                              'Copied roll RP emote!'
                            )
                          }
                          className="text-[11px] font-semibold shrink-0"
                          style={{ color: 'var(--accent-ink)' }}
                        >
                          Copy
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: RP TWIST DECK */}
          {activeTab === 'twist' && (
            <div className="space-y-3.5">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-ink)' }}>
                  Classroom RP Twist Deck
                </h3>
                <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  Liven up a quiet class with a subject-tailored magical complication
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={twistSubject}
                  onChange={(e) => {
                    const nextSubj = e.target.value as SubjectId;
                    setTwistSubject(nextSubj);
                    setTwist(drawRandomTwist(nextSubj));
                  }}
                  className="flex-1 min-w-0 rounded-xl px-2.5 py-1.5 text-xs font-medium border focus:outline-none"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  {curriculum.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setTwist((prev) => drawRandomTwist(twistSubject, prev.id))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border shrink-0 folio-hover"
                  style={{
                    background: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <Dices className="w-3.5 h-3.5" />
                  <span>Draw</span>
                </button>
              </div>

              <div
                className="rounded-2xl p-4 border space-y-3"
                style={{ background: 'var(--surface-elevated)', borderColor: 'var(--hairline-strong)' }}
              >
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-ink)' }}>
                    Spontaneous Event
                  </span>
                  <h4 className="font-cinzel text-base font-bold mt-0.5" style={{ color: 'var(--ink)' }}>
                    {twist.title}
                  </h4>
                  <p className="font-prose text-[15px] mt-1.5 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {twist.prompt}
                  </p>
                </div>

                <div
                  className="rounded-xl p-3 border space-y-2"
                  style={{ background: 'var(--me-bg)', borderColor: 'var(--me-border)' }}
                >
                  <p className="font-mono-cmd text-xs leading-relaxed" style={{ color: 'var(--me-ink)' }}>
                    {formatEmoteForChat(twist.meCommand, chatFormat, customChatPrefix)}
                  </p>
                  {showChatPreview && (
                    <p className="text-[11px] italic" style={{ color: 'var(--ink-muted)' }}>
                      {formatChatPreview(twist.meCommand, professorName, chatFormat, customChatPrefix)}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onCopyText(
                        formatEmoteForChat(twist.meCommand, chatFormat, customChatPrefix),
                        'Copied Classroom Twist emote!'
                      )
                    }
                    className="w-full py-1.5 px-3 rounded-lg text-xs inline-flex items-center justify-center gap-1.5 folio-cta"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Twist Emote</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CLASS ROSTER */}
          {activeTab === 'roster' && (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-ink)' }}>
                    Active Class Roster
                  </h3>
                  <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    Pick a student fairly or auto-fill {'{student}'} emotes
                  </p>
                </div>
                {rosterStudents.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearRoster}
                    className="p-1.5 rounded-lg folio-hover"
                    style={{ color: 'var(--danger-ink)' }}
                    title="Clear roster"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <form onSubmit={handleAddRosterSubmit} className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={rosterDraft}
                  onChange={(e) => setRosterDraft(e.target.value)}
                  placeholder="Add names (e.g. Aria, Cedric, Luna)"
                  className="flex-1 min-w-0 rounded-xl px-2.5 py-1.5 text-xs border focus:outline-none"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }}
                />
                <button
                  type="submit"
                  className="h-8 px-2.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1 folio-hover"
                  style={{
                    background: 'var(--surface-elevated)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </form>

              {rosterStudents.length > 0 && (
                <button
                  type="button"
                  onClick={onFairPickStudent}
                  className="w-full py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 folio-cta"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Fair Pick Next Student</span>
                </button>
              )}

              {activeStudent && (
                <div
                  className="rounded-xl px-3 py-2 border flex items-center justify-between gap-2 text-xs"
                  style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}
                >
                  <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent-ink)' }}>
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Called: {activeStudent.name}</span>
                  </span>
                  <button
                    type="button"
                    onClick={onClearActiveStudent}
                    className="p-0.5 rounded folio-hover"
                    style={{ color: 'var(--accent-ink)' }}
                    aria-label="Clear active student"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                {rosterStudents.filter((s) => s.attendance === 'present').length} present · {rosterStudents.filter((s) => s.attendance === 'absent').length} absent · {rosterStudents.filter((s) => !s.attendance).length} unmarked
              </p>
              <p className="text-xs">Stamp Taught to log marked students and reset attendance. Unmarked students remain eligible for Fair Pick.</p>
              {rosterStudents.length === 0 ? (
                <div
                  className="rounded-2xl p-6 border text-center text-xs leading-relaxed"
                  style={{ background: 'var(--surface-elevated)', borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
                >
                  Type student names separated by commas above as they enter your classroom.
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {rosterStudents.map((st) => {
                    const active = st.id === activeStudentId;
                    return (
                      <div
                        key={st.id}
                        className="w-full rounded-xl border text-xs p-2"
                        style={{
                          background: active ? 'var(--accent-soft)' : 'var(--me-bg)',
                          borderColor: active ? 'var(--accent-border)' : 'var(--hairline-strong)',
                          color: active ? 'var(--accent-ink)' : 'var(--ink)',
                        }}
                      >
                        <button
                          type="button"
                          disabled={st.attendance === 'absent'}
                          onClick={() => onCallStudent(st)}
                          title={`Click to call on ${st.name}`}
                          className="pl-3 pr-1.5 py-1.5 inline-flex items-center gap-1.5 font-medium"
                        >
                          <span>{st.name}</span>
                          <span
                            className="text-[10px] tabular-nums px-1.5 rounded-full"
                            style={{ background: 'var(--segmented-bg)', color: 'var(--ink-muted)' }}
                          >
                            {st.calledCount}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveStudent(st.id)}
                          aria-label={`Remove ${st.name}`}
                          className="pr-2 pl-0.5 py-1.5 opacity-65 hover:opacity-100"
                          style={{ color: 'var(--danger-ink)' }}
                        >
                          <X className="w-3 h-3" />
                        </button>
                        <StudentProfile student={st} logbook={logbook} onEdit={onEditStudent} />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: TONIGHT'S QUEUE (SCHEDULE) */}
          {activeTab === 'schedule' && (
            <div
              className="space-y-3.5 rounded-2xl p-1 transition-colors"
              onDragOver={(e) => {
                if (e.dataTransfer.types.includes('application/x-hogwarts-lesson-id')) {
                  e.preventDefault();
                  setDragOverQueue(true);
                }
              }}
              onDragLeave={() => setDragOverQueue(false)}
              onDrop={(e) => {
                setDragOverQueue(false);
                const lessonId = e.dataTransfer.getData('application/x-hogwarts-lesson-id');
                if (lessonId) {
                  e.preventDefault();
                  onAddLessonById(lessonId);
                }
              }}
              style={
                dragOverQueue
                  ? { outline: '2px dashed var(--accent)', background: 'var(--accent-soft)' }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-ink)' }}>
                    Tonight&apos;s Lesson Queue
                  </h3>
                  <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {scheduledLessons.length} queued · step smoothly between classes
                  </p>
                </div>
                {scheduledLessons.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearSchedule}
                    className="text-xs font-medium px-2 py-1 rounded-lg folio-hover"
                    style={{ color: 'var(--danger-ink)' }}
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                {activeLesson && (
                  <button
                    type="button"
                    onClick={onToggleCurrentScheduled}
                    className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold border inline-flex items-center justify-center gap-1.5 folio-hover"
                    style={
                      isCurrentScheduled
                        ? {
                            background: 'var(--success-bg)',
                            borderColor: 'var(--success-border)',
                            color: 'var(--success-ink)',
                          }
                        : {
                            background: 'var(--surface-elevated)',
                            borderColor: 'var(--hairline-strong)',
                            color: 'var(--ink)',
                          }
                    }
                  >
                    {isCurrentScheduled ? (
                      <>
                        <CalendarCheck className="w-3.5 h-3.5" />
                        <span>Current In Queue</span>
                      </>
                    ) : (
                      <>
                        <CalendarPlus className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
                        <span>Queue Current Lesson</span>
                      </>
                    )}
                  </button>
                )}

                {scheduledLessons.length > 0 && (
                  <button
                    type="button"
                    onClick={onNextScheduled}
                    className="py-2 px-3 rounded-xl text-xs inline-flex items-center gap-1 shrink-0 folio-cta"
                  >
                    <span>Next Class</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {scheduledLessons.length === 0 ? (
                <div
                  className="rounded-2xl p-5 border border-dashed text-center text-xs leading-relaxed"
                  style={{ background: 'var(--surface-elevated)', borderColor: 'var(--hairline-strong)', color: 'var(--ink-muted)' }}
                >
                  Click <strong>Queue Current Lesson</strong> above, or drag any lesson from the left sidebar straight into this queue.
                </div>
              ) : (
                <div className="space-y-1.5">
                  {scheduledLessons.map((lesson, idx) => {
                    const active = lesson.id === activeTopicId;
                    return (
                      <div
                        key={lesson.id}
                        draggable
                        onDragStart={(e) => {
                          setDragChipIndex(idx);
                          e.dataTransfer.setData('application/x-hogwarts-schedule-idx', String(idx));
                          e.dataTransfer.effectAllowed = 'move';
                        }}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          const rawIdx = e.dataTransfer.getData('application/x-hogwarts-schedule-idx');
                          if (rawIdx !== '') {
                            e.stopPropagation();
                            e.preventDefault();
                            const fromIdx = parseInt(rawIdx, 10);
                            if (!Number.isNaN(fromIdx) && fromIdx !== idx) {
                              onReorderSchedule(fromIdx, idx);
                            }
                            setDragChipIndex(null);
                          }
                        }}
                        onDragEnd={() => setDragChipIndex(null)}
                        className="rounded-xl p-2.5 border flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing"
                        style={{
                          background: active ? 'var(--accent-soft)' : 'var(--me-bg)',
                          borderColor: active ? 'var(--accent-border)' : 'var(--hairline-strong)',
                          opacity: dragChipIndex === idx ? 0.55 : 1,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectLesson(lesson)}
                          className="min-w-0 flex-1 text-left flex items-start gap-2"
                        >
                          <span
                            className="text-[11px] font-semibold px-1.5 py-0.5 rounded tabular-nums shrink-0"
                            style={{ background: 'var(--segmented-bg)', color: 'var(--accent-ink)' }}
                          >
                            #{idx + 1}
                          </span>
                          <div className="min-w-0">
                            <span className="block text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>
                              {lesson.title}
                            </span>
                            <span className="block text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                              {lesson.subjectName} · {lesson.yearLabel}
                            </span>
                          </div>
                        </button>

                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => onMoveSchedule(idx, -1)}
                            className="p-1 rounded disabled:opacity-25 folio-hover"
                            style={{ color: 'var(--ink-muted)' }}
                            title="Move up"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === scheduledLessons.length - 1}
                            onClick={() => onMoveSchedule(idx, 1)}
                            className="p-1 rounded disabled:opacity-25 folio-hover"
                            style={{ color: 'var(--ink-muted)' }}
                            title="Move down"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveScheduleItem(lesson.id)}
                            className="p-1 rounded opacity-75 hover:opacity-100"
                            style={{ color: 'var(--danger-ink)' }}
                            title="Remove from queue"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
