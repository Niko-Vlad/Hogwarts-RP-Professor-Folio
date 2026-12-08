import { useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarClock, ChevronRight, Trash2, X } from 'lucide-react';
import type { FlattenedLesson } from '../types/curriculum';

interface ScheduleQueueProps {
  isOpen: boolean;
  scheduledLessons: FlattenedLesson[];
  activeTopicId: string;
  onSelectLesson: (lesson: FlattenedLesson) => void;
  onMoveItem: (index: number, direction: -1 | 1) => void;
  onReorderSchedule: (fromIndex: number, toIndex: number) => void;
  onAddLessonById: (lessonId: string) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onNextScheduled: () => void;
  onClose: () => void;
}

export function ScheduleQueue({
  isOpen,
  scheduledLessons,
  activeTopicId,
  onSelectLesson,
  onMoveItem,
  onReorderSchedule,
  onAddLessonById,
  onRemoveItem,
  onClearAll,
  onNextScheduled,
  onClose,
}: ScheduleQueueProps) {
  const [dragOverBar, setDragOverBar] = useState(false);
  const [dragChipIndex, setDragChipIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const totalMinutes = scheduledLessons.length * 10;
  const finishDate = new Date(Date.now() + totalMinutes * 60 * 1000);
  const finishClock = finishDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleBarDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    setDragOverBar(false);
    const lessonId =
      e.dataTransfer.getData('application/x-hogwarts-lesson-id') ||
      e.dataTransfer.getData('text/plain');
    if (lessonId) {
      onAddLessonById(lessonId);
    }
    setDragChipIndex(null);
  };

  return (
    <section
      onDragOver={(e) => {
        e.preventDefault();
        setDragOverBar(true);
      }}
      onDragLeave={() => setDragOverBar(false)}
      onDrop={handleBarDrop}
      className="no-print apple-popover folio-measure rounded-2xl px-4 py-3 space-y-2.5 w-full mx-auto transition-all"
      style={
        dragOverBar
          ? { outline: '2px dashed var(--accent)', outlineOffset: '2px' }
          : undefined
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CalendarClock className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
          <span className="text-[13px] font-semibold" style={{ color: 'var(--ink)' }}>
            Tonight&apos;s Class Schedule
          </span>
          <span className="text-xs tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
            {scheduledLessons.length} {scheduledLessons.length === 1 ? 'class' : 'classes'} · {totalMinutes} min
            {scheduledLessons.length > 0 ? ` · finishes ~${finishClock}` : ''}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {scheduledLessons.length > 0 && (
            <>
              <button
                type="button"
                onClick={onNextScheduled}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all hover:brightness-110"
                style={{
                  background: 'var(--accent-soft)',
                  color: 'var(--accent-ink)',
                }}
              >
                <span>Next Class</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium folio-hover"
                style={{ color: 'var(--danger-ink)' }}
                title="Clear tonight's schedule"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear</span>
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            className="apple-icon-btn w-7 h-7"
            aria-label="Hide schedule"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {scheduledLessons.length === 0 ? (
        <p className="text-xs py-1" style={{ color: 'var(--ink-muted)' }}>
          No classes queued yet. Drag any lesson from the sidebar here, or click <strong>Schedule</strong> on a lesson.
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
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
                className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border text-xs transition-all cursor-grab active:cursor-grabbing"
                style={{
                  background: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  borderColor: active ? 'var(--accent-border)' : 'var(--hairline)',
                  color: 'var(--ink)',
                  opacity: dragChipIndex === idx ? 0.55 : 1,
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectLesson(lesson)}
                  className="text-left flex items-center gap-1.5 min-w-0"
                >
                  <span
                    className="text-[11px] font-semibold px-1.5 py-0.2 rounded tabular-nums"
                    style={{ background: 'var(--segmented-bg)', color: 'var(--accent-ink)' }}
                  >
                    #{idx + 1}
                  </span>
                  <span className="truncate max-w-[180px] font-medium">{lesson.title}</span>
                  <span className="text-[11px] hidden sm:inline" style={{ color: 'var(--ink-subtle)' }}>
                    ({lesson.yearLabel})
                  </span>
                </button>

                <div className="flex items-center gap-0.5 pl-1 border-l" style={{ borderColor: 'var(--hairline)' }}>
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => onMoveItem(idx, -1)}
                    className="p-0.5 disabled:opacity-25"
                    style={{ color: 'var(--ink-muted)' }}
                    title="Move earlier"
                  >
                    <ArrowLeft className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === scheduledLessons.length - 1}
                    onClick={() => onMoveItem(idx, 1)}
                    className="p-0.5 disabled:opacity-25"
                    style={{ color: 'var(--ink-muted)' }}
                    title="Move later"
                  >
                    <ArrowRight className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(lesson.id)}
                    className="p-0.5 opacity-75 hover:opacity-100"
                    style={{ color: 'var(--danger-ink)' }}
                    title="Remove from schedule"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
