import {
  Copy,
  FileText,
  Image as ImageIcon,
  Package,
  Printer,
  Share2,
  X,
} from 'lucide-react';
import { CASTLE_ROOMS, HOGWARTS_CREST_FILE, getCrestUrl } from '../data/themes';
import type { FlattenedLesson } from '../types/curriculum';

interface ShareLessonModalProps {
  isOpen: boolean;
  lesson: FlattenedLesson | null;
  professorName: string;
  meCount: number;
  onSaveBlackboardPng: () => void;
  onOpenLessonExchange: () => void;
  onCopyQuickShareCode: () => void;
  onPrint: () => void;
  onDownloadMarkdown: () => void;
  onCopyAllMes: () => void;
  onClose: () => void;
}

export function ShareLessonModal({
  isOpen,
  lesson,
  professorName,
  meCount,
  onSaveBlackboardPng,
  onOpenLessonExchange,
  onCopyQuickShareCode,
  onPrint,
  onDownloadMarkdown,
  onCopyAllMes,
  onClose,
}: ShareLessonModalProps) {
  if (!isOpen || !lesson) return null;

  const room = CASTLE_ROOMS[lesson.subjectId];
  const displayProf = professorName.trim();

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Share and Export Lesson"
    >
      <div
        className="apple-popover w-full max-w-xl max-h-[88vh] rounded-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between gap-3"
          style={{ borderColor: 'var(--hairline-strong)' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Share2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-ink)' }} />
            <div className="min-w-0">
              <h2 className="text-[15px] font-semibold truncate" style={{ color: 'var(--ink)' }}>
                Share &amp; Export Lesson
              </h2>
              <p className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                {lesson.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="apple-icon-btn w-8 h-8 shrink-0"
            aria-label="Close share sheet"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm" style={{ color: 'var(--ink)' }}>
          {/* Card 1: Visual Blackboard Handout (.png) */}
          <section
            className="rounded-2xl p-4 border space-y-3"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline-strong)' }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-ink)' }}>
                  1. Blackboard Study Handout (.png)
                </h3>
                <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  Generates a Hogwarts-crested study &amp; homework image ready for Discord or noticeboards.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSaveBlackboardPng();
                }}
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs folio-cta"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Save PNG</span>
              </button>
            </div>

            {/* Miniature Chalkboard Preview (always Hogwarts Crest) */}
            <div
              className="rounded-xl p-3.5 border flex items-center gap-3.5"
              style={{
                background: 'linear-gradient(135deg, #171b19, #101211)',
                borderColor: 'rgba(214, 175, 102, 0.45)',
                color: '#f5efe4',
              }}
            >
              <img
                src={getCrestUrl(HOGWARTS_CREST_FILE)}
                alt="Hogwarts Crest"
                className="w-11 h-11 rounded-full object-cover border shrink-0"
                style={{ borderColor: 'rgba(229, 189, 108, 0.7)' }}
              />
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="text-[9.5px] font-semibold uppercase tracking-widest" style={{ color: '#e5bd6c' }}>
                  Hogwarts · {room.wing}
                </div>
                <div className="font-cinzel text-xs font-bold truncate" style={{ color: '#faf5ea' }}>
                  {lesson.title}
                </div>
                <div className="text-[11px] truncate" style={{ color: 'rgba(245, 239, 228, 0.75)' }}>
                  Homework: {lesson.closing.homework}
                </div>
                {displayProf && (
                  <div className="text-[10px]" style={{ color: 'rgba(229, 189, 108, 0.8)' }}>
                    Assigned by {displayProf}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Card 2: Exchange With Other Professors */}
          <section
            className="rounded-2xl p-4 border space-y-3"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline-strong)' }}
          >
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-ink)' }}>
                2. Exchange With Fellow Professors
              </h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                Send one lesson, all your custom lessons, or an entire subject via drag-and-drop packs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenLessonExchange();
                }}
                className="px-3.5 py-2.5 rounded-xl border text-left flex items-center gap-2.5 folio-hover"
                style={{
                  background: 'var(--me-bg)',
                  borderColor: 'var(--accent-border)',
                  color: 'var(--ink)',
                }}
              >
                <Package className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-ink)' }} />
                <div className="min-w-0">
                  <span className="block text-xs font-semibold">Open Pack Exchange</span>
                  <span className="block text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    1, multiple, or all lessons
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCopyQuickShareCode();
                }}
                className="px-3.5 py-2.5 rounded-xl border text-left flex items-center gap-2.5 folio-hover"
                style={{
                  background: 'var(--me-bg)',
                  borderColor: 'var(--hairline-strong)',
                  color: 'var(--ink)',
                }}
              >
                <Share2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-ink)' }} />
                <div className="min-w-0">
                  <span className="block text-xs font-semibold">Copy Quick Share Code</span>
                  <span className="block text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    Paste right into Discord DM
                  </span>
                </div>
              </button>
            </div>
          </section>

          {/* Card 3: Print, Document & Emotes */}
          <section
            className="rounded-2xl p-4 border space-y-2.5"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline-strong)' }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-ink)' }}>
              3. Print, Sheet &amp; Bulk Emotes
            </h3>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onPrint();
                }}
                className="px-3 py-2.5 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 text-center folio-hover"
                style={{
                  background: 'var(--me-bg)',
                  borderColor: 'var(--hairline-strong)',
                  color: 'var(--ink)',
                }}
              >
                <Printer className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
                <span>Print / PDF</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onDownloadMarkdown();
                }}
                className="px-3 py-2.5 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 text-center folio-hover"
                style={{
                  background: 'var(--me-bg)',
                  borderColor: 'var(--hairline-strong)',
                  color: 'var(--ink)',
                }}
              >
                <FileText className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
                <span>Markdown (.md)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCopyAllMes();
                }}
                className="px-3 py-2.5 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 text-center folio-hover"
                style={{
                  background: 'var(--me-bg)',
                  borderColor: 'var(--hairline-strong)',
                  color: 'var(--ink)',
                }}
              >
                <Copy className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
                <span>Copy {meCount} Emotes</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
