import { useState } from 'react';
import { Award, BookOpenCheck, Download, Trash2, X } from 'lucide-react';
import type {
  ClassLogEntry,
  FlattenedLesson,
  SubjectCurriculum,
  SubjectId,
} from '../types/curriculum';
import { SubjectIcon } from './SubjectIcon';

interface TermLogbookModalProps {
  isOpen: boolean;
  curriculum: SubjectCurriculum[];
  allLessons: FlattenedLesson[];
  taughtIds: Set<string>;
  taughtCounts: Record<string, number>;
  logbook: ClassLogEntry[];
  onSelectSubject: (id: SubjectId) => void;
  onCorrectAttendance: (entryId: string, studentId: string, status: 'present' | 'absent') => void;
  onUpdateLogNote: (entryId: string, notes: string) => void;
  onDeleteLogEntry: (entryId: string) => void;
  onClearLogbook: () => void;
  onClose: () => void;
}

export function TermLogbookModal({
  isOpen,
  curriculum,
  allLessons,
  taughtIds,
  taughtCounts,
  logbook,
  onSelectSubject,
  onCorrectAttendance,
  onUpdateLogNote,
  onDeleteLogEntry,
  onClearLogbook,
  onClose,
}: TermLogbookModalProps) {
  const [tab, setTab] = useState<'ledger' | 'logbook'>('ledger');

  if (!isOpen) return null;

  const names = (entry: ClassLogEntry, status: 'present' | 'absent') =>
    entry.attendance?.filter((r) => r.status === status).map((r) => r.name).join(', ') ?? '';

  const exportLog = (format: 'md' | 'csv') => {
    let content = '';
    if (format === 'md') {
      content = [
        '# Hogwarts Professor Term Logbook',
        '',
        ...logbook.map(
          (e) =>
            `- **${new Date(e.taughtAt).toLocaleString()}** · **${e.subjectName}** (${e.yearLabel}) — *${e.lessonTitle}*${
              e.notes.trim() ? `\n  - Notes: ${e.notes.trim()}` : ''
            }${e.attendance?.length ? `\n  - Present: ${names(e, 'present')}\n  - Absent: ${names(e, 'absent')}` : ''}`
        ),
      ].join('\n');
    } else {
      const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
      content = [
        'Date,Subject,Year Band,Lesson,Notes,Present,Absent',
        ...logbook.map((e) =>
          [new Date(e.taughtAt).toISOString(), e.subjectName, e.yearLabel, e.lessonTitle, e.notes, names(e, 'present'), names(e, 'absent')]
            .map(esc)
            .join(',')
        ),
      ].join('\n');
    }

    const blob = new Blob([content], {
      type: format === 'md' ? 'text/markdown;charset=utf-8' : 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hogwarts-term-logbook.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const overallPct = allLessons.length
    ? Math.round((taughtIds.size / allLessons.length) * 100)
    : 0;
  const totalSessions = Object.values(taughtCounts).reduce(
    (sum, n) => sum + (Number.isFinite(n) && n > 0 ? Math.floor(n) : 0),
    0
  );

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mastery Ledger and Term Logbook"
    >
      <div
        className="apple-popover w-full max-w-4xl max-h-[88vh] rounded-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between gap-3"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
            <h2 className="text-[15px] font-semibold" style={{ color: 'var(--ink)' }}>
              Mastery Ledger &amp; Term Logbook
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

        {/* Segmented Control Tabs */}
        <div
          className="px-5 py-2.5 border-b flex items-center justify-between gap-2"
          style={{ borderColor: 'var(--hairline)', background: 'var(--surface-subtle)' }}
        >
          <div className="apple-segmented">
            <button
              type="button"
              data-active={tab === 'ledger'}
              onClick={() => setTab('ledger')}
              className="apple-segmented-item px-3 py-1.5 text-xs tabular-nums"
            >
              12-Subject Mastery ({taughtIds.size}/{allLessons.length} · {overallPct}%
              {totalSessions > taughtIds.size ? ` · ${totalSessions} sessions` : ''})
            </button>
            <button
              type="button"
              data-active={tab === 'logbook'}
              onClick={() => setTab('logbook')}
              className="apple-segmented-item px-3 py-1.5 text-xs tabular-nums"
            >
              Term Logbook ({logbook.length})
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 text-sm" style={{ color: 'var(--ink)' }}>
          {tab === 'ledger' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {curriculum.map((subj) => {
                const subjLessons = allLessons.filter((l) => l.subjectId === subj.id);
                const subjTaught = subjLessons.filter((l) => taughtIds.has(l.id)).length;
                const subjSessions = subjLessons.reduce(
                  (sum, l) => sum + (taughtCounts[l.id] ?? (taughtIds.has(l.id) ? 1 : 0)),
                  0
                );
                const pct = subjLessons.length ? Math.round((subjTaught / subjLessons.length) * 100) : 0;

                const bandCounts = (['y12', 'y34', 'y57'] as const).map((yk) => {
                  const bLessons = subjLessons.filter((l) => l.yearKey === yk);
                  const bDone = bLessons.filter((l) => taughtIds.has(l.id)).length;
                  return { yk, done: bDone, total: bLessons.length };
                });

                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => {
                      onSelectSubject(subj.id);
                      onClose();
                    }}
                    className="text-left rounded-xl p-3.5 border transition-colors space-y-2.5"
                    style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>
                        <span style={{ color: 'var(--accent-ink)' }}>
                          <SubjectIcon subjectId={subj.id} />
                        </span>
                        <span className="truncate">{subj.name}</span>
                      </span>
                      <span className="text-xs font-semibold tabular-nums shrink-0" style={{ color: 'var(--accent-ink)' }}>
                        {subjTaught}/{subjLessons.length}
                        {subjSessions > subjTaught ? ` · ×${subjSessions}` : ''}
                      </span>
                    </div>

                    <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--segmented-bg)' }}>
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, background: 'var(--accent)' }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
                      {bandCounts.map((b) => (
                        <span key={b.yk}>
                          {b.yk === 'y12' ? 'Y1–2' : b.yk === 'y34' ? 'Y3–4' : 'Y5–7'}: {b.done}/{b.total}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Automatically records a dated entry whenever you stamp a lesson&apos;s Wax Seal as Taught.
                </p>
                {logbook.length > 0 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => exportLog('md')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border"
                      style={{ borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                    >
                      <Download className="w-3 h-3" /> Export .md
                    </button>
                    <button
                      type="button"
                      onClick={() => exportLog('csv')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border"
                      style={{ borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                    >
                      <Download className="w-3 h-3" /> Export .csv
                    </button>
                    <button
                      type="button"
                      onClick={onClearLogbook}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border folio-hover"
                      style={{
                        background: 'var(--danger-bg)',
                        borderColor: 'var(--danger-border)',
                        color: 'var(--danger-ink)',
                      }}
                    >
                      <Trash2 className="w-3 h-3" /> Clear
                    </button>
                  </div>
                )}
              </div>

              {logbook.length === 0 ? (
                <div
                  className="rounded-xl p-10 text-center border italic"
                  style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
                >
                  <BookOpenCheck className="w-6 h-6 mx-auto mb-2 opacity-60" />
                  No sessions logged yet. Stamp a lesson&apos;s Wax Seal as Taught to record your first class!
                </div>
              ) : (
                <div className="space-y-2.5">
                  {logbook.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-xl p-3.5 border space-y-2"
                      style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-semibold" style={{ color: 'var(--accent-ink)' }}>
                            {entry.subjectName} · {entry.yearLabel}
                          </span>
                          <span className="text-[11px] ml-2" style={{ color: 'var(--ink-subtle)' }}>
                            {new Date(entry.taughtAt).toLocaleString()}
                          </span>
                          <h4 className="font-cinzel text-sm font-bold mt-0.5" style={{ color: 'var(--ink)' }}>
                            {entry.lessonTitle}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteLogEntry(entry.id)}
                          className="p-1 opacity-75 hover:opacity-100"
                          style={{ color: 'var(--danger-ink)' }}
                          title="Delete log entry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {entry.attendance?.length ? (
                        <div className="text-xs break-words" style={{ color: 'var(--ink-muted)' }}>
                          <p>Present · {names(entry, 'present') || '—'}</p>
                          <p>Absent · {names(entry, 'absent') || '—'}</p>
                          <details className="mt-2">
                            <summary className="cursor-pointer">Correct attendance</summary>
                            {entry.attendance.map((row) => (
                              <label key={row.studentId} className="flex justify-between py-1">
                                {row.name}
                                <select style={{ background: 'var(--input-bg)', color: 'var(--ink)' }}
                                  value={row.status} onChange={({ target }) =>
                                    onCorrectAttendance(entry.id, row.studentId, target.value === 'present' ? 'present' : 'absent')}>
                                  <option value="present">Present</option>
                                  <option value="absent">Absent</option>
                                </select>
                              </label>
                            ))}
                          </details>
                        </div>
                      ) : null}
                      <input
                        type="text"
                        value={entry.notes}
                        onChange={(e) => onUpdateLogNote(entry.id, e.target.value)}
                        placeholder="Add standout student names or RP session notes..."
                        className="w-full rounded-lg border px-2.5 py-1.5 text-xs focus:outline-none"
                        style={{
                          background: 'var(--input-bg)',
                          borderColor: 'var(--hairline)',
                          color: 'var(--ink)',
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
