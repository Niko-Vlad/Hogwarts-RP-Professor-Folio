import { useEffect, useRef, useState } from 'react';
import {
  Copy,
  Dices,
  Plus,
  RotateCcw,
  Trash2,
  Users,
  Wand2,
  Zap,
} from 'lucide-react';
import type { ChatFormatStyle, QuickMacro } from '../types/curriculum';
import { formatChatPreview, formatEmoteForChat } from '../utils/chatFormat';
import type { CompanionTab } from './ClassroomCompanionRail';

interface TeachingDockProps {
  unsentMeCount: number;
  nextMeCommand: string | null;
  macros: QuickMacro[];
  macrosOpen: boolean;
  professorName: string;
  showChatPreview: boolean;
  chatFormat: ChatFormatStyle;
  customChatPrefix: string;
  rosterCount: number;
  activeCompanionTab: CompanionTab | null;
  onCopyNextMe: () => void;
  onToggleMacros: () => void;
  onOpenCastRoll: () => void;
  onToggleRoster: () => void;
  onCopyMacro: (macro: QuickMacro) => void;
  onAddMacro: (macro: QuickMacro) => void;
  onDeleteMacro: (id: string) => void;
  onResetDefaultMacros: () => void;
}

export function TeachingDock({
  unsentMeCount,
  nextMeCommand,
  macros,
  macrosOpen,
  professorName,
  showChatPreview,
  chatFormat,
  customChatPrefix,
  rosterCount,
  activeCompanionTab,
  onCopyNextMe,
  onToggleMacros,
  onOpenCastRoll,
  onToggleRoster,
  onCopyMacro,
  onAddMacro,
  onDeleteMacro,
  onResetDefaultMacros,
}: TeachingDockProps) {
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState('');
  const [command, setCommand] = useState('/me ');
  const [err, setErr] = useState<string | null>(null);
  const dockRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!macrosOpen) return;
    const onDown = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        onToggleMacros();
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [macrosOpen, onToggleMacros]);

  const nextMeFormatted = nextMeCommand
    ? formatEmoteForChat(nextMeCommand, chatFormat, customChatPrefix)
    : null;

  const handleCreate = () => {
    const cleanLabel = label.trim();
    let cleanCmd = command.trim();
    if (!cleanLabel) {
      setErr('Enter a short macro label.');
      return;
    }
    const body = cleanCmd.replace(/^\/me\s+/i, '');
    if (!body) {
      setErr('Enter an action after /me.');
      return;
    }
    cleanCmd = `/me ${body[0].toLowerCase()}${body.slice(1)}`;
    if (cleanCmd.length > 180) {
      setErr('Keep macro <= 180 chars.');
      return;
    }
    onAddMacro({
      id: `macro-${Date.now()}`,
      label: cleanLabel,
      command: cleanCmd,
    });
    setLabel('');
    setCommand('/me ');
    setErr(null);
    setAdding(false);
  };

  return (
    <div
      ref={dockRef}
      className="no-print sticky bottom-0 z-30 w-full border-t backdrop-blur-xl"
      style={{
        background: 'var(--dock-bg)',
        borderColor: 'var(--dock-border)',
      }}
    >
      <div className="relative folio-measure mx-auto px-4 sm:px-8 py-2.5 flex items-center justify-between gap-3">
        {/* Upward Frosted Macros Popover */}
        {macrosOpen && (
          <div
            role="dialog"
            aria-label="Quick Professor Macros"
            className="apple-popover absolute bottom-full mb-2.5 right-4 sm:right-8 w-[min(480px,calc(100vw-2rem))] rounded-2xl p-3.5 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold flex items-center gap-2" style={{ color: 'var(--ink)' }}>
                <Zap className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
                <span>Quick Professor Macros ({macros.length})</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAdding((a) => !a)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border folio-hover"
                  style={{
                    background: 'var(--surface-subtle)',
                    color: 'var(--ink)',
                    borderColor: 'var(--hairline-strong)',
                  }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
                <button
                  type="button"
                  onClick={onResetDefaultMacros}
                  title="Restore default 8 professor macros"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs folio-hover"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Defaults</span>
                </button>
              </div>
            </div>

            {adding && (
              <div
                className="rounded-xl p-3 border space-y-2"
                style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline-strong)' }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    placeholder="Label (e.g. Ring Bell)"
                    className="rounded-lg px-2.5 py-1.5 text-xs border focus:outline-none"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink)',
                    }}
                  />
                  <input
                    type="text"
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    placeholder="/me taps the small silver desk bell once..."
                    className="sm:col-span-2 font-mono-cmd rounded-lg px-2.5 py-1.5 text-xs border focus:outline-none"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink)',
                    }}
                  />
                </div>
                {err && (
                  <p className="text-[11px]" style={{ color: 'var(--danger-ink)' }}>
                    {err}
                  </p>
                )}
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAdding(false);
                      setErr(null);
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs folio-hover"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleCreate}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs folio-cta"
                  >
                    <Wand2 className="w-3 h-3" />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-0.5">
              {macros.map((m) => (
                <div
                  key={m.id}
                  className="group rounded-xl p-2.5 border transition-colors flex flex-col justify-between gap-1 folio-hover"
                  style={{
                    background: 'var(--me-bg)',
                    borderColor: 'var(--me-border)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onCopyMacro(m)}
                      className="text-xs font-semibold text-left truncate flex-1"
                      style={{ color: 'var(--accent-ink)' }}
                    >
                      {m.label}
                    </button>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onCopyMacro(m)}
                        className="p-1 rounded-md folio-hover"
                        style={{ color: 'var(--ink-muted)' }}
                        title="Copy macro"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteMacro(m.id)}
                        className="p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ color: 'var(--danger-ink)' }}
                        title="Delete macro"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <button type="button" onClick={() => onCopyMacro(m)} className="text-left space-y-0.5">
                    <p className="font-mono-cmd text-[11px] leading-snug line-clamp-2" style={{ color: 'var(--me-ink)' }}>
                      {formatEmoteForChat(m.command, chatFormat, customChatPrefix)}
                    </p>
                    {showChatPreview && (
                      <p className="text-[10.5px] italic truncate" style={{ color: 'var(--ink-muted)' }}>
                        {formatChatPreview(m.command, professorName, chatFormat, customChatPrefix)}
                      </p>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Left: Primary Next Emote CTA + Preview */}
        <section aria-label="Live Teaching Actions" className="flex items-center gap-3 min-w-0 flex-1">
          <button
            type="button"
            onClick={onCopyNextMe}
            title={nextMeFormatted ? `Next: ${nextMeFormatted} (C)` : 'Copy next emote command (C)'}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs whitespace-nowrap shrink-0 folio-cta"
          >
            <Copy className="w-3.5 h-3.5 shrink-0" />
            <span>
              {unsentMeCount > 0 ? `Next Emote · ${unsentMeCount} left` : 'All Sent · Re-copy #1'}
            </span>
          </button>

          {nextMeFormatted && (
            <span
              className="hidden md:block font-mono-cmd text-[11.5px] truncate min-w-0"
              style={{ color: 'var(--ink-muted)' }}
              title={nextMeFormatted}
            >
              {nextMeFormatted}
            </span>
          )}
        </section>

        {/* Right: Quick Lectern Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleRoster}
            title="Active Class Roster (Side Panel)"
            aria-label="Toggle Class Roster"
            data-active={activeCompanionTab === 'roster'}
            className="h-8 px-2.5 rounded-xl text-xs font-medium border inline-flex items-center gap-1.5 whitespace-nowrap folio-hover"
            style={
              activeCompanionTab === 'roster'
                ? {
                    background: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent-ink)',
                  }
                : {
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }
            }
          >
            <Users className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
            <span className="hidden sm:inline">Roster</span>
            {rosterCount > 0 && (
              <span
                className="text-[10.5px] font-semibold px-1.5 rounded-full tabular-nums"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
              >
                {rosterCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCastRoll}
            title="Spell & Outcome Roll 1–100 (R)"
            aria-label="Spell and Outcome Roll 1-100"
            data-active={activeCompanionTab === 'roll'}
            className="h-8 px-2.5 rounded-xl text-xs font-medium border inline-flex items-center gap-1.5 whitespace-nowrap folio-hover"
            style={
              activeCompanionTab === 'roll'
                ? {
                    background: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent-ink)',
                  }
                : {
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }
            }
          >
            <Dices className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
            <span className="hidden sm:inline">Roll 1–100</span>
          </button>

          <button
            type="button"
            onClick={onToggleMacros}
            data-active={macrosOpen}
            title="Quick Professor Macros"
            aria-label="Open Quick Macros"
            className="h-8 px-2.5 rounded-xl text-xs font-medium border inline-flex items-center gap-1.5 whitespace-nowrap folio-hover"
            style={
              macrosOpen
                ? {
                    background: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent-ink)',
                  }
                : {
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }
            }
          >
            <Zap className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
            <span>Macros</span>
          </button>
        </div>
      </div>
    </div>
  );
}
