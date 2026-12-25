import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Presentation,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import { isInteractiveTarget } from '../utils/keyboard';
import type { ChatFormatStyle, FlattenedLesson, RosterStudent } from '../types/curriculum';
import { formatChatPreview, formatEmoteForChat } from '../utils/chatFormat';

interface TeleprompterModalProps {
  isOpen: boolean;
  lesson: FlattenedLesson;
  copiedCommands: Record<string, boolean>;
  professorName: string;
  showChatPreview: boolean;
  chatFormat: ChatFormatStyle;
  customChatPrefix: string;
  rosterStudents: RosterStudent[];
  activeStudent: RosterStudent | null;
  onCopyCommand: (command: string) => void;
  onCopySpokenText: (text: string, label: string) => void;
  onFairPickStudent: () => void;
  onClose: () => void;
}

interface CueSlide {
  key: string;
  phase: string;
  kind: 'me' | 'spoken' | 'qa' | 'pitfall';
  label: string;
  text: string;
  secondary?: string;
}

function buildCueSlides(lesson: FlattenedLesson): CueSlide[] {
  const cues: CueSlide[] = [];
  const practicePhase = `III · ${lesson.practice.activityTitle.trim() || 'Practical Activity'}`;

  lesson.opening.meCommands.forEach((m, i) =>
    cues.push({ key: `open-me-${i}`, phase: 'I · Opening & Hook', kind: 'me', label: m.label, text: m.command })
  );
  if (lesson.opening.hook.trim()) {
    cues.push({
      key: 'open-hook',
      phase: 'I · Opening & Hook',
      kind: 'spoken',
      label: 'Opening Hook',
      text: lesson.opening.hook,
    });
  }
  if (lesson.opening.context.trim()) {
    cues.push({
      key: 'open-context',
      phase: 'I · Opening & Hook',
      kind: 'spoken',
      label: 'Class Framing',
      text: lesson.opening.context,
    });
  }
  if (lesson.opening.warmupPrompt.question.trim() || lesson.opening.warmupPrompt.answer.trim()) {
    cues.push({
      key: 'open-warmup',
      phase: 'I · Opening & Hook',
      kind: 'qa',
      label: 'Warm-Up Q&A',
      text: lesson.opening.warmupPrompt.question.trim() || lesson.opening.warmupPrompt.answer,
      secondary:
        lesson.opening.warmupPrompt.question.trim() && lesson.opening.warmupPrompt.answer.trim()
          ? `Expected Answer: ${lesson.opening.warmupPrompt.answer}`
          : undefined,
    });
  }

  lesson.core.meCommands.forEach((m, i) =>
    cues.push({ key: `core-me-${i}`, phase: 'II · Core Lore & Mechanics', kind: 'me', label: m.label, text: m.command })
  );
  lesson.core.points.forEach((p, i) => {
    if (!p.heading.trim() && !p.detail.trim()) return;
    cues.push({
      key: `core-pt-${i}`,
      phase: 'II · Core Lore & Mechanics',
      kind: 'spoken',
      label: p.heading.trim() || `Point ${i + 1}`,
      text: p.detail.trim() || p.heading.trim(),
    });
  });
  if (lesson.core.pitfall.mistake.trim() || lesson.core.pitfall.correction.trim()) {
    cues.push({
      key: 'core-pitfall',
      phase: 'II · Core Lore & Mechanics',
      kind: 'pitfall',
      label: 'Common Pitfall & Correction',
      text: lesson.core.pitfall.mistake.trim()
        ? `Mistake: ${lesson.core.pitfall.mistake}`
        : `Fix: ${lesson.core.pitfall.correction}`,
      secondary:
        lesson.core.pitfall.mistake.trim() && lesson.core.pitfall.correction.trim()
          ? `Fix: ${lesson.core.pitfall.correction}`
          : undefined,
    });
  }

  lesson.practice.meCommands.forEach((m, i) =>
    cues.push({
      key: `prac-me-${i}`,
      phase: practicePhase,
      kind: 'me',
      label: m.label,
      text: m.command,
    })
  );
  if (lesson.practice.setup.trim()) {
    cues.push({
      key: 'prac-setup',
      phase: practicePhase,
      kind: 'spoken',
      label: 'Activity Setup',
      text: lesson.practice.setup,
    });
  }
  lesson.practice.steps.forEach((s, i) => {
    if (!s.trim()) return;
    cues.push({
      key: `prac-step-${i}`,
      phase: practicePhase,
      kind: 'spoken',
      label: `Practice Step ${i + 1}`,
      text: s,
    });
  });
  if (lesson.practice.stretchChallenge.trim()) {
    cues.push({
      key: 'prac-stretch',
      phase: practicePhase,
      kind: 'spoken',
      label: 'Stretch Challenge',
      text: lesson.practice.stretchChallenge,
    });
  }

  lesson.closing.meCommands.forEach((m, i) =>
    cues.push({ key: `close-me-${i}`, phase: 'IV · Review & Dismissal', kind: 'me', label: m.label, text: m.command })
  );
  lesson.closing.reviewQA.forEach((qa, i) => {
    if (!qa.question.trim() && !qa.answer.trim()) return;
    cues.push({
      key: `close-qa-${i}`,
      phase: 'IV · Review & Dismissal',
      kind: 'qa',
      label: `Review Question ${i + 1}`,
      text: qa.question.trim() || qa.answer,
      secondary:
        qa.question.trim() && qa.answer.trim() ? `Expected Answer: ${qa.answer}` : undefined,
    });
  });
  if (lesson.closing.homework.trim()) {
    cues.push({
      key: 'close-hw',
      phase: 'IV · Review & Dismissal',
      kind: 'spoken',
      label: 'Homework Assignment',
      text: lesson.closing.homework,
    });
  }
  if (lesson.closing.takeaway.trim()) {
    cues.push({
      key: 'close-takeaway',
      phase: 'IV · Review & Dismissal',
      kind: 'spoken',
      label: 'Key Takeaway',
      text: lesson.closing.takeaway,
    });
  }

  return cues;
}

function PhaseTimer() {
  const [elapsed, setElapsed] = useState(0);
  const [started, setStarted] = useState<number | null>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (started === null) return;
    const timer = window.setInterval(() => setNow(performance.now()), 1000);
    return () => window.clearInterval(timer);
  }, [started]);

  const seconds = Math.floor((elapsed + (started === null ? 0 : now - started)) / 1000);
  function toggle() {
    const time = performance.now();
    if (started === null) {
      setNow(time);
      setStarted(time);
    } else {
      setElapsed(elapsed + time - started);
      setStarted(null);
    }
  }

  return (
    <div role="group" aria-label="Phase timer" className="flex items-center gap-2 text-xs">
      <span role="timer" className="tabular-nums">
        {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}
      </span>
      <button type="button" className="folio-hover rounded-lg px-2 py-1 border" onClick={toggle}>
        {started !== null ? 'Pause' : elapsed ? 'Resume' : 'Start timer'}
      </button>
      <button type="button" aria-label="Reset phase timer" className="folio-hover rounded-lg px-2 py-1"
        onClick={() => {
          setStarted(null);
          setElapsed(0);
        }}>
        Reset
      </button>
    </div>
  );
}

export function TeleprompterModal({
  isOpen,
  lesson,
  copiedCommands,
  professorName,
  showChatPreview,
  chatFormat,
  customChatPrefix,
  rosterStudents,
  activeStudent,
  onCopyCommand,
  onCopySpokenText,
  onFairPickStudent,
  onClose,
}: TeleprompterModalProps) {
  const cues = useMemo(() => buildCueSlides(lesson), [lesson]);
  const [cueIndex, setCueIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const firstUnsent = cues.findIndex((c) => c.kind === 'me' && !copiedCommands[c.text]);
    setCueIndex(firstUnsent >= 0 ? firstUnsent : 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, lesson.id]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key !== 'Escape' && (isInteractiveTarget(e.target) || cues.length === 0)) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setCueIndex((i) => Math.min(cues.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCueIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const cur = cues[cueIndex];
        if (cur?.kind === 'me') {
          onCopyCommand(cur.text);
        }
        setCueIndex((i) => Math.min(cues.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, cues, cueIndex, onClose, onCopyCommand]);

  if (!isOpen) return null;

  if (cues.length === 0) {
    return (
      <div
        className="no-print fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Lesson Teleprompter Present Mode"
        onClick={onClose}
      >
        <div
          className="apple-popover w-full max-w-md rounded-2xl p-6 text-center space-y-4"
          onClick={(e) => e.stopPropagation()}
        >
          <Presentation className="w-7 h-7 mx-auto" style={{ color: 'var(--accent-ink)' }} />
          <div className="space-y-1">
            <h3 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              {lesson.title}
            </h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              This lesson doesn&apos;t have any spoken cues or /me commands yet. Use Edit to add content whenever you&apos;re ready.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs folio-cta"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const current = cues[Math.min(cueIndex, cues.length - 1)];
  const nextCue = cueIndex + 1 < cues.length ? cues[cueIndex + 1] : null;
  const progressPct = Math.round(((cueIndex + 1) / cues.length) * 100);

  const previewText =
    current.kind === 'me'
      ? formatEmoteForChat(current.text, chatFormat, customChatPrefix, activeStudent?.name ?? null)
      : current.text;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Lesson Teleprompter Present Mode"
      onClick={onClose}
    >
      <div
        className="apple-popover w-full max-w-3xl rounded-3xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          className="px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Presentation className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-ink)' }} />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold truncate" style={{ color: 'var(--accent-ink)' }}>
                {current.phase}
              </div>
              <div className="text-xs font-medium truncate" style={{ color: 'var(--ink-muted)' }}>
                {lesson.title}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <PhaseTimer key={current.phase} />
            <span className="text-xs font-medium tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
              Cue {cueIndex + 1} of {cues.length}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Exit Teleprompter"
              className="apple-icon-btn w-8 h-8"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cue Progress Bar */}
        <div className="w-full h-1" style={{ background: 'var(--segmented-bg)' }}>
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${progressPct}%`, background: 'var(--accent)' }}
          />
        </div>

        {/* Active Cue Stage */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-9 space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
              >
                {current.kind === 'me' && <Sparkles className="w-3.5 h-3.5" />}
                <span>{current.label}</span>
              </span>

              {rosterStudents.length > 0 && (
                <button
                  type="button"
                  onClick={onFairPickStudent}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-colors"
                  style={{
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline)',
                    color: 'var(--ink)',
                  }}
                >
                  <Shuffle className="w-3 h-3" style={{ color: 'var(--accent-ink)' }} />
                  <span>{activeStudent ? `Calling: ${activeStudent.name}` : 'Pick Student'}</span>
                </button>
              )}
            </div>

            {current.kind === 'me' ? (
              <div
                className="rounded-2xl p-5 sm:p-6 border space-y-3"
                style={{ background: 'var(--me-bg)', borderColor: 'var(--accent-border)' }}
              >
                <p
                  className="font-mono-cmd text-base sm:text-lg leading-relaxed break-words"
                  style={{ color: 'var(--me-ink)' }}
                >
                  {previewText}
                </p>
                {showChatPreview && (
                  <p className="text-sm italic" style={{ color: 'var(--ink-muted)' }}>
                    Chat preview: {formatChatPreview(current.text, professorName, chatFormat, customChatPrefix, activeStudent?.name ?? null)}
                  </p>
                )}
              </div>
            ) : (
              <div
                className="rounded-2xl p-5 sm:p-6 border space-y-3"
                style={{
                  background: current.kind === 'pitfall' ? 'var(--pitfall-bg)' : 'var(--surface-subtle)',
                  borderColor: current.kind === 'pitfall' ? 'var(--pitfall-border)' : 'var(--hairline)',
                }}
              >
                <p
                  className="folio-prose-body text-lg sm:text-[21px] leading-relaxed"
                  style={{ color: 'var(--ink)' }}
                >
                  {previewText}
                </p>
                {current.secondary && (
                  <p className="text-sm sm:text-base italic" style={{ color: 'var(--ink-muted)' }}>
                    {current.secondary}
                  </p>
                )}
              </div>
            )}

            {/* Primary Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={cueIndex === 0}
                onClick={() => setCueIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border disabled:opacity-35"
                style={{ borderColor: 'var(--hairline)', color: 'var(--ink)' }}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-2.5">
                {current.kind === 'me' ? (
                  <button
                    type="button"
                    onClick={() => {
                      onCopyCommand(current.text);
                      if (cueIndex + 1 < cues.length) setCueIndex((i) => i + 1);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs folio-cta"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{cueIndex + 1 < cues.length ? 'Copy Emote & Next Cue' : 'Copy Final Emote'}</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onCopySpokenText(current.text, current.label)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border folio-hover"
                      style={{ borderColor: 'var(--hairline-strong)', color: 'var(--ink)' }}
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Line</span>
                    </button>
                    {cueIndex + 1 < cues.length ? (
                      <button
                        type="button"
                        onClick={() => setCueIndex((i) => i + 1)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs folio-cta"
                      >
                        <span>Next Cue</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs folio-cta"
                      >
                        <span>Finish Presentation</span>
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Quiet Up Next Preview */}
          <div
            className="rounded-xl p-3.5 border"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
          >
            <div className="text-[11px] font-semibold mb-1" style={{ color: 'var(--ink-subtle)' }}>
              Up Next
            </div>
            {nextCue ? (
              <div className="text-xs leading-snug" style={{ color: 'var(--ink-muted)' }}>
                <span className="font-semibold mr-1.5" style={{ color: 'var(--ink)' }}>
                  {nextCue.label}:
                </span>
                <span className={nextCue.kind === 'me' ? 'font-mono-cmd' : ''}>
                  {nextCue.kind === 'me'
                    ? formatEmoteForChat(nextCue.text, chatFormat, customChatPrefix, activeStudent?.name ?? null)
                    : nextCue.text}
                </span>
              </div>
            ) : (
              <div className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                End of lesson — return to the Folio and stamp the Wax Seal to log your class.
              </div>
            )}
          </div>
        </div>

        {/* Footer Key Hints */}
        <div
          className="px-5 py-2.5 border-t text-[11px] flex flex-wrap items-center justify-between gap-2"
          style={{ borderColor: 'var(--hairline)', color: 'var(--ink-subtle)', background: 'var(--surface-subtle)' }}
        >
          <span>← / → / Space Navigate · Enter Copy &amp; Next · Esc Exit</span>
          <span>{lesson.subjectName} · {lesson.yearLabel}</span>
        </div>
      </div>
    </div>
  );
}
