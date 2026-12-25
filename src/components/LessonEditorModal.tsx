import { useDialogFocus } from '../hooks/useDialogFocus';
import { useState, useEffect, useRef, useCallback } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import type {
  CorePoint,
  FlattenedLesson,
  LessonPlan,
  MeCommand,
  QAItem,
  SubjectCurriculum,
  SubjectId,
  YearBandKey,
} from '../types/curriculum';

export type LessonEditorMode = 'create' | 'remix' | 'edit';

export interface LessonEditorResult {
  lesson: LessonPlan;
  subjectId: SubjectId;
  yearKey: YearBandKey;
  isExistingBuiltin: boolean;
  createdAt?: number;
  keepOpen?: boolean;
}

interface LessonEditorModalProps {
  isOpen: boolean;
  mode: LessonEditorMode;
  curriculum: SubjectCurriculum[];
  yearLabels: Record<YearBandKey, string>;
  defaultSubjectId: SubjectId;
  defaultYearKey: YearBandKey;
  sourceLesson?: FlattenedLesson | null;
  onClose: () => void;
  onSave: (result: LessonEditorResult) => void;
}

type EditorTab = 'basics' | 'opening' | 'core' | 'practice' | 'closing';

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'basics', label: '1. Basics' },
  { id: 'opening', label: '2. Opening (0–2m)' },
  { id: 'core', label: '3. Core Lore (2–5:30)' },
  { id: 'practice', label: '4. Practice (5:30–8:30)' },
  { id: 'closing', label: '5. Closing (8:30–10m)' },
];

interface DraftState {
  id: string;
  subjectId: SubjectId;
  yearKey: YearBandKey;
  title: string;
  canon: string;
  openingMes: MeCommand[];
  hook: string;
  context: string;
  warmupQuestion: string;
  warmupAnswer: string;
  coreMes: MeCommand[];
  corePoints: CorePoint[];
  pitfallMistake: string;
  pitfallCorrection: string;
  practiceMes: MeCommand[];
  activityTitle: string;
  setup: string;
  steps: string[];
  stretchChallenge: string;
  closingMes: MeCommand[];
  reviewQA: QAItem[];
  homework: string;
  takeaway: string;
  createdAt?: number;
}

function buildInitialDraft(
  mode: LessonEditorMode,
  defaultSubjectId: SubjectId,
  defaultYearKey: YearBandKey,
  sourceLesson?: FlattenedLesson | null
): DraftState {
  if ((mode === 'edit' || mode === 'remix') && sourceLesson) {
    return {
      id:
        mode === 'edit'
          ? sourceLesson.id
          : `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      subjectId: sourceLesson.subjectId,
      yearKey: sourceLesson.yearKey,
      title: mode === 'remix' ? `${sourceLesson.title} (Custom)` : sourceLesson.title,
      canon: sourceLesson.canon,
      openingMes: sourceLesson.opening.meCommands.map((m) => ({ ...m })),
      hook: sourceLesson.opening.hook,
      context: sourceLesson.opening.context,
      warmupQuestion: sourceLesson.opening.warmupPrompt.question,
      warmupAnswer: sourceLesson.opening.warmupPrompt.answer,
      coreMes: sourceLesson.core.meCommands.map((m) => ({ ...m })),
      corePoints: sourceLesson.core.points.map((p) => ({ ...p })),
      pitfallMistake: sourceLesson.core.pitfall.mistake,
      pitfallCorrection: sourceLesson.core.pitfall.correction,
      practiceMes: sourceLesson.practice.meCommands.map((m) => ({ ...m })),
      activityTitle: sourceLesson.practice.activityTitle,
      setup: sourceLesson.practice.setup,
      steps: [...sourceLesson.practice.steps],
      stretchChallenge: sourceLesson.practice.stretchChallenge,
      closingMes: sourceLesson.closing.meCommands.map((m) => ({ ...m })),
      reviewQA: sourceLesson.closing.reviewQA.map((q) => ({ ...q })),
      homework: sourceLesson.closing.homework,
      takeaway: sourceLesson.closing.takeaway,
      createdAt: mode === 'edit' ? sourceLesson.createdAt : undefined,
    };
  }

  return {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    subjectId: defaultSubjectId,
    yearKey: defaultYearKey,
    title: '',
    canon: '',
    openingMes: [{ label: 'Opening Action', command: '/me ' }],
    hook: '',
    context: '',
    warmupQuestion: '',
    warmupAnswer: '',
    coreMes: [{ label: 'Demonstrate Concept', command: '/me ' }],
    corePoints: [
      { heading: '', detail: '' },
      { heading: '', detail: '' },
    ],
    pitfallMistake: '',
    pitfallCorrection: '',
    practiceMes: [
      { label: 'Model Drill', command: '/me ' },
      { label: 'Circulate Room', command: '/me ' },
    ],
    activityTitle: '',
    setup: '',
    steps: ['', '', ''],
    stretchChallenge: '',
    closingMes: [{ label: 'Dismiss Class', command: '/me ' }],
    reviewQA: [
      { question: '', answer: '' },
      { question: '', answer: '' },
    ],
    homework: '',
    takeaway: '',
  };
}

function fixMeCommandText(raw: string): string {
  const trimmed = raw.trim();
  let body = trimmed.replace(/^\/me\s+/i, '');
  if (body.length > 0) {
    body = body[0].toLowerCase() + body.slice(1);
  }
  return `/me ${body}`;
}

function isValidMeCommand(cmd: string): boolean {
  return /^\/me [a-z]/.test(cmd) && cmd.length <= 180;
}

const EDITOR_DRAFTS_STORAGE_KEY = 'clr_hogwarts_editor_drafts_v1';
const VALID_TABS: EditorTab[] = ['basics', 'opening', 'core', 'practice', 'closing'];

interface SavedEditorDraftEntry {
  draft: DraftState;
  activeTab: EditorTab;
  updatedAt: number;
}

function getInitialDraftKey(
  mode: LessonEditorMode,
  sourceLesson?: FlattenedLesson | null
): string {
  if (mode === 'create') return 'new';
  return `${mode}:${sourceLesson?.id ?? 'unknown'}`;
}

function serializeDraft(d: DraftState): string {
  return JSON.stringify({
    subjectId: d.subjectId,
    yearKey: d.yearKey,
    title: d.title,
    canon: d.canon,
    openingMes: d.openingMes,
    hook: d.hook,
    context: d.context,
    warmupQuestion: d.warmupQuestion,
    warmupAnswer: d.warmupAnswer,
    coreMes: d.coreMes,
    corePoints: d.corePoints,
    pitfallMistake: d.pitfallMistake,
    pitfallCorrection: d.pitfallCorrection,
    practiceMes: d.practiceMes,
    activityTitle: d.activityTitle,
    setup: d.setup,
    steps: d.steps,
    stretchChallenge: d.stretchChallenge,
    closingMes: d.closingMes,
    reviewQA: d.reviewQA,
    homework: d.homework,
    takeaway: d.takeaway,
  });
}

function readSavedDraftMap(): Record<string, SavedEditorDraftEntry> {
  try {
    const raw = window.localStorage.getItem(EDITOR_DRAFTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, SavedEditorDraftEntry>;
  } catch {
    return {};
  }
}

function readSavedDraft(key: string): SavedEditorDraftEntry | null {
  try {
    const entry = readSavedDraftMap()[key];
    if (
      !entry ||
      typeof entry !== 'object' ||
      !entry.draft ||
      typeof entry.draft !== 'object' ||
      typeof entry.updatedAt !== 'number'
    ) {
      return null;
    }
    return entry;
  } catch {
    return null;
  }
}

function writeSavedDraft(key: string, entry: SavedEditorDraftEntry): void {
  try {
    const map = readSavedDraftMap();
    map[key] = entry;
    window.localStorage.setItem(EDITOR_DRAFTS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or serialization issues silently
  }
}

function clearSavedDraft(...keys: string[]): void {
  try {
    const map = readSavedDraftMap();
    let changed = false;
    for (const key of keys) {
      if (key && key in map) {
        delete map[key];
        changed = true;
      }
    }
    if (!changed) return;
    if (Object.keys(map).length === 0) {
      window.localStorage.removeItem(EDITOR_DRAFTS_STORAGE_KEY);
    } else {
      window.localStorage.setItem(EDITOR_DRAFTS_STORAGE_KEY, JSON.stringify(map));
    }
  } catch {
    // Ignore storage errors silently
  }
}

function hasCustomMeContent(list: MeCommand[]): boolean {
  return list.some((m) => {
    const cmd = m.command.trim().toLowerCase();
    return cmd.length > 0 && cmd !== '/me';
  });
}

function normalizeSavedMes(list: MeCommand[]): MeCommand[] {
  return list
    .filter((m) => {
      const cmd = m.command.trim();
      return cmd.length > 0 && cmd.toLowerCase() !== '/me';
    })
    .map((m) => {
      const trimmed = m.command.trim();
      const command = /^\/me\s+/i.test(trimmed) ? trimmed : `/me ${trimmed}`;
      return {
        label: m.label.trim() || 'Class Action',
        command,
      };
    });
}

function formatShortTime(ts: number): string {
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function LessonEditorModal({
  isOpen,
  mode,
  curriculum,
  yearLabels,
  defaultSubjectId,
  defaultYearKey,
  sourceLesson,
  onClose,
  onSave,
}: LessonEditorModalProps) {
  const dialogRef = useDialogFocus(isOpen);
  const [activeTab, setActiveTab] = useState<EditorTab>('basics');
  const [draft, setDraft] = useState<DraftState>(() =>
    buildInitialDraft(mode, defaultSubjectId, defaultYearKey, sourceLesson)
  );
  const [baselineJson, setBaselineJson] = useState<string>(() =>
    serializeDraft(buildInitialDraft(mode, defaultSubjectId, defaultYearKey, sourceLesson))
  );
  const [persistedAsEditId, setPersistedAsEditId] = useState<string | null>(null);
  const [restoredAt, setRestoredAt] = useState<number | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);
  const [confirmClose, setConfirmClose] = useState(false);
  const [backdropHint, setBackdropHint] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const prevOpenRef = useRef(false);
  const backdropTimerRef = useRef<number | null>(null);

  const initialDraftKey = getInitialDraftKey(mode, sourceLesson);
  const effectiveDraftKey = persistedAsEditId ? `edit:${persistedAsEditId}` : initialDraftKey;
  const isDirty = serializeDraft(draft) !== baselineJson;

  useEffect(() => {
    const justOpened = isOpen && !prevOpenRef.current;
    prevOpenRef.current = isOpen;
    if (!justOpened) return;

    const base = buildInitialDraft(mode, defaultSubjectId, defaultYearKey, sourceLesson);
    const baseJson = serializeDraft(base);
    setBaselineJson(baseJson);
    setPersistedAsEditId(null);
    setLastSavedAt(null);
    setConfirmClose(false);
    setBackdropHint(false);
    setErrors([]);

    const saved = readSavedDraft(initialDraftKey);
    if (saved && serializeDraft(saved.draft) !== baseJson) {
      setDraft({ ...base, ...saved.draft });
      setActiveTab(VALID_TABS.includes(saved.activeTab) ? saved.activeTab : 'basics');
      setRestoredAt(saved.updatedAt);
    } else {
      if (saved) clearSavedDraft(initialDraftKey);
      setDraft(base);
      setActiveTab('basics');
      setRestoredAt(null);
    }
  }, [isOpen, mode, defaultSubjectId, defaultYearKey, sourceLesson, initialDraftKey]);

  useEffect(() => {
    if (!isOpen || !isDirty) return;
    const timer = window.setTimeout(() => {
      writeSavedDraft(effectiveDraftKey, {
        draft,
        activeTab,
        updatedAt: Date.now(),
      });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [isOpen, isDirty, draft, activeTab, effectiveDraftKey]);

  useEffect(() => {
    if (!isOpen || !isDirty) return;
    const flush = () => {
      writeSavedDraft(effectiveDraftKey, {
        draft,
        activeTab,
        updatedAt: Date.now(),
      });
    };
    window.addEventListener('beforeunload', flush);
    return () => window.removeEventListener('beforeunload', flush);
  }, [isOpen, isDirty, draft, activeTab, effectiveDraftKey]);

  useEffect(() => {
    return () => {
      if (backdropTimerRef.current) window.clearTimeout(backdropTimerRef.current);
    };
  }, []);

  const requestClose = useCallback(() => {
    if (!isDirty) {
      onClose();
      return;
    }
    setConfirmClose(true);
  }, [isDirty, onClose]);

  const handleSave = useCallback(
    (keepOpen: boolean) => {
      const errs: string[] = [];
      if (!draft.title.trim()) {
        errs.push('Lesson Title is required (Basics tab).');
      }

      if (errs.length > 0) {
        setErrors(errs);
        setActiveTab('basics');
        setConfirmClose(false);
        return;
      }

      const now = Date.now();
      const resolvedCreatedAt = draft.createdAt ?? now;
      const isExistingBuiltin = mode === 'edit' && !sourceLesson?.isCustom;

      const lesson: LessonPlan = {
        id: draft.id,
        title: draft.title.trim(),
        canon: draft.canon.trim(),
        opening: {
          meCommands: normalizeSavedMes(draft.openingMes),
          hook: draft.hook.trim(),
          context: draft.context.trim(),
          warmupPrompt: {
            question: draft.warmupQuestion.trim(),
            answer: draft.warmupAnswer.trim(),
          },
        },
        core: {
          meCommands: normalizeSavedMes(draft.coreMes),
          points: draft.corePoints
            .filter((p) => p.heading.trim() || p.detail.trim())
            .map((p) => ({ heading: p.heading.trim(), detail: p.detail.trim() })),
          pitfall: {
            mistake: draft.pitfallMistake.trim(),
            correction: draft.pitfallCorrection.trim(),
          },
        },
        practice: {
          meCommands: normalizeSavedMes(draft.practiceMes),
          activityTitle: draft.activityTitle.trim(),
          setup: draft.setup.trim(),
          steps: draft.steps.map((s) => s.trim()).filter(Boolean),
          stretchChallenge: draft.stretchChallenge.trim(),
        },
        closing: {
          meCommands: normalizeSavedMes(draft.closingMes),
          reviewQA: draft.reviewQA
            .filter((q) => q.question.trim() || q.answer.trim())
            .map((q) => ({ question: q.question.trim(), answer: q.answer.trim() })),
          homework: draft.homework.trim(),
          takeaway: draft.takeaway.trim(),
        },
      };

      clearSavedDraft(initialDraftKey, effectiveDraftKey, `edit:${draft.id}`);

      onSave({
        lesson,
        subjectId: draft.subjectId,
        yearKey: draft.yearKey,
        isExistingBuiltin,
        createdAt: resolvedCreatedAt,
        keepOpen,
      });

      if (keepOpen) {
        const nextDraft = draft.createdAt ? draft : { ...draft, createdAt: resolvedCreatedAt };
        if (nextDraft !== draft) {
          setDraft(nextDraft);
        }
        setBaselineJson(serializeDraft(nextDraft));
        if (mode !== 'edit') {
          setPersistedAsEditId(draft.id);
        }
        setLastSavedAt(now);
        setRestoredAt(null);
        setConfirmClose(false);
        setBackdropHint(false);
        setErrors([]);
      }
    },
    [draft, mode, sourceLesson, initialDraftKey, effectiveDraftKey, onSave]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        e.stopPropagation();
        handleSave(true);
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        if (confirmClose) {
          setConfirmClose(false);
        } else {
          requestClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, confirmClose, handleSave, requestClose]);

  if (!isOpen) return null;

  const handleDiscardDraft = () => {
    clearSavedDraft(initialDraftKey, effectiveDraftKey);
    const fresh = buildInitialDraft(mode, defaultSubjectId, defaultYearKey, sourceLesson);
    setDraft(fresh);
    setBaselineJson(serializeDraft(fresh));
    setRestoredAt(null);
    setConfirmClose(false);
    setErrors([]);
  };

  const triggerBackdropHint = () => {
    setBackdropHint(true);
    if (backdropTimerRef.current) window.clearTimeout(backdropTimerRef.current);
    backdropTimerRef.current = window.setTimeout(() => setBackdropHint(false), 3000);
  };

  const tabHasContent: Record<EditorTab, boolean> = {
    basics: Boolean(draft.title.trim() || draft.canon.trim()),
    opening: Boolean(
      hasCustomMeContent(draft.openingMes) ||
        draft.hook.trim() ||
        draft.context.trim() ||
        draft.warmupQuestion.trim() ||
        draft.warmupAnswer.trim()
    ),
    core: Boolean(
      hasCustomMeContent(draft.coreMes) ||
        draft.corePoints.some((p) => p.heading.trim() || p.detail.trim()) ||
        draft.pitfallMistake.trim() ||
        draft.pitfallCorrection.trim()
    ),
    practice: Boolean(
      hasCustomMeContent(draft.practiceMes) ||
        draft.activityTitle.trim() ||
        draft.setup.trim() ||
        draft.steps.some((s) => s.trim()) ||
        draft.stretchChallenge.trim()
    ),
    closing: Boolean(
      hasCustomMeContent(draft.closingMes) ||
        draft.reviewQA.some((q) => q.question.trim() || q.answer.trim()) ||
        draft.homework.trim() ||
        draft.takeaway.trim()
    ),
  };

  const renderMeEditor = (
    list: MeCommand[],
    onChange: (next: MeCommand[]) => void,
    minCount: number,
    phaseName: string
  ) => (
    <div
      className="space-y-2.5 rounded-xl p-3.5 border"
      style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold" style={{ color: 'var(--accent-ink)' }}>
          {phaseName} /me Commands
        </span>
        <button
          type="button"
          onClick={() => onChange([...list, { label: 'Class Action', command: '/me ' }])}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors"
          style={{
            background: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
            color: 'var(--accent-ink)',
          }}
        >
          <Plus className="w-3 h-3" /> Add /me
        </button>
      </div>

      {list.length === 0 ? (
        <p className="text-xs italic py-1" style={{ color: 'var(--ink-subtle)' }}>
          None added yet — optional.
        </p>
      ) : (
        list.map((item, idx) => {
          const valid = isValidMeCommand(item.command);
          const len = item.command.length;
          return (
            <div
              key={idx}
              className="space-y-2 rounded-xl p-2.5 border"
              style={{ background: 'var(--me-bg)', borderColor: 'var(--hairline)' }}
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => {
                    const next = [...list];
                    next[idx] = { ...item, label: e.target.value };
                    onChange(next);
                  }}
                  placeholder="Action label (e.g. Tap Lectern)"
                  className="flex-1 rounded-lg px-2.5 py-1 text-xs border focus:outline-none"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--hairline)',
                    color: 'var(--ink)',
                  }}
                />
                <span
                  className="font-mono-cmd text-[10px] px-1.5 py-0.5 rounded border tabular-nums"
                  style={
                    len > 180
                      ? { borderColor: 'rgba(239,68,68,0.45)', color: '#f87171', background: 'var(--pitfall-bg)' }
                      : valid
                      ? { borderColor: 'var(--me-copied-border)', color: 'var(--me-copied-ink)', background: 'var(--me-copied-bg)' }
                      : { borderColor: 'var(--hairline)', color: 'var(--ink-muted)', background: 'var(--surface-subtle)' }
                  }
                >
                  {len}/180
                </span>
                {!valid && (
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...list];
                      next[idx] = { ...item, command: fixMeCommandText(item.command) };
                      onChange(next);
                    }}
                    title="Auto-prefix '/me ' with lowercase verb"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-medium border"
                    style={{
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent-ink)',
                      background: 'var(--accent-soft)',
                    }}
                  >
                    <Wand2 className="w-2.5 h-2.5" /> Fix
                  </button>
                )}
                {list.length > minCount && (
                  <button
                    type="button"
                    onClick={() => onChange(list.filter((_, i) => i !== idx))}
                    className="p-1 opacity-75 hover:opacity-100"
                    style={{ color: 'var(--danger-ink)' }}
                    aria-label="Remove /me command"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <input
                type="text"
                value={item.command}
                onChange={(e) => {
                  const next = [...list];
                  next[idx] = { ...item, command: e.target.value };
                  onChange(next);
                }}
                placeholder="/me taps the chalk sharply against the slate..."
                className="w-full font-mono-cmd rounded-lg px-2.5 py-1.5 text-xs border focus:outline-none"
                style={{
                  background: 'var(--input-bg)',
                  borderColor: 'var(--hairline)',
                  color: 'var(--me-ink)',
                }}
              />
              {!valid && item.command.trim() !== '/me' && (
                <p className="text-[11px]" style={{ color: 'var(--accent-ink)' }}>
                  Tip: RP servers usually prefer <code className="font-mono-cmd">/me </code> + lowercase verb and ≤ 180 chars.
                </p>
              )}
            </div>
          );
        })
      )}
    </div>
  );

  const isEditingBuiltin = mode === 'edit' && !sourceLesson?.isCustom;
  const titleText =
    mode === 'edit'
      ? isEditingBuiltin
        ? 'Edit Lesson'
        : 'Edit Custom Lesson'
      : mode === 'remix'
      ? 'Duplicate & Customize Lesson'
      : 'Create Custom 10-Min Lesson';

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) triggerBackdropHint();
      }}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={titleText}
    >
      <div
        className="apple-popover w-full max-w-3xl max-h-[90vh] rounded-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-ink)' }} />
            <h2 className="text-[15px] font-semibold truncate" style={{ color: 'var(--ink)' }}>
              {titleText}
            </h2>
            {isDirty && (
              <span
                className="text-[11px] font-medium px-2 py-0.5 rounded-full shrink-0"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
              >
                Unsaved draft
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={requestClose}
            className="apple-icon-btn w-8 h-8 shrink-0"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 5 Tabs */}
        <div
          className="px-5 py-2.5 border-b shrink-0 overflow-x-auto"
          style={{ borderColor: 'var(--hairline)', background: 'var(--surface-subtle)' }}
        >
          <div className="apple-segmented">
            {TABS.map((t) => {
              const active = activeTab === t.id;
              const filled = tabHasContent[t.id];
              return (
                <button
                  key={t.id}
                  type="button"
                  data-active={active}
                  onClick={() => setActiveTab(t.id)}
                  className="apple-segmented-item px-3 py-1.5 text-xs whitespace-nowrap inline-flex items-center gap-1.5"
                >
                  <span>{t.label}</span>
                  {filled && (
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: active ? 'var(--ink)' : 'var(--accent-ink)' }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm" style={{ color: 'var(--ink)' }}>
          {restoredAt !== null && (
            <div
              className="rounded-xl px-3.5 py-2.5 border text-xs flex flex-wrap items-center justify-between gap-2"
              style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)', color: 'var(--ink)' }}
            >
              <span>
                Restored your unfinished draft from {formatShortTime(restoredAt)}.
              </span>
              <button
                type="button"
                onClick={handleDiscardDraft}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border folio-hover"
                style={{
                  background: 'var(--surface-elevated)',
                  borderColor: 'var(--hairline-strong)',
                  color: 'var(--danger-ink)',
                }}
              >
                <RotateCcw className="w-3 h-3" />
                <span>Discard Draft</span>
              </button>
            </div>
          )}

          {errors.length > 0 && (
            <div
              className="rounded-xl p-3 border text-xs space-y-1"
              style={{ background: 'var(--pitfall-bg)', borderColor: 'var(--pitfall-border)', color: 'var(--ink)' }}
            >
              <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--danger-ink)' }}>
                <AlertCircle className="w-4 h-4" /> Fix before saving:
              </div>
              <ul className="list-disc pl-5 space-y-0.5">
                {errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'basics' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Subject</span>
                  <select
                    value={draft.subjectId}
                    onChange={(e) => setDraft({ ...draft, subjectId: e.target.value as SubjectId })}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                  >
                    {curriculum.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Year Band</span>
                  <select
                    value={draft.yearKey}
                    onChange={(e) => setDraft({ ...draft, yearKey: e.target.value as YearBandKey })}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                  >
                    {(['y12', 'y34', 'y57'] as YearBandKey[]).map((yk) => (
                      <option key={yk} value={yk}>
                        {yearLabels[yk]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Lesson Title</span>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  placeholder="e.g. Patronus Focus Drills for Castle Guards"
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Canon Lore Anchor <span className="opacity-70">(optional)</span>
                </span>
                <input
                  type="text"
                  value={draft.canon}
                  onChange={(e) => setDraft({ ...draft, canon: e.target.value })}
                  placeholder="e.g. Standard Book of Spells · Hogwarts RP Practical"
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>

              <p
                className="text-xs rounded-xl px-3.5 py-2.5 border"
                style={{
                  background: 'var(--surface-subtle)',
                  borderColor: 'var(--hairline)',
                  color: 'var(--ink-muted)',
                }}
              >
                Only a <strong style={{ color: 'var(--ink)' }}>Lesson Title</strong> is required to save. Leave any other tabs or sections blank and come back to finish them anytime — your edits also autosave as a local draft while typing.
              </p>
            </div>
          )}

          {activeTab === 'opening' && (
            <div className="space-y-4">
              {renderMeEditor(
                draft.openingMes,
                (next) => setDraft({ ...draft, openingMes: next }),
                0,
                'Opening'
              )}

              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Opening Hook (Spoken)</span>
                <textarea
                  rows={3}
                  value={draft.hook}
                  onChange={(e) => setDraft({ ...draft, hook: e.target.value })}
                  placeholder="2–3 vivid sentences to open class..."
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Class Framing (Context)</span>
                <textarea
                  rows={2}
                  value={draft.context}
                  onChange={(e) => setDraft({ ...draft, context: e.target.value })}
                  placeholder="Why this matters for this year group..."
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Warm-Up Question</span>
                  <input
                    type="text"
                    value={draft.warmupQuestion}
                    onChange={(e) => setDraft({ ...draft, warmupQuestion: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Expected Answer</span>
                  <input
                    type="text"
                    value={draft.warmupAnswer}
                    onChange={(e) => setDraft({ ...draft, warmupAnswer: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                  />
                </label>
              </div>
            </div>
          )}

          {activeTab === 'core' && (
            <div className="space-y-4">
              {renderMeEditor(
                draft.coreMes,
                (next) => setDraft({ ...draft, coreMes: next }),
                0,
                'Core Lore'
              )}

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Core Lore Points
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({ ...draft, corePoints: [...draft.corePoints, { heading: '', detail: '' }] })
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border"
                    style={{
                      background: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    <Plus className="w-3 h-3" /> Add Point
                  </button>
                </div>

                {draft.corePoints.length === 0 ? (
                  <p className="text-xs italic py-1" style={{ color: 'var(--ink-subtle)' }}>
                    None added yet — optional.
                  </p>
                ) : (
                  draft.corePoints.map((pt, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl p-3 border space-y-2"
                      style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={pt.heading}
                          onChange={(e) => {
                            const next = [...draft.corePoints];
                            next[idx] = { ...pt, heading: e.target.value };
                            setDraft({ ...draft, corePoints: next });
                          }}
                          placeholder={`Point ${idx + 1} Heading (2–5 words)`}
                          className="flex-1 border rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none"
                          style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              corePoints: draft.corePoints.filter((_, i) => i !== idx),
                            })
                          }
                          aria-label={`Remove core point ${idx + 1}`}
                          className="p-1 opacity-75 hover:opacity-100"
                          style={{ color: 'var(--danger-ink)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={pt.detail}
                        onChange={(e) => {
                          const next = [...draft.corePoints];
                          next[idx] = { ...pt, detail: e.target.value };
                          setDraft({ ...draft, corePoints: next });
                        }}
                        placeholder="Lore details, casting nuance, or historical facts..."
                        className="w-full border rounded-lg px-2.5 py-1.5 text-xs focus:outline-none"
                        style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                      />
                    </div>
                  ))
                )}
              </div>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl p-3 border"
                style={{ background: 'var(--pitfall-bg)', borderColor: 'var(--pitfall-border)' }}
              >
                <label className="block space-y-1">
                  <span className="text-xs font-semibold" style={{ color: 'var(--danger-ink)' }}>Common Pitfall (Mistake)</span>
                  <textarea
                    rows={2}
                    value={draft.pitfallMistake}
                    onChange={(e) => setDraft({ ...draft, pitfallMistake: e.target.value })}
                    className="w-full border rounded-lg px-2.5 py-1.5 text-xs focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-emerald-500">Correction (Fix)</span>
                  <textarea
                    rows={2}
                    value={draft.pitfallCorrection}
                    onChange={(e) => setDraft({ ...draft, pitfallCorrection: e.target.value })}
                    className="w-full border rounded-lg px-2.5 py-1.5 text-xs focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                  />
                </label>
              </div>
            </div>
          )}

          {activeTab === 'practice' && (
            <div className="space-y-4">
              {renderMeEditor(
                draft.practiceMes,
                (next) => setDraft({ ...draft, practiceMes: next }),
                0,
                'Practical Drill'
              )}

              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Activity Title</span>
                <input
                  type="text"
                  value={draft.activityTitle}
                  onChange={(e) => setDraft({ ...draft, activityTitle: e.target.value })}
                  placeholder="e.g. Paired Shield Stance Drill"
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Activity Setup</span>
                <textarea
                  rows={2}
                  value={draft.setup}
                  onChange={(e) => setDraft({ ...draft, setup: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Practice Steps</span>
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, steps: [...draft.steps, ''] })}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border"
                    style={{
                      background: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    <Plus className="w-3 h-3" /> Add Step
                  </button>
                </div>
                {draft.steps.length === 0 ? (
                  <p className="text-xs italic py-1" style={{ color: 'var(--ink-subtle)' }}>
                    None added yet — optional.
                  </p>
                ) : (
                  draft.steps.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-xs w-12 shrink-0 tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
                        Step {idx + 1}
                      </span>
                      <input
                        type="text"
                        value={step}
                        onChange={(e) => {
                          const next = [...draft.steps];
                          next[idx] = e.target.value;
                          setDraft({ ...draft, steps: next });
                        }}
                        className="flex-1 border rounded-lg px-3 py-1.5 text-xs focus:outline-none"
                        style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                      />
                      <button
                        type="button"
                        onClick={() => setDraft({ ...draft, steps: draft.steps.filter((_, i) => i !== idx) })}
                        aria-label={`Remove practice step ${idx + 1}`}
                        className="p-1 opacity-75 hover:opacity-100"
                        style={{ color: 'var(--danger-ink)' }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Stretch Challenge</span>
                <input
                  type="text"
                  value={draft.stretchChallenge}
                  onChange={(e) => setDraft({ ...draft, stretchChallenge: e.target.value })}
                  placeholder="Optional challenge for advanced students..."
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>
            </div>
          )}

          {activeTab === 'closing' && (
            <div className="space-y-4">
              {renderMeEditor(
                draft.closingMes,
                (next) => setDraft({ ...draft, closingMes: next }),
                0,
                'Closing & Dismissal'
              )}

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Review Q&amp;A</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({ ...draft, reviewQA: [...draft.reviewQA, { question: '', answer: '' }] })
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border"
                    style={{
                      background: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    <Plus className="w-3 h-3" /> Add Q&amp;A
                  </button>
                </div>

                {draft.reviewQA.length === 0 ? (
                  <p className="text-xs italic py-1" style={{ color: 'var(--ink-subtle)' }}>
                    None added yet — optional.
                  </p>
                ) : (
                  draft.reviewQA.map((qa, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl p-3 border space-y-2"
                      style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                          Question {idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({ ...draft, reviewQA: draft.reviewQA.filter((_, i) => i !== idx) })
                          }
                          aria-label={`Remove review question ${idx + 1}`}
                          className="p-1 opacity-75 hover:opacity-100"
                          style={{ color: 'var(--danger-ink)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={qa.question}
                        onChange={(e) => {
                          const next = [...draft.reviewQA];
                          next[idx] = { ...qa, question: e.target.value };
                          setDraft({ ...draft, reviewQA: next });
                        }}
                        placeholder="Question..."
                        className="w-full border rounded-lg px-2.5 py-1.5 text-xs focus:outline-none"
                        style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                      />
                      <input
                        type="text"
                        value={qa.answer}
                        onChange={(e) => {
                          const next = [...draft.reviewQA];
                          next[idx] = { ...qa, answer: e.target.value };
                          setDraft({ ...draft, reviewQA: next });
                        }}
                        placeholder="Expected answer..."
                        className="w-full border rounded-lg px-2.5 py-1.5 text-xs focus:outline-none"
                        style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                      />
                    </div>
                  ))
                )}
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Homework Assignment</span>
                <input
                  type="text"
                  value={draft.homework}
                  onChange={(e) => setDraft({ ...draft, homework: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Key Takeaway</span>
                <input
                  type="text"
                  value={draft.takeaway}
                  onChange={(e) => setDraft({ ...draft, takeaway: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>
            </div>
          )}
        </div>

        {confirmClose && (
          <div
            className="px-5 py-3 border-t flex flex-wrap items-center justify-between gap-2.5 shrink-0 text-xs"
            style={{
              background: 'var(--pitfall-bg)',
              borderColor: 'var(--pitfall-border)',
              color: 'var(--ink)',
            }}
          >
            <span className="font-medium">
              You have unsaved changes. Save your progress before closing?
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  clearSavedDraft(initialDraftKey, effectiveDraftKey);
                  setConfirmClose(false);
                  onClose();
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border folio-hover"
                style={{
                  borderColor: 'var(--danger-border)',
                  color: 'var(--danger-ink)',
                  background: 'var(--surface-elevated)',
                }}
              >
                Discard Changes
              </button>
              <button
                type="button"
                onClick={() => setConfirmClose(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border folio-hover"
                style={{
                  borderColor: 'var(--hairline-strong)',
                  color: 'var(--ink)',
                  background: 'var(--surface-elevated)',
                }}
              >
                Keep Editing
              </button>
              <button
                type="button"
                onClick={() => handleSave(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs folio-cta"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Save &amp; Close</span>
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div
          className="px-5 py-3 border-t flex flex-wrap items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--hairline)', background: 'var(--surface-subtle)' }}
        >
          <span className="text-xs" style={{ color: backdropHint ? 'var(--accent-ink)' : 'var(--ink-subtle)' }}>
            {backdropHint
              ? 'Click Save Progress, Save & Close, or Cancel to exit safely.'
              : lastSavedAt && !isDirty
              ? `Saved at ${formatShortTime(lastSavedAt)} · Ready to keep editing or close`
              : isDirty
              ? 'Draft autosaved locally · Ctrl+S saves anytime'
              : isEditingBuiltin
              ? 'Edits save locally over the built-in lesson; revert to default anytime.'
              : 'Saved locally & synced to folio-data.json'}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={requestClose}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium border folio-hover"
              style={{ borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => handleSave(true)}
              title="Save your progress now and keep editing (Ctrl+S)"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border folio-hover"
              style={{
                background: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent-ink)',
              }}
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Progress</span>
            </button>
            <button
              type="button"
              onClick={() => handleSave(false)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs folio-cta"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Save &amp; Close</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
