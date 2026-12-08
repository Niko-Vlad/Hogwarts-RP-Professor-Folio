import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Copy, Dices, Shuffle, X } from 'lucide-react';
import type {
  ChatFormatStyle,
  FlattenedLesson,
  RosterStudent,
  SubjectId,
} from '../types/curriculum';
import { formatEmoteForChat } from '../utils/chatFormat';
import { soundEngine } from '../utils/soundEngine';

interface CastRollModalProps {
  isOpen: boolean;
  lesson: FlattenedLesson | null;
  professorName: string;
  chatFormat: ChatFormatStyle;
  customChatPrefix: string;
  rosterStudents: RosterStudent[];
  activeStudentName: string | null;
  sfxEnabled: boolean;
  onFairPickStudent: () => void;
  onCopyText: (text: string, toastLabel: string) => void;
  onClose: () => void;
}

type PresetId = 'beginner' | 'standard' | 'strict';
type OutcomeTier = 'mishap' | 'partial' | 'success' | 'mastery';

interface Thresholds {
  mishapMax: number;
  partialMax: number;
  successMax: number;
}

const PRESET_THRESHOLDS: Record<PresetId, { label: string; thresholds: Thresholds }> = {
  beginner: {
    label: 'Beginner (Y1–2)',
    thresholds: { mishapMax: 10, partialMax: 35, successMax: 80 },
  },
  standard: {
    label: 'Standard (Y3–4)',
    thresholds: { mishapMax: 15, partialMax: 45, successMax: 85 },
  },
  strict: {
    label: 'Strict (Y5–7)',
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
): { emoteBody: string; summary: string } {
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
  const line = pool[Math.floor(Math.random() * pool.length)] ?? genericFlavor[tier][0];
  return {
    emoteBody: line,
    summary: `${actor ? `${actor}: ` : ''}${line.replace(/^watches|^nods|^steps|^tilts|^gives|^observes|^watches|^announces/, '').trim() || line}`,
  };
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

export function CastRollModal({
  isOpen,
  lesson,
  chatFormat,
  customChatPrefix,
  rosterStudents,
  activeStudentName,
  sfxEnabled,
  onFairPickStudent,
  onCopyText,
  onClose,
}: CastRollModalProps) {
  const [preset, setPreset] = useState<PresetId>('standard');
  const [thresholds, setThresholds] = useState<Thresholds>(PRESET_THRESHOLDS.standard.thresholds);
  const [showCustomRanges, setShowCustomRanges] = useState(false);
  const [studentInput, setStudentInput] = useState('');
  const [taskInput, setTaskInput] = useState('');
  const [latest, setLatest] = useState<RollEntry | null>(null);
  const [history, setHistory] = useState<RollEntry[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    const defaultPreset: PresetId =
      lesson?.yearKey === 'y12' ? 'beginner' : lesson?.yearKey === 'y57' ? 'strict' : 'standard';
    setPreset(defaultPreset);
    setThresholds(PRESET_THRESHOLDS[defaultPreset].thresholds);
    if (activeStudentName) {
      setStudentInput(activeStudentName);
    }
  }, [isOpen, lesson?.id, lesson?.yearKey, activeStudentName]);

  if (!isOpen) return null;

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
    const narrative = buildOutcomeNarrative(tier, lesson?.subjectId, student, task);

    const entry: RollEntry = {
      roll,
      tier,
      student: student || 'Class',
      task: task || lesson?.title || 'Practical Cast',
      emoteRaw: `/me ${narrative.emoteBody} [Roll ${roll}/100 · ${tierLabel}]`,
      shortLine: `[Roll ${roll}/100 · ${tierLabel}] ${student || 'Student'} — ${task || lesson?.title || 'Spell Check'}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    soundEngine.playSfx('waxSeal', sfxEnabled);
    setLatest(entry);
    setHistory((prev) => [entry, ...prev].slice(0, 6));
  };

  const mishapWidth = thresholds.mishapMax;
  const partialWidth = thresholds.partialMax - thresholds.mishapMax;
  const successWidth = thresholds.successMax - thresholds.partialMax;
  const masteryWidth = 100 - thresholds.successMax;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Spell and Outcome Roll (1–100)"
    >
      <div
        className="apple-popover w-full max-w-lg max-h-[88vh] rounded-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between gap-3"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="flex items-center gap-2">
            <Dices className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
            <div>
              <h2 className="text-[15px] font-semibold" style={{ color: 'var(--ink)' }}>
                Spell &amp; Outcome Roll (1–100)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="apple-icon-btn w-8 h-8"
            aria-label="Close roller"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm" style={{ color: 'var(--ink)' }}>
          {/* Difficulty Preset Segmented Control */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                Class Difficulty
              </span>
              <button
                type="button"
                onClick={() => setShowCustomRanges((s) => !s)}
                className="inline-flex items-center gap-1 text-[11.5px] font-medium"
                style={{ color: 'var(--accent-ink)' }}
              >
                <span>Adjust Ranges</span>
                {showCustomRanges ? (
                  <ChevronUp className="w-3 h-3" />
                ) : (
                  <ChevronDown className="w-3 h-3" />
                )}
              </button>
            </div>

            <div className="apple-segmented w-full">
              {(Object.keys(PRESET_THRESHOLDS) as PresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  data-active={preset === id}
                  onClick={() => selectPreset(id)}
                  className="apple-segmented-item flex-1 py-1.5 px-2 text-xs"
                >
                  {PRESET_THRESHOLDS[id].label}
                </button>
              ))}
            </div>

            {/* Visual 1–100 Proportion Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="relative h-2.5 w-full rounded-full overflow-hidden flex">
                <div style={{ width: `${mishapWidth}%`, background: TIER_META.mishap.barColor }} />
                <div style={{ width: `${partialWidth}%`, background: TIER_META.partial.barColor }} />
                <div style={{ width: `${successWidth}%`, background: TIER_META.success.barColor }} />
                <div style={{ width: `${masteryWidth}%`, background: TIER_META.mastery.barColor }} />
              </div>
              {latest && (
                <div className="relative h-1.5 -mt-1.5 pointer-events-none">
                  <span
                    className="absolute top-0 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
                    style={{ left: `${latest.roll}%`, background: 'var(--ink)' }}
                  />
                </div>
              )}
              <div className="grid grid-cols-4 gap-1 text-[10.5px] tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
                <span>Mishap 1–{thresholds.mishapMax}</span>
                <span>Partial {thresholds.mishapMax + 1}–{thresholds.partialMax}</span>
                <span>Success {thresholds.partialMax + 1}–{thresholds.successMax}</span>
                <span className="text-right">Mastery {thresholds.successMax + 1}–100</span>
              </div>
            </div>

            {showCustomRanges && (
              <div
                className="grid grid-cols-3 gap-2 p-2.5 rounded-xl border"
                style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
              >
                <label className="space-y-1">
                  <span className="block text-[10.5px]" style={{ color: 'var(--ink-subtle)' }}>
                    Mishap up to
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={97}
                    value={thresholds.mishapMax}
                    onChange={(e) => updateBound('mishapMax', Number(e.target.value))}
                    className="w-full rounded-lg px-2 py-1 text-xs border focus:outline-none tabular-nums"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--hairline)',
                      color: 'var(--ink)',
                    }}
                  />
                </label>
                <label className="space-y-1">
                  <span className="block text-[10.5px]" style={{ color: 'var(--ink-subtle)' }}>
                    Partial up to
                  </span>
                  <input
                    type="number"
                    min={2}
                    max={98}
                    value={thresholds.partialMax}
                    onChange={(e) => updateBound('partialMax', Number(e.target.value))}
                    className="w-full rounded-lg px-2 py-1 text-xs border focus:outline-none tabular-nums"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--hairline)',
                      color: 'var(--ink)',
                    }}
                  />
                </label>
                <label className="space-y-1">
                  <span className="block text-[10.5px]" style={{ color: 'var(--ink-subtle)' }}>
                    Success up to
                  </span>
                  <input
                    type="number"
                    min={3}
                    max={99}
                    value={thresholds.successMax}
                    onChange={(e) => updateBound('successMax', Number(e.target.value))}
                    className="w-full rounded-lg px-2 py-1 text-xs border focus:outline-none tabular-nums"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--hairline)',
                      color: 'var(--ink)',
                    }}
                  />
                </label>
              </div>
            )}
          </div>

          {/* Student + Task Optional Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Student (optional)
                </span>
                {rosterStudents.length > 0 && (
                  <button
                    type="button"
                    onClick={onFairPickStudent}
                    className="inline-flex items-center gap-1 text-[10.5px] font-medium"
                    style={{ color: 'var(--accent-ink)' }}
                  >
                    <Shuffle className="w-2.5 h-2.5" />
                    <span>Pick</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                value={studentInput}
                onChange={(e) => setStudentInput(e.target.value)}
                placeholder="e.g. Eleanor Vance"
                className="w-full rounded-lg px-2.5 py-1.5 text-xs border focus:outline-none"
                style={{
                  background: 'var(--input-bg)',
                  borderColor: 'var(--hairline)',
                  color: 'var(--ink)',
                }}
              />
            </div>

            <div className="space-y-1">
              <span className="block text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                Spell or Activity (optional)
              </span>
              <input
                type="text"
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                placeholder={lesson?.title ?? 'e.g. Wingardium Leviosa'}
                className="w-full rounded-lg px-2.5 py-1.5 text-xs border focus:outline-none"
                style={{
                  background: 'var(--input-bg)',
                  borderColor: 'var(--hairline)',
                  color: 'var(--ink)',
                }}
              />
            </div>
          </div>

          {/* Primary Roll Trigger */}
          <button
            type="button"
            onClick={handleRoll}
            className="w-full py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 folio-cta"
          >
            <Dices className="w-4 h-4" />
            <span>Roll 1–100</span>
          </button>

          {/* Latest Result */}
          {latest && (
            <div
              className="rounded-xl p-4 border space-y-3"
              style={{ background: 'var(--surface-subtle)', borderColor: 'var(--accent-border)' }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-baseline gap-2">
                  <span
                    className="font-cinzel text-3xl font-bold tabular-nums"
                    style={{ color: 'var(--ink)' }}
                  >
                    {latest.roll}
                  </span>
                  <span className="text-xs tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
                    / 100
                  </span>
                </div>

                <span
                  className="px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: TIER_META[latest.tier].badgeBg,
                    color: TIER_META[latest.tier].badgeText,
                  }}
                >
                  {TIER_META[latest.tier].label}
                </span>
              </div>

              <p
                className="font-mono-cmd text-xs leading-relaxed break-words rounded-lg p-2.5 border"
                style={{
                  background: 'var(--me-bg)',
                  borderColor: 'var(--hairline)',
                  color: 'var(--me-ink)',
                }}
              >
                {formatEmoteForChat(latest.emoteRaw, chatFormat, customChatPrefix)}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onCopyText(
                      formatEmoteForChat(latest.emoteRaw, chatFormat, customChatPrefix),
                      'Copied roll RP emote!'
                    )
                  }
                  className="flex-1 py-1.5 px-3 rounded-lg text-xs inline-flex items-center justify-center gap-1.5 folio-cta"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy RP Emote</span>
                </button>
                <button
                  type="button"
                  onClick={() => onCopyText(latest.shortLine, 'Copied roll result!')}
                  className="py-1.5 px-3 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 folio-hover"
                  style={{
                    background: 'var(--me-bg)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Short Result</span>
                </button>
              </div>
            </div>
          )}

          {/* Recent Rolls */}
          {history.length > 1 && (
            <div className="space-y-1.5 pt-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-subtle)' }}>
                Recent Session Rolls
              </div>
              <div className="space-y-1">
                {history.slice(1).map((h, i) => (
                  <div
                    key={`${h.timestamp}-${i}`}
                    className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border text-xs"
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
                      className="text-[11px] font-medium shrink-0"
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
      </div>
    </div>
  );
}
