import { useState, useEffect } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Plus,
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
  const [activeTab, setActiveTab] = useState<EditorTab>('basics');
  const [draft, setDraft] = useState<DraftState>(() =>
    buildInitialDraft(mode, defaultSubjectId, defaultYearKey, sourceLesson)
  );
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      setDraft(buildInitialDraft(mode, defaultSubjectId, defaultYearKey, sourceLesson));
      setActiveTab('basics');
      setErrors([]);
    }
  }, [isOpen, mode, defaultSubjectId, defaultYearKey, sourceLesson]);

  if (!isOpen) return null;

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

      {list.map((item, idx) => {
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
                Must start with <code className="font-mono-cmd">/me </code> + lowercase letter and stay ≤ 180 chars.
              </p>
            )}
          </div>
        );
      })}
    </div>
  );

  const handleSave = () => {
    const errs: string[] = [];
    if (!draft.title.trim()) errs.push('Lesson Title is required (Basics tab).');
    if (!draft.canon.trim()) errs.push('Canon Lore Anchor is required (Basics tab).');
    if (!draft.hook.trim()) errs.push('Opening Hook is required (Opening tab).');
    if (!draft.context.trim()) errs.push('Class Framing is required (Opening tab).');
    if (!draft.warmupQuestion.trim() || !draft.warmupAnswer.trim()) {
      errs.push('Warm-Up Question and Answer are required (Opening tab).');
    }
    if (draft.corePoints.filter((p) => p.heading.trim() && p.detail.trim()).length < 2) {
      errs.push('Add at least 2 complete Core Lore points (Core Lore tab).');
    }
    if (!draft.pitfallMistake.trim() || !draft.pitfallCorrection.trim()) {
      errs.push('Common Pitfall mistake and correction are required (Core Lore tab).');
    }
    if (!draft.activityTitle.trim() || !draft.setup.trim()) {
      errs.push('Activity Title and Setup are required (Practice tab).');
    }
    if (draft.steps.filter((s) => s.trim()).length < 2) {
      errs.push('Provide at least 2 Practice Steps (Practice tab).');
    }
    if (draft.reviewQA.filter((q) => q.question.trim() && q.answer.trim()).length < 1) {
      errs.push('Provide at least 1 Review Q&A item (Closing tab).');
    }
    if (!draft.homework.trim() || !draft.takeaway.trim()) {
      errs.push('Homework and Key Takeaway are required (Closing tab).');
    }

    const allMes = [
      ...draft.openingMes,
      ...draft.coreMes,
      ...draft.practiceMes,
      ...draft.closingMes,
    ];
    allMes.forEach((m, idx) => {
      if (!m.label.trim()) errs.push(`/me #${idx + 1} needs a label.`);
      if (!isValidMeCommand(m.command)) {
        errs.push(`/me #${idx + 1} ("${m.label || 'untitled'}") must start with "/me " + lowercase and be ≤ 180 chars.`);
      }
    });

    if (errs.length > 0) {
      setErrors(errs);
      return;
    }

    const isExistingBuiltin = mode === 'edit' && !sourceLesson?.isCustom;
    const lesson: LessonPlan = {
      id: draft.id,
      title: draft.title.trim(),
      canon: draft.canon.trim(),
      opening: {
        meCommands: draft.openingMes.map((m) => ({ label: m.label.trim(), command: m.command.trim() })),
        hook: draft.hook.trim(),
        context: draft.context.trim(),
        warmupPrompt: {
          question: draft.warmupQuestion.trim(),
          answer: draft.warmupAnswer.trim(),
        },
      },
      core: {
        meCommands: draft.coreMes.map((m) => ({ label: m.label.trim(), command: m.command.trim() })),
        points: draft.corePoints
          .filter((p) => p.heading.trim() && p.detail.trim())
          .map((p) => ({ heading: p.heading.trim(), detail: p.detail.trim() })),
        pitfall: {
          mistake: draft.pitfallMistake.trim(),
          correction: draft.pitfallCorrection.trim(),
        },
      },
      practice: {
        meCommands: draft.practiceMes.map((m) => ({ label: m.label.trim(), command: m.command.trim() })),
        activityTitle: draft.activityTitle.trim(),
        setup: draft.setup.trim(),
        steps: draft.steps.map((s) => s.trim()).filter(Boolean),
        stretchChallenge: draft.stretchChallenge.trim() || 'Challenge confident students to demonstrate silently or explain the underlying magical principle.',
      },
      closing: {
        meCommands: draft.closingMes.map((m) => ({ label: m.label.trim(), command: m.command.trim() })),
        reviewQA: draft.reviewQA
          .filter((q) => q.question.trim() && q.answer.trim())
          .map((q) => ({ question: q.question.trim(), answer: q.answer.trim() })),
        homework: draft.homework.trim(),
        takeaway: draft.takeaway.trim(),
      },
    };

    onSave({
      lesson,
      subjectId: draft.subjectId,
      yearKey: draft.yearKey,
      isExistingBuiltin,
      createdAt: draft.createdAt,
    });
  };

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
      onClick={onClose}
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
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
            <h2 className="text-[15px] font-semibold" style={{ color: 'var(--ink)' }}>
              {titleText}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="apple-icon-btn w-8 h-8"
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
              return (
                <button
                  key={t.id}
                  type="button"
                  data-active={active}
                  onClick={() => setActiveTab(t.id)}
                  className="apple-segmented-item px-3 py-1.5 text-xs whitespace-nowrap"
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm" style={{ color: 'var(--ink)' }}>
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
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>Canon Lore Anchor</span>
                <input
                  type="text"
                  value={draft.canon}
                  onChange={(e) => setDraft({ ...draft, canon: e.target.value })}
                  placeholder="e.g. Standard Book of Spells · Hogwarts RP Practical"
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>
            </div>
          )}

          {activeTab === 'opening' && (
            <div className="space-y-4">
              {renderMeEditor(
                draft.openingMes,
                (next) => setDraft({ ...draft, openingMes: next }),
                1,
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
                1,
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

                {draft.corePoints.map((pt, idx) => (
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
                      {draft.corePoints.length > 2 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              corePoints: draft.corePoints.filter((_, i) => i !== idx),
                            })
                          }
                          className="p-1 opacity-75 hover:opacity-100"
                          style={{ color: 'var(--danger-ink)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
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
                ))}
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
                2,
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
                {draft.steps.map((step, idx) => (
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
                    {draft.steps.length > 2 && (
                      <button
                        type="button"
                        onClick={() => setDraft({ ...draft, steps: draft.steps.filter((_, i) => i !== idx) })}
                        className="p-1 opacity-75 hover:opacity-100"
                        style={{ color: 'var(--danger-ink)' }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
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
                1,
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

                {draft.reviewQA.map((qa, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl p-3 border space-y-2"
                    style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Question {idx + 1}
                      </span>
                      {draft.reviewQA.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({ ...draft, reviewQA: draft.reviewQA.filter((_, i) => i !== idx) })
                          }
                          className="p-1 opacity-75 hover:opacity-100"
                          style={{ color: 'var(--danger-ink)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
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
                ))}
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

        {/* Footer */}
        <div
          className="px-5 py-3 border-t flex items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--hairline)', background: 'var(--surface-subtle)' }}
        >
          <span className="text-xs" style={{ color: 'var(--ink-subtle)' }}>
            {isEditingBuiltin
              ? 'Edits save locally over the built-in lesson; revert to default anytime.'
              : 'Saved locally & synced to folio-data.json'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium border"
              style={{ borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs folio-cta"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{mode === 'edit' ? 'Save Changes' : 'Save Lesson'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
