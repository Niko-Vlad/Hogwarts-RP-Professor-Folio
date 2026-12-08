import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CalendarCheck,
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  CopyPlus,
  MoreHorizontal,
  Pencil,
  RotateCcw,
  Share2,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { CASTLE_ROOMS, getBannerUrl } from '../data/themes';
import type {
  ChatFormatStyle,
  FlattenedLesson,
  LessonPlan,
  SurfaceMode,
} from '../types/curriculum';
import { PhaseSection } from './PhaseSection';
import { MeCommandCard } from './MeCommandCard';
import { WandMotionCard } from './WandMotionCard';
import { EmbossedWaxSeal, FiligreeCorners, PhaseDivider } from './HogwartsHeraldry';
import { getAllMeCommands } from '../utils/exportLesson';

interface LessonFolioProps {
  lesson: FlattenedLesson;
  surfaceMode: SurfaceMode;
  taughtCount: number;
  isFavorite: boolean;
  isScheduled: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  checkedBeats: Record<string, boolean>;
  copiedCommands: Record<string, boolean>;
  marginNote: string;
  professorName: string;
  showChatPreview: boolean;
  chatFormat: ChatFormatStyle;
  customChatPrefix: string;
  activeStudentName: string | null;
  onPrev: () => void;
  onNext: () => void;
  onIncrementTaught: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onDecrementTaught: () => void;
  onToggleFavorite: () => void;
  onToggleScheduled: () => void;
  onToggleBeat: (beatKey: string) => void;
  onCopyCommand: (command: string) => void;
  onCopySpokenText: (text: string, label: string) => void;
  onResetLessonState: () => void;
  onChangeMarginNote: (note: string) => void;
  onOpenShareSheet: () => void;
  onRemixLesson: () => void;
  onEditLesson: () => void;
  onInlineUpdateLesson: (nextPlan: LessonPlan) => void;
  onRevertBuiltinLesson: () => void;
  onHideBuiltinLesson: () => void;
  onDeleteCustomLesson: () => void;
  leviosaActive?: boolean;
  riddikulusPulseId?: number;
}

export function LessonFolio({
  lesson,
  surfaceMode: _surfaceMode,
  taughtCount,
  isFavorite,
  isScheduled,
  hasPrev,
  hasNext,
  checkedBeats,
  copiedCommands,
  marginNote,
  professorName,
  showChatPreview,
  chatFormat,
  customChatPrefix,
  activeStudentName,
  onPrev,
  onNext,
  onIncrementTaught,
  onDecrementTaught,
  onToggleFavorite,
  onToggleScheduled,
  onToggleBeat,
  onCopyCommand,
  onCopySpokenText,
  onResetLessonState,
  onChangeMarginNote,
  onOpenShareSheet,
  onRemixLesson,
  onEditLesson,
  onInlineUpdateLesson,
  onRevertBuiltinLesson,
  onHideBuiltinLesson,
  onDeleteCustomLesson,
  leviosaActive = false,
  riddikulusPulseId = 0,
}: LessonFolioProps) {
  const [notesOpen, setNotesOpen] = useState(false);
  const [bannerHidden, setBannerHidden] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [editingFieldKey, setEditingFieldKey] = useState<string | null>(null);
  const [editingDraft, setEditingDraft] = useState('');
  const [justStamped, setJustStamped] = useState(false);
  const [riddikulusBouncing, setRiddikulusBouncing] = useState(false);
  const moreRef = useRef<HTMLDivElement | null>(null);
  const prevTaughtRef = useRef(taughtCount);

  useEffect(() => {
    if (taughtCount > prevTaughtRef.current) {
      setJustStamped(true);
      const t = window.setTimeout(() => setJustStamped(false), 700);
      prevTaughtRef.current = taughtCount;
      return () => window.clearTimeout(t);
    }
    prevTaughtRef.current = taughtCount;
  }, [taughtCount]);

  useEffect(() => {
    if (!riddikulusPulseId) return;
    setRiddikulusBouncing(true);
    const t = window.setTimeout(() => setRiddikulusBouncing(false), 900);
    return () => window.clearTimeout(t);
  }, [riddikulusPulseId]);

  useEffect(() => {
    setMoreOpen(false);
    setEditingFieldKey(null);
    setBannerHidden(false);
  }, [lesson.id]);

  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

  const allMes = getAllMeCommands(lesson);
  const sentMeCount = allMes.filter((cmd) => copiedCommands[cmd]).length;
  const checkedCount = Object.values(checkedBeats).filter(Boolean).length;
  const castleRoom = CASTLE_ROOMS[lesson.subjectId];

  const hasNote = marginNote.trim().length > 0;
  const showNotes = notesOpen || hasNote;

  const toBasePlan = (): LessonPlan => ({
    id: lesson.id,
    title: lesson.title,
    canon: lesson.canon,
    opening: {
      ...lesson.opening,
      meCommands: lesson.opening.meCommands.map((m) => ({ ...m })),
      warmupPrompt: { ...lesson.opening.warmupPrompt },
    },
    core: {
      ...lesson.core,
      meCommands: lesson.core.meCommands.map((m) => ({ ...m })),
      points: lesson.core.points.map((p) => ({ ...p })),
      pitfall: { ...lesson.core.pitfall },
    },
    practice: {
      ...lesson.practice,
      meCommands: lesson.practice.meCommands.map((m) => ({ ...m })),
      steps: [...lesson.practice.steps],
    },
    closing: {
      ...lesson.closing,
      meCommands: lesson.closing.meCommands.map((m) => ({ ...m })),
      reviewQA: lesson.closing.reviewQA.map((q) => ({ ...q })),
    },
  });

  const updateMeCommand = (phase: 'opening' | 'core' | 'practice' | 'closing', idx: number, nextCmd: string) => {
    const plan = toBasePlan();
    plan[phase].meCommands[idx] = { ...plan[phase].meCommands[idx], command: nextCmd };
    onInlineUpdateLesson(plan);
  };

  const beginInlineEdit = (key: string, currentValue: string) => {
    setEditingFieldKey(key);
    setEditingDraft(currentValue);
  };

  const saveInlineField = (key: string) => {
    const val = editingDraft.trim();
    setEditingFieldKey(null);
    if (!val) return;
    const plan = toBasePlan();
    if (key === 'title') plan.title = val;
    else if (key === 'canon') plan.canon = val;
    else if (key === 'open-hook') plan.opening.hook = val;
    else if (key === 'open-context') plan.opening.context = val;
    else if (key === 'prac-setup') plan.practice.setup = val;
    else if (key === 'close-hw') plan.closing.homework = val;
    else if (key === 'close-takeaway') plan.closing.takeaway = val;
    else if (key.startsWith('core-pt-')) {
      const idx = parseInt(key.replace('core-pt-', ''), 10);
      if (plan.core.points[idx]) plan.core.points[idx].detail = val;
    } else if (key.startsWith('prac-step-')) {
      const idx = parseInt(key.replace('prac-step-', ''), 10);
      if (plan.practice.steps[idx] !== undefined) plan.practice.steps[idx] = val;
    }
    onInlineUpdateLesson(plan);
  };

  const renderCopySnippetBtn = (text: string, label: string) => (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onCopySpokenText(text, label);
      }}
      title={`Copy ${label} text`}
      aria-label={`Copy ${label}`}
      className="no-print shrink-0 apple-icon-btn w-7 h-7 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
    >
      <Copy className="w-3.5 h-3.5" />
    </button>
  );

  const renderTickRow = (
    beatKey: string,
    label: string,
    body: React.ReactNode,
    options?: {
      copyableText?: string;
      inlineEditText?: string;
    }
  ) => {
    const done = !!checkedBeats[beatKey];
    const isEditing = editingFieldKey === beatKey;

    if (isEditing) {
      return (
        <div
          key={beatKey}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
          className="rounded-xl border p-3 space-y-2 my-1"
          style={{ background: 'var(--surface-subtle)', borderColor: 'var(--accent-border)' }}
        >
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold" style={{ color: 'var(--accent-ink)' }}>
              {label}
            </span>
            <span style={{ color: 'var(--ink-subtle)' }}>Esc to cancel</span>
          </div>
          <textarea
            rows={2}
            autoFocus
            value={editingDraft}
            onChange={(e) => setEditingDraft(e.target.value)}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === 'Escape') {
                e.preventDefault();
                setEditingFieldKey(null);
              } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                saveInlineField(beatKey);
              }
            }}
            className="w-full rounded-lg border px-2.5 py-1.5 text-sm focus:outline-none"
            style={{
              background: 'var(--input-bg)',
              borderColor: 'var(--hairline-strong)',
              color: 'var(--ink)',
            }}
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditingFieldKey(null)}
              className="px-2.5 py-1 rounded-lg text-xs"
              style={{ color: 'var(--ink-muted)' }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => saveInlineField(beatKey)}
              className="px-3 py-1 rounded-lg text-xs folio-cta"
            >
              Save
            </button>
          </div>
        </div>
      );
    }

    return (
      <div
        key={beatKey}
        role="button"
        tabIndex={0}
        onClick={() => onToggleBeat(beatKey)}
        onDoubleClick={(e) => {
          if (!options?.inlineEditText) return;
          e.stopPropagation();
          beginInlineEdit(beatKey, options.inlineEditText);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggleBeat(beatKey);
          }
        }}
        title={
          options?.inlineEditText
            ? 'Click to check off · Double-click to quick-edit'
            : 'Click to check off'
        }
        className={`group cursor-pointer rounded-xl py-2.5 px-3 -mx-3 transition-all flex items-start gap-3 folio-hover ${
          done ? 'opacity-50' : ''
        }`}
      >
        <span
          className="mt-1 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors"
          style={
            done
              ? {
                  background: 'var(--success-ink)',
                  borderColor: 'var(--success-ink)',
                  color: 'var(--folio-bg)',
                }
              : {
                  background: 'var(--surface-subtle)',
                  borderColor: 'var(--hairline-strong)',
                }
          }
        >
          {done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
        </span>

        <div
          className={`folio-prose-body min-w-0 flex-1 leading-relaxed ${
            done ? 'line-through' : ''
          }`}
          style={{ color: 'var(--ink)' }}
        >
          <span
            className="block font-ui text-[11px] font-semibold uppercase tracking-wider mb-0.5"
            style={{ color: 'var(--accent-ink)' }}
          >
            {label}
          </span>
          {body}
        </div>
        {options?.copyableText && renderCopySnippetBtn(options.copyableText, label)}
      </div>
    );
  };

  const renderEmptyPhaseNotice = (message: string) => (
    <div
      className="no-print rounded-xl border border-dashed px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
      style={{
        borderColor: 'var(--hairline-strong)',
        color: 'var(--ink-muted)',
        background: 'var(--surface-subtle)',
      }}
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={onEditLesson}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border folio-hover"
        style={{
          background: 'var(--accent-soft)',
          borderColor: 'var(--accent-border)',
          color: 'var(--accent-ink)',
        }}
      >
        <Pencil className="w-3 h-3" />
        <span>Edit</span>
      </button>
    </div>
  );

  const hasOpeningHook = Boolean(lesson.opening.hook.trim());
  const hasOpeningContext = Boolean(lesson.opening.context.trim());
  const hasOpeningWarmup = Boolean(
    lesson.opening.warmupPrompt.question.trim() || lesson.opening.warmupPrompt.answer.trim()
  );
  const hasOpeningAny =
    lesson.opening.meCommands.length > 0 || hasOpeningHook || hasOpeningContext || hasOpeningWarmup;

  const hasCorePitfall = Boolean(
    lesson.core.pitfall.mistake.trim() || lesson.core.pitfall.correction.trim()
  );
  const hasCoreAny =
    lesson.core.meCommands.length > 0 || lesson.core.points.length > 0 || hasCorePitfall;

  const hasPracticeSetup = Boolean(lesson.practice.setup.trim());
  const hasPracticeStretch = Boolean(lesson.practice.stretchChallenge.trim());
  const hasPracticeAny =
    lesson.practice.meCommands.length > 0 ||
    hasPracticeSetup ||
    lesson.practice.steps.length > 0 ||
    hasPracticeStretch;

  const hasClosingHomework = Boolean(lesson.closing.homework.trim() || editingFieldKey === 'close-hw');
  const hasClosingTakeaway = Boolean(lesson.closing.takeaway.trim());
  const hasClosingAny =
    lesson.closing.meCommands.length > 0 ||
    lesson.closing.reviewQA.length > 0 ||
    hasClosingHomework ||
    hasClosingTakeaway;

  return (
    <article
      key={lesson.id}
      className={`folio-sheet folio-page-turn folio-measure w-full mx-auto pt-1 sm:pt-2 ${
        leviosaActive ? 'leviosa-active' : ''
      } ${riddikulusBouncing ? 'riddikulus-bounce' : ''}`}
    >
      <FiligreeCorners />
      {professorName.trim() && (
        <div className="hidden print:flex items-center justify-between border-b border-neutral-400 pb-2 mb-3 text-xs font-medium">
          <span>Hogwarts School of Witchcraft &amp; Wizardry · 1890 Faculty Folio</span>
          <span>Professor: {professorName.trim()}</span>
        </div>
      )}

      {/* Framed Classroom Painting Banner (Crisp Scrim, Zero Milky Haze) */}
      {!bannerHidden && (
        <div
          className="no-print relative h-40 sm:h-48 rounded-2xl overflow-hidden mb-6 border shadow-md"
          style={{ borderColor: 'var(--hairline-strong)' }}
        >
          <img
            src={getBannerUrl(lesson.subjectId)}
            alt={`${lesson.subjectName} classroom`}
            onError={() => setBannerHidden(true)}
            className="w-full h-full object-cover object-center"
          />
          <div className="chapter-banner-scrim absolute inset-0" />
          <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md border"
              style={{
                background: 'rgba(17, 16, 14, 0.78)',
                borderColor: 'rgba(241, 212, 138, 0.38)',
                color: '#faf6ee',
              }}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: '#f1d48a' }} />
              <span>{castleRoom.wing}</span>
            </span>

            <span
              className="text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-md border"
              style={{
                background: 'rgba(17, 16, 14, 0.72)',
                borderColor: 'rgba(255, 255, 255, 0.18)',
                color: '#efe7d6',
              }}
            >
              {lesson.subjectName} · {lesson.yearLabel} ·{' '}
              {lesson.isCustom ? 'Custom Lesson' : `Lesson ${lesson.indexInBand} of ${lesson.bandTotal}`}
            </span>
          </div>
        </div>
      )}

      {/* Editorial Hogwarts Header */}
      <header className="pb-6 border-b" style={{ borderColor: 'var(--hairline-strong)' }}>
        <div className="flex flex-wrap items-center gap-2 text-xs mb-2" style={{ color: 'var(--ink-muted)' }}>
          <span className="font-medium">{lesson.subjectName}</span>
          <span>·</span>
          <span>{lesson.yearLabel}</span>
          <span>·</span>
          <span>{lesson.isCustom ? 'Custom Lesson' : `Lesson ${lesson.indexInBand} of ${lesson.bandTotal}`}</span>
          {lesson.isCustom && (
            <span
              className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
            >
              Custom
            </span>
          )}
          {!lesson.isCustom && lesson.isEdited && (
            <span
              className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
              style={{ background: 'var(--info-bg)', color: 'var(--info-ink)' }}
            >
              Edited
            </span>
          )}
        </div>

        {/* Graceful Title (Double-click to quick-edit) */}
        {editingFieldKey === 'title' ? (
          <div className="flex items-center gap-2 mb-2" onKeyDown={(e) => e.stopPropagation()}>
            <input
              type="text"
              autoFocus
              value={editingDraft}
              onChange={(e) => setEditingDraft(e.target.value)}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === 'Enter') {
                  e.preventDefault();
                  saveInlineField('title');
                } else if (e.key === 'Escape') {
                  e.preventDefault();
                  setEditingFieldKey(null);
                }
              }}
              className="flex-1 font-cinzel text-2xl sm:text-3xl font-bold rounded-lg px-2.5 py-1 border focus:outline-none"
              style={{
                background: 'var(--input-bg)',
                borderColor: 'var(--accent-border)',
                color: 'var(--ink)',
              }}
            />
            <button
              type="button"
              onClick={() => saveInlineField('title')}
              className="px-2.5 py-1 rounded-lg text-xs folio-cta"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setEditingFieldKey(null)}
              className="apple-icon-btn w-7 h-7"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <h2
            onDoubleClick={() => beginInlineEdit('title', lesson.title)}
            title="Double-click to quick-edit title"
            className="font-cinzel text-[24px] sm:text-[30px] font-semibold leading-snug tracking-tight cursor-text"
            style={{ color: 'var(--ink)' }}
          >
            {lesson.title}
          </h2>
        )}

        {/* Calm Canon Lore Epigraph (Double-click to quick-edit) */}
        {(lesson.canon.trim() || editingFieldKey === 'canon') && (
          <div
            onDoubleClick={() => beginInlineEdit('canon', lesson.canon)}
            title="Double-click to quick-edit canon reference"
            className="mt-2.5 pl-3 border-l-2 cursor-text"
            style={{ borderColor: 'var(--accent-border)' }}
          >
            {editingFieldKey === 'canon' ? (
              <div className="flex items-center gap-2 pt-1" onKeyDown={(e) => e.stopPropagation()}>
                <input
                  type="text"
                  autoFocus
                  value={editingDraft}
                  onChange={(e) => setEditingDraft(e.target.value)}
                  onKeyDown={(e) => {
                    e.stopPropagation();
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      saveInlineField('canon');
                    } else if (e.key === 'Escape') {
                      e.preventDefault();
                      setEditingFieldKey(null);
                    }
                  }}
                  className="flex-1 text-sm rounded-lg px-2.5 py-1 border focus:outline-none"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--ink)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => saveInlineField('canon')}
                  className="px-2.5 py-1 rounded-lg text-xs folio-cta"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditingFieldKey(null)}
                  className="apple-icon-btn w-7 h-7"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <p className="font-epigraph italic text-[17px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                {lesson.canon}
              </p>
            )}
          </div>
        )}

        {/* Clear Single-Row Action Bar + Direct Prev / Next Navigation */}
        <div className="no-print flex flex-wrap items-center justify-between gap-2 mt-4">
          <div className="flex flex-wrap items-center gap-2">
            {taughtCount > 0 && (
              <EmbossedWaxSeal size="sm" justStamped={justStamped} label="H" />
            )}
            {taughtCount === 0 ? (
              <button
                type="button"
                onClick={onIncrementTaught}
                title="Stamp lesson with your Hogwarts Wax Seal (logs +1 taught)"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all hover:brightness-110 active:scale-[0.98] folio-hover"
                style={{
                  background: 'var(--surface-elevated)',
                  borderColor: 'var(--hairline-strong)',
                  color: 'var(--ink)',
                }}
              >
                <span className="text-[11px] leading-none">❖</span>
                <span>Mark Taught</span>
              </button>
            ) : (
              <div className="inline-flex items-center rounded-full wax-seal-pill overflow-hidden">
                <button
                  type="button"
                  onClick={onDecrementTaught}
                  title="Decrease taught counter by 1"
                  aria-label="Decrease taught count"
                  className="px-2.5 py-1.5 text-xs font-bold hover:bg-black/15 transition-colors border-r border-white/20"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={onIncrementTaught}
                  title="Log teaching this lesson again (+1)"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold hover:bg-white/10 active:scale-[0.98] transition-all tabular-nums"
                >
                  <span className="text-[11px] leading-none">★</span>
                  <span>Taught ×{taughtCount}</span>
                  <span className="text-[11px] font-bold opacity-85 ml-0.5">+</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onToggleFavorite}
              title={isFavorite ? 'Remove from Saved' : 'Save Lesson to ★ Saved'}
              aria-label={isFavorite ? 'Remove from Saved' : 'Save Lesson to Favourites'}
              className="h-8 px-2.5 rounded-xl border inline-flex items-center gap-1.5 text-xs font-medium folio-hover"
              style={
                isFavorite
                  ? {
                      background: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent-ink)',
                    }
                  : {
                      background: 'var(--surface-elevated)',
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink)',
                    }
              }
            >
              <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleScheduled}
              title={isScheduled ? "Remove from Tonight's Queue" : "Add to Tonight's Queue"}
              className="h-8 px-2.5 rounded-xl border inline-flex items-center gap-1.5 text-xs font-medium folio-hover"
              style={
                isScheduled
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
              {isScheduled ? (
                <CalendarCheck className="w-3.5 h-3.5" />
              ) : (
                <CalendarPlus className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
              )}
              <span>{isScheduled ? 'Queued' : 'Queue'}</span>
            </button>

            <button
              type="button"
              onClick={onEditLesson}
              title="Edit Lesson in 5-Tab Composer"
              className="h-8 px-2.5 rounded-xl border inline-flex items-center gap-1.5 text-xs font-medium folio-hover"
              style={{
                background: 'var(--surface-elevated)',
                borderColor: 'var(--hairline-strong)',
                color: 'var(--ink)',
              }}
            >
              <Pencil className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
              <span>Edit</span>
            </button>

            <button
              type="button"
              onClick={onOpenShareSheet}
              title="Share, Export Blackboard PNG, Print & Copy All Emotes"
              className="h-8 px-2.5 rounded-xl border inline-flex items-center gap-1.5 text-xs font-medium folio-hover"
              style={{
                background: 'var(--surface-elevated)',
                borderColor: 'var(--hairline-strong)',
                color: 'var(--ink)',
              }}
            >
              <Share2 className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
              <span>Share</span>
            </button>

            {/* Tiny Maintenance Overflow (Remix, Reset, Revert/Delete Only) */}
            {(!lesson.isCustom || lesson.isCustom || checkedCount > 0 || sentMeCount > 0) && (
              <div ref={moreRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMoreOpen((o) => !o)}
                  aria-expanded={moreOpen}
                  aria-label="Lesson Maintenance Actions"
                  title="Remix, Reset or Delete"
                  data-active={moreOpen}
                  className="w-8 h-8 rounded-xl border inline-flex items-center justify-center folio-hover"
                  style={{
                    background: moreOpen ? 'var(--accent-soft)' : 'var(--surface-elevated)',
                    borderColor: moreOpen ? 'var(--accent-border)' : 'var(--hairline-strong)',
                    color: moreOpen ? 'var(--accent-ink)' : 'var(--ink-muted)',
                  }}
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>

                {moreOpen && (
                  <div
                    role="menu"
                    className="apple-popover absolute left-0 top-full mt-1.5 w-52 rounded-2xl p-1.5 z-40 space-y-0.5"
                  >
                    {!lesson.isCustom && (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setMoreOpen(false);
                          onRemixLesson();
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 folio-hover"
                        style={{ color: 'var(--ink)' }}
                      >
                        <CopyPlus className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
                        <span>Remix as Custom Copy</span>
                      </button>
                    )}

                    {(checkedCount > 0 || sentMeCount > 0) && (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setMoreOpen(false);
                          onResetLessonState();
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 folio-hover"
                        style={{ color: 'var(--ink)' }}
                      >
                        <RotateCcw className="w-3.5 h-3.5" style={{ color: 'var(--ink-muted)' }} />
                        <span>Reset Checkmarks &amp; Emotes</span>
                      </button>
                    )}

                    {!lesson.isCustom && (
                      <div className="pt-1 mt-1 border-t space-y-0.5" style={{ borderColor: 'var(--hairline)' }}>
                        {lesson.isEdited && (
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setMoreOpen(false);
                              onRevertBuiltinLesson();
                            }}
                            className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 folio-hover"
                            style={{ color: 'var(--info-ink)' }}
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Revert to Default</span>
                          </button>
                        )}
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setMoreOpen(false);
                            onHideBuiltinLesson();
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 folio-hover"
                          style={{ color: 'var(--danger-ink)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete Default Lesson</span>
                        </button>
                      </div>
                    )}

                    {lesson.isCustom && (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setMoreOpen(false);
                          onDeleteCustomLesson();
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 folio-hover"
                        style={{ color: 'var(--danger-ink)' }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete Custom Lesson</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {allMes.length > 0 && (
              <span className="text-xs font-medium tabular-nums mr-1" style={{ color: 'var(--ink-muted)' }}>
                {sentMeCount}/{allMes.length} sent
              </span>
            )}
            <button
              type="button"
              disabled={!hasPrev}
              onClick={onPrev}
              title="Previous Lesson (K or [)"
              className="h-8 px-2.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1 disabled:opacity-35 folio-hover"
              style={{
                background: 'var(--surface-elevated)',
                borderColor: 'var(--hairline-strong)',
                color: 'var(--ink)',
              }}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={!hasNext}
              onClick={onNext}
              title="Next Lesson (J or ])"
              className="h-8 px-2.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1 disabled:opacity-35 folio-hover"
              style={{
                background: 'var(--surface-elevated)',
                borderColor: 'var(--hairline-strong)',
                color: 'var(--ink)',
              }}
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* 4 Illuminated Roman-Numeral Phases */}
      <div className="mt-6 space-y-6">
        <PhaseSection id="phase-0" isFirst roman="I" title="Opening & Hook">
          {!hasOpeningAny ? (
            renderEmptyPhaseNotice('No opening notes yet — still in progress.')
          ) : (
            <>
              {lesson.opening.meCommands.length > 0 && (
                <div className="space-y-2">
                  {lesson.opening.meCommands.map((cmd, idx) => (
                    <MeCommandCard
                      key={`open-me-${idx}`}
                      item={cmd}
                      isCopied={!!copiedCommands[cmd.command]}
                      professorName={professorName}
                      showChatPreview={showChatPreview}
                      chatFormat={chatFormat}
                      customChatPrefix={customChatPrefix}
                      activeStudentName={activeStudentName}
                      onCopy={onCopyCommand}
                      onInlineSave={(nextCmd) => updateMeCommand('opening', idx, nextCmd)}
                    />
                  ))}
                </div>
              )}

              {(hasOpeningHook || hasOpeningContext || hasOpeningWarmup) && (
                <div className="space-y-0.5 pt-1">
                  {hasOpeningHook &&
                    renderTickRow(
                      'open-hook',
                      'Opening Hook',
                      <p className="illuminated-drop-cap">{lesson.opening.hook}</p>,
                      {
                        copyableText: lesson.opening.hook,
                        inlineEditText: lesson.opening.hook,
                      }
                    )}
                  {hasOpeningContext &&
                    renderTickRow('open-context', 'Class Framing', lesson.opening.context, {
                      inlineEditText: lesson.opening.context,
                    })}
                  {hasOpeningWarmup &&
                    renderTickRow(
                      'open-warmup',
                      'Warm-Up Q&A',
                      <span>
                        {lesson.opening.warmupPrompt.question.trim() && (
                          <span className="font-semibold">{lesson.opening.warmupPrompt.question}</span>
                        )}
                        {lesson.opening.warmupPrompt.answer.trim() && (
                          <span className="block mt-1 text-[14.5px] italic" style={{ color: 'var(--ink-muted)' }}>
                            Expected Answer: {lesson.opening.warmupPrompt.answer}
                          </span>
                        )}
                      </span>,
                      lesson.opening.warmupPrompt.question.trim()
                        ? { copyableText: lesson.opening.warmupPrompt.question }
                        : undefined
                    )}
                </div>
              )}
            </>
          )}
        </PhaseSection>

        <PhaseDivider />

        <PhaseSection id="phase-1" roman="II" title="Core Lore & Mechanics">
          {!hasCoreAny ? (
            renderEmptyPhaseNotice('No core lore points yet — still in progress.')
          ) : (
            <>
              {lesson.core.meCommands.length > 0 && (
                <div className="space-y-2">
                  {lesson.core.meCommands.map((cmd, idx) => (
                    <MeCommandCard
                      key={`core-me-${idx}`}
                      item={cmd}
                      isCopied={!!copiedCommands[cmd.command]}
                      professorName={professorName}
                      showChatPreview={showChatPreview}
                      chatFormat={chatFormat}
                      customChatPrefix={customChatPrefix}
                      activeStudentName={activeStudentName}
                      onCopy={onCopyCommand}
                      onInlineSave={(nextCmd) => updateMeCommand('core', idx, nextCmd)}
                    />
                  ))}
                </div>
              )}

              {lesson.core.points.length > 0 && (
                <div className="space-y-0.5 pt-1">
                  {lesson.core.points.map((pt, idx) =>
                    renderTickRow(
                      `core-pt-${idx}`,
                      pt.heading.trim() || `Point ${idx + 1}`,
                      <span>{pt.detail}</span>,
                      {
                        inlineEditText: pt.detail,
                      }
                    )
                  )}
                </div>
              )}

              <WandMotionCard lesson={lesson} />

              {hasCorePitfall && (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onToggleBeat('core-pitfall')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onToggleBeat('core-pitfall');
                    }
                  }}
                  className={`cursor-pointer rounded-xl p-4 border transition-all ${
                    checkedBeats['core-pitfall'] ? 'opacity-45 line-through' : ''
                  }`}
                  style={{ background: 'var(--danger-bg)', borderColor: 'var(--danger-border)' }}
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--danger-ink)' }} />
                    <div className="folio-prose-body leading-relaxed" style={{ color: 'var(--ink)' }}>
                      <div
                        className="font-ui text-[11px] font-semibold uppercase tracking-wider mb-1"
                        style={{ color: 'var(--danger-ink)' }}
                      >
                        Common Pitfall
                      </div>
                      {lesson.core.pitfall.mistake.trim() && (
                        <p>
                          <strong className="font-semibold">Mistake:</strong> {lesson.core.pitfall.mistake}
                        </p>
                      )}
                      {lesson.core.pitfall.correction.trim() && (
                        <p className={lesson.core.pitfall.mistake.trim() ? 'mt-1' : ''}>
                          <strong className="font-semibold">Fix:</strong> {lesson.core.pitfall.correction}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </PhaseSection>

        <PhaseDivider />

        <PhaseSection id="phase-2" roman="III" title={lesson.practice.activityTitle.trim() || 'Practical Activity'}>
          {!hasPracticeAny ? (
            renderEmptyPhaseNotice('No practical drill added yet — still in progress.')
          ) : (
            <>
              {lesson.practice.meCommands.length > 0 && (
                <div className="space-y-2">
                  {lesson.practice.meCommands.map((cmd, idx) => (
                    <MeCommandCard
                      key={`prac-me-${idx}`}
                      item={cmd}
                      isCopied={!!copiedCommands[cmd.command]}
                      professorName={professorName}
                      showChatPreview={showChatPreview}
                      chatFormat={chatFormat}
                      customChatPrefix={customChatPrefix}
                      activeStudentName={activeStudentName}
                      onCopy={onCopyCommand}
                      onInlineSave={(nextCmd) => updateMeCommand('practice', idx, nextCmd)}
                    />
                  ))}
                </div>
              )}

              {(hasPracticeSetup || lesson.practice.steps.length > 0 || hasPracticeStretch) && (
                <div className="space-y-0.5 pt-1">
                  {hasPracticeSetup &&
                    renderTickRow('prac-setup', 'Setup', lesson.practice.setup, {
                      copyableText: lesson.practice.setup,
                      inlineEditText: lesson.practice.setup,
                    })}
                  {lesson.practice.steps.map((step, idx) =>
                    renderTickRow(`prac-step-${idx}`, `Step ${idx + 1}`, step, {
                      inlineEditText: step,
                    })
                  )}
                  {hasPracticeStretch &&
                    renderTickRow('prac-stretch', 'Stretch', lesson.practice.stretchChallenge)}
                </div>
              )}
            </>
          )}
        </PhaseSection>

        <PhaseDivider />

        <PhaseSection id="phase-3" roman="IV" title="Review & Dismissal">
          {!hasClosingAny ? (
            renderEmptyPhaseNotice('No closing review or homework added yet — still in progress.')
          ) : (
            <>
              {lesson.closing.meCommands.length > 0 && (
                <div className="space-y-2">
                  {lesson.closing.meCommands.map((cmd, idx) => (
                    <MeCommandCard
                      key={`close-me-${idx}`}
                      item={cmd}
                      isCopied={!!copiedCommands[cmd.command]}
                      professorName={professorName}
                      showChatPreview={showChatPreview}
                      chatFormat={chatFormat}
                      customChatPrefix={customChatPrefix}
                      activeStudentName={activeStudentName}
                      onCopy={onCopyCommand}
                      onInlineSave={(nextCmd) => updateMeCommand('closing', idx, nextCmd)}
                    />
                  ))}
                </div>
              )}

              {(lesson.closing.reviewQA.length > 0 || hasClosingHomework || hasClosingTakeaway) && (
                <div className="space-y-2 pt-1">
                  {lesson.closing.reviewQA.map((qa, idx) => (
                    <div
                      key={`qa-${idx}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => onToggleBeat(`close-qa-${idx}`)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onToggleBeat(`close-qa-${idx}`);
                        }
                      }}
                      className={`group cursor-pointer rounded-xl py-3 px-4 border transition-all flex items-start gap-3 folio-hover ${
                        checkedBeats[`close-qa-${idx}`] ? 'opacity-50 line-through' : ''
                      }`}
                      style={{ background: 'var(--qa-bg)', borderColor: 'var(--qa-border)' }}
                    >
                      <div className="folio-prose-body flex-1 min-w-0 leading-relaxed" style={{ color: 'var(--ink)' }}>
                        <span
                          className="block font-ui text-[10.5px] font-semibold uppercase tracking-wider mb-0.5"
                          style={{ color: 'var(--accent-ink)' }}
                        >
                          Review Question {idx + 1}
                        </span>
                        {qa.question.trim() && <p className="font-semibold">{qa.question}</p>}
                        {qa.answer.trim() && (
                          <p className="mt-1 text-[15px] italic" style={{ color: 'var(--ink-muted)' }}>
                            Expected Answer: {qa.answer}
                          </p>
                        )}
                      </div>
                      {qa.question.trim() && renderCopySnippetBtn(qa.question, `Q${idx + 1}`)}
                    </div>
                  ))}

                  {/* Highlighted Assigned Homework Card */}
                  {hasClosingHomework && (
                    <div
                      className="group rounded-xl p-4 border transition-colors"
                      style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        beginInlineEdit('close-hw', lesson.closing.homework);
                      }}
                      title="Double-click to quick-edit Assigned Homework"
                    >
                      {editingFieldKey === 'close-hw' ? (
                        <div onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()} className="space-y-2">
                          <textarea
                            rows={2}
                            autoFocus
                            value={editingDraft}
                            onChange={(e) => setEditingDraft(e.target.value)}
                            onKeyDown={(e) => {
                              e.stopPropagation();
                              if (e.key === 'Escape') {
                                e.preventDefault();
                                setEditingFieldKey(null);
                              } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                                e.preventDefault();
                                saveInlineField('close-hw');
                              }
                            }}
                            className="w-full rounded-lg border px-2.5 py-1.5 text-sm focus:outline-none"
                            style={{
                              background: 'var(--input-bg)',
                              borderColor: 'var(--hairline-strong)',
                              color: 'var(--ink)',
                            }}
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingFieldKey(null)}
                              className="px-2.5 py-1 rounded-lg text-xs folio-hover"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => saveInlineField('close-hw')}
                              className="px-3 py-1 rounded-lg text-xs folio-cta"
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start justify-between gap-3">
                          <div className="folio-prose-body flex-1 min-w-0 leading-relaxed" style={{ color: 'var(--ink)' }}>
                            <span
                              className="block font-ui text-[11px] font-semibold uppercase tracking-wider mb-1"
                              style={{ color: 'var(--accent-ink)' }}
                            >
                              Assigned Homework
                            </span>
                            <p>{lesson.closing.homework}</p>
                          </div>
                          {renderCopySnippetBtn(lesson.closing.homework, 'Homework')}
                        </div>
                      )}
                    </div>
                  )}

                  {hasClosingTakeaway &&
                    renderTickRow('close-takeaway', 'Takeaway', lesson.closing.takeaway, {
                      inlineEditText: lesson.closing.takeaway,
                    })}
                </div>
              )}
            </>
          )}
        </PhaseSection>
      </div>

      {/* Clear Margin Notes Footer */}
      <div className="mt-8 pt-5 border-t" style={{ borderColor: 'var(--hairline-strong)' }}>
        <button
          type="button"
          onClick={() => setNotesOpen((o) => !o)}
          className="no-print inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium folio-hover"
          style={{
            background: 'var(--surface-elevated)',
            borderColor: 'var(--hairline-strong)',
            color: 'var(--ink)',
          }}
        >
          <Pencil className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
          <span>Professor Margin Notes{hasNote ? ' · Saved' : ''}</span>
        </button>

        {showNotes && (
          <div className="mt-3">
            <div className="no-print">
              <textarea
                rows={3}
                value={marginNote}
                onChange={(e) => onChangeMarginNote(e.target.value)}
                placeholder="Record student names, pacing reminders, or custom tweaks for this lesson..."
                className="w-full rounded-xl border p-3 text-sm focus:outline-none"
                style={{
                  background: 'var(--input-bg)',
                  borderColor: 'var(--hairline)',
                  color: 'var(--ink)',
                }}
              />
            </div>

            {hasNote && (
              <div className="hidden print:block rounded border border-neutral-400 p-3 text-sm text-neutral-900">
                <div className="text-[11px] font-bold mb-1">Professor&apos;s Margin Notes</div>
                <p className="whitespace-pre-wrap">{marginNote}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
