import { useState, useEffect } from 'react';
import { Copy, Dices, Sparkles, X } from 'lucide-react';
import { CLASSROOM_TWISTS, type ClassroomTwist } from '../data/twists';
import type { ChatFormatStyle, SubjectCurriculum, SubjectId } from '../types/curriculum';
import { formatChatPreview, formatEmoteForChat } from '../utils/chatFormat';

interface ClassroomTwistModalProps {
  isOpen: boolean;
  curriculum: SubjectCurriculum[];
  activeSubjectId: SubjectId;
  professorName: string;
  showChatPreview: boolean;
  chatFormat: ChatFormatStyle;
  customChatPrefix: string;
  onCopyMe: (command: string) => void;
  onClose: () => void;
}

function drawRandomTwist(subjectId: SubjectId, excludeId?: string): ClassroomTwist {
  const pool = CLASSROOM_TWISTS.filter((t) => t.subjectId === subjectId);
  const candidates = pool.filter((t) => t.id !== excludeId);
  const pickFrom = candidates.length > 0 ? candidates : pool;
  return pickFrom[Math.floor(Math.random() * pickFrom.length)] ?? CLASSROOM_TWISTS[0];
}

export function ClassroomTwistModal({
  isOpen,
  curriculum,
  activeSubjectId,
  professorName,
  showChatPreview,
  chatFormat,
  customChatPrefix,
  onCopyMe,
  onClose,
}: ClassroomTwistModalProps) {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(activeSubjectId);
  const [twist, setTwist] = useState<ClassroomTwist>(() => drawRandomTwist(activeSubjectId));

  useEffect(() => {
    if (isOpen) {
      setSelectedSubject(activeSubjectId);
      setTwist(drawRandomTwist(activeSubjectId));
    }
  }, [isOpen, activeSubjectId]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Classroom RP Twist Deck"
    >
      <div
        className="apple-popover w-full max-w-lg rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
            <h2 className="text-[15px] font-semibold" style={{ color: 'var(--ink)' }}>
              Classroom RP Twist Deck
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

        <div className="p-5 space-y-4 text-sm" style={{ color: 'var(--ink)' }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <select
              value={selectedSubject}
              onChange={(e) => {
                const nextSubj = e.target.value as SubjectId;
                setSelectedSubject(nextSubj);
                setTwist(drawRandomTwist(nextSubj));
              }}
              className="rounded-lg px-3 py-1.5 text-xs font-medium border focus:outline-none"
              style={{
                background: 'var(--input-bg)',
                borderColor: 'var(--hairline)',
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
              onClick={() => setTwist((prev) => drawRandomTwist(selectedSubject, prev.id))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all hover:brightness-110"
              style={{
                background: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent-ink)',
              }}
            >
              <Dices className="w-3.5 h-3.5" />
              <span>Draw Another</span>
            </button>
          </div>

          <div
            className="rounded-xl p-4 border space-y-3"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
          >
            <div>
              <div className="text-[11px] font-semibold mb-1" style={{ color: 'var(--accent-ink)' }}>
                Spontaneous Classroom Event
              </div>
              <h3 className="font-cinzel text-base font-bold" style={{ color: 'var(--ink)' }}>
                {twist.title}
              </h3>
              <p className="font-prose text-[15.5px] mt-1 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {twist.prompt}
              </p>
            </div>

            <div
              className="rounded-xl p-3 border space-y-1.5"
              style={{ background: 'var(--me-bg)', borderColor: 'var(--me-border)' }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold" style={{ color: 'var(--accent-ink)' }}>
                  Ready-to-Paste /me
                </span>
                <button
                  type="button"
                  onClick={() => onCopyMe(twist.meCommand)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs folio-cta"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copy Emote</span>
                </button>
              </div>
              <p className="font-mono-cmd text-xs leading-relaxed" style={{ color: 'var(--me-ink)' }}>
                {formatEmoteForChat(twist.meCommand, chatFormat, customChatPrefix)}
              </p>
              {showChatPreview && (
                <p className="text-[11px] italic" style={{ color: 'var(--ink-subtle)' }}>
                  Chat: {formatChatPreview(twist.meCommand, professorName, chatFormat, customChatPrefix)}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
