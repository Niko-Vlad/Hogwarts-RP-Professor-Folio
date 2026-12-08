import { useState } from 'react';
import { Check, Copy, Pencil, X } from 'lucide-react';
import type { ChatFormatStyle, MeCommand } from '../types/curriculum';
import { formatChatPreview, formatEmoteForChat } from '../utils/chatFormat';

interface MeCommandCardProps {
  item: MeCommand;
  isCopied: boolean;
  professorName?: string;
  showChatPreview?: boolean;
  chatFormat?: ChatFormatStyle;
  customChatPrefix?: string;
  activeStudentName?: string | null;
  onCopy: (command: string) => void;
  onInlineSave?: (nextCommand: string) => void;
}

function normalizeMeText(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '/me pauses thoughtfully';
  const body = trimmed.replace(/^\/me\s+/i, '').trim();
  if (!body) return '/me pauses thoughtfully';
  return `/me ${body[0].toLowerCase()}${body.slice(1)}`;
}

export function MeCommandCard({
  item,
  isCopied,
  professorName = '',
  showChatPreview = false,
  chatFormat = 'me',
  customChatPrefix = '/me',
  activeStudentName,
  onCopy,
  onInlineSave,
}: MeCommandCardProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(item.command);

  const displayCommand = formatEmoteForChat(
    item.command,
    chatFormat,
    customChatPrefix,
    activeStudentName
  );
  const chatPreview = formatChatPreview(
    item.command,
    professorName,
    chatFormat,
    customChatPrefix,
    activeStudentName
  );

  const commitEdit = () => {
    if (!onInlineSave) {
      setEditing(false);
      return;
    }
    const clean = normalizeMeText(draft);
    setEditing(false);
    if (clean !== item.command) {
      onInlineSave(clean);
    }
  };

  if (editing) {
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        className="rounded-xl px-4 py-3 border space-y-2"
        style={{
          background: 'var(--me-bg)',
          borderColor: 'var(--accent-border)',
        }}
      >
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-ink)' }}>
            Editing Emote · {item.label}
          </span>
          <span style={{ color: 'var(--ink-muted)' }}>Enter to save · Esc to cancel</span>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === 'Enter') {
                e.preventDefault();
                commitEdit();
              } else if (e.key === 'Escape') {
                e.preventDefault();
                setDraft(item.command);
                setEditing(false);
              }
            }}
            className="flex-1 font-mono-cmd text-xs rounded-lg px-2.5 py-2 border focus:outline-none"
            style={{
              background: 'var(--input-bg)',
              borderColor: 'var(--hairline-strong)',
              color: 'var(--ink)',
            }}
          />
          <button
            type="button"
            onClick={commitEdit}
            aria-label="Save emote command"
            className="px-3 py-2 rounded-lg text-xs folio-cta"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => {
              setDraft(item.command);
              setEditing(false);
            }}
            aria-label="Cancel editing"
            className="apple-icon-btn w-8 h-8 border"
            style={{ borderColor: 'var(--hairline)' }}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onCopy(item.command)}
      onDoubleClick={(e) => {
        if (!onInlineSave) return;
        e.stopPropagation();
        setDraft(item.command);
        setEditing(true);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onCopy(item.command);
        }
      }}
      title={
        onInlineSave
          ? `${item.label} · Click to copy · Double-click to edit`
          : `${item.label} · Click to copy`
      }
      className="group relative cursor-pointer rounded-xl px-4 py-3 pl-4.5 border transition-colors select-none overflow-hidden shadow-xs"
      style={{
        background: isCopied ? 'var(--me-copied-bg)' : 'var(--me-bg)',
        borderColor: isCopied ? 'var(--me-copied-border)' : 'var(--me-border)',
      }}
    >
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-[3.5px] transition-colors"
        style={{ background: isCopied ? 'var(--me-copied-ink)' : 'var(--accent)' }}
      />

      {/* Crisp Eyebrow & Clear Copy Badge */}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span
          className="font-ui text-[10.5px] font-semibold uppercase tracking-wider truncate"
          style={{ color: isCopied ? 'var(--me-copied-ink)' : 'var(--accent-ink)' }}
        >
          Emote · {item.label}
        </span>

        <div className="no-print flex items-center gap-1.5 shrink-0">
          {onInlineSave && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDraft(item.command);
                setEditing(true);
              }}
              title="Quick-edit emote"
              aria-label={`Quick-edit ${item.label}`}
              className="apple-icon-btn w-6 h-6 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity border"
              style={{ borderColor: 'var(--hairline)' }}
            >
              <Pencil className="w-3 h-3" />
            </button>
          )}

          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border transition-colors"
            style={
              isCopied
                ? {
                    background: 'var(--success-bg)',
                    borderColor: 'var(--me-copied-border)',
                    color: 'var(--me-copied-ink)',
                  }
                : {
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline)',
                    color: 'var(--ink-muted)',
                  }
            }
          >
            {isCopied ? (
              <>
                <Check className="w-3 h-3" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </span>
        </div>
      </div>

      <p
        className="font-mono-cmd text-[13px] leading-snug break-words"
        style={{ color: 'var(--me-ink)' }}
      >
        {displayCommand}
      </p>

      {showChatPreview && (
        <p
          className="no-print mt-1.5 text-[12px] italic leading-snug truncate"
          style={{ color: 'var(--ink-muted)' }}
        >
          {chatPreview}
        </p>
      )}
    </div>
  );
}
