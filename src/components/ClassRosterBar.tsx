import { useState } from 'react';
import { Plus, Shuffle, Trash2, UserCheck, Users, X } from 'lucide-react';
import type { RosterStudent } from '../types/curriculum';

interface ClassRosterBarProps {
  students: RosterStudent[];
  activeStudentId: string | null;
  onAddStudents: (rawNames: string) => void;
  onCallStudent: (student: RosterStudent) => void;
  onFairPick: () => void;
  onRemoveStudent: (id: string) => void;
  onClearRoster: () => void;
  onClearActive: () => void;
}

export function ClassRosterBar({
  students,
  activeStudentId,
  onAddStudents,
  onCallStudent,
  onFairPick,
  onRemoveStudent,
  onClearRoster,
  onClearActive,
}: ClassRosterBarProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onAddStudents(input);
    setInput('');
  };

  const activeStudent = students.find((s) => s.id === activeStudentId) ?? null;

  return (
    <div
      className="no-print rounded-2xl border p-3 sm:p-3.5 space-y-2.5"
      style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Users className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
          <span className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
            Active Class Roster
          </span>
          <span className="text-[11px] tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
            {students.length} {students.length === 1 ? 'student' : 'students'}
          </span>
          {activeStudent && (
            <span
              className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
            >
              <UserCheck className="w-3 h-3" />
              <span>Called: {activeStudent.name}</span>
              <button
                type="button"
                onClick={onClearActive}
                className="ml-0.5 opacity-75 hover:opacity-100"
                aria-label="Clear active student"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {students.length > 0 && (
            <>
              <button
                type="button"
                onClick={onFairPick}
                title="Randomly call on a student from the least-called group"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs folio-cta"
              >
                <Shuffle className="w-3 h-3" />
                <span>Fair Pick</span>
              </button>
              <button
                type="button"
                onClick={onClearRoster}
                title="Clear roster"
                className="apple-icon-btn p-1.5"
                style={{ color: 'var(--danger-ink)' }}
                aria-label="Clear student roster"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add students (e.g. Aria, Cedric, Luna)..."
          className="flex-1 rounded-lg px-2.5 py-1.5 text-xs border focus:outline-none"
          style={{
            background: 'var(--input-bg)',
            borderColor: 'var(--hairline)',
            color: 'var(--ink)',
          }}
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors"
          style={{
            background: 'var(--surface-elevated)',
            borderColor: 'var(--hairline)',
            color: 'var(--ink)',
          }}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </form>

      {students.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {students.map((st) => {
            const active = st.id === activeStudentId;
            return (
              <div
                key={st.id}
                className="group inline-flex items-center rounded-full border text-xs transition-colors overflow-hidden"
                style={{
                  background: active ? 'var(--accent-soft)' : 'var(--me-bg)',
                  borderColor: active ? 'var(--accent-border)' : 'var(--hairline)',
                  color: active ? 'var(--accent-ink)' : 'var(--ink)',
                }}
              >
                <button
                  type="button"
                  onClick={() => onCallStudent(st)}
                  title={`Click to call on ${st.name} (called ${st.calledCount}×)`}
                  className="pl-2.5 pr-1.5 py-1 inline-flex items-center gap-1.5 font-medium"
                >
                  <span>{st.name}</span>
                  <span
                    className="text-[10px] tabular-nums px-1.5 py-0.2 rounded-full"
                    style={{ background: 'var(--segmented-bg)', color: 'var(--ink-muted)' }}
                  >
                    {st.calledCount}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveStudent(st.id)}
                  aria-label={`Remove ${st.name}`}
                  className="pr-2 pl-0.5 py-1 opacity-60 hover:opacity-100"
                  style={{ color: 'var(--danger-ink)' }}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
