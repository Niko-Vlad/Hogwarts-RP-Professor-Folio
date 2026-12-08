import { Check, Copy, Sparkles } from 'lucide-react';
import type { ChatFormatStyle, FlattenedLesson, MeCommand } from '../types/curriculum';
import { getAllMeCommands } from '../utils/exportLesson';
import { formatChatPreview, formatEmoteForChat } from '../utils/chatFormat';

interface LiveMeLaunchpadProps {
  lesson: FlattenedLesson;
  copiedCommands: Record<string, boolean>;
  professorName: string;
  showChatPreview: boolean;
  chatFormat: ChatFormatStyle;
  customChatPrefix: string;
  onCopyCommand: (command: string) => void;
  onCopyNextMe: () => void;
}

export function LiveMeLaunchpad({
  lesson,
  copiedCommands,
  professorName,
  showChatPreview,
  chatFormat,
  customChatPrefix,
  onCopyCommand,
  onCopyNextMe,
}: LiveMeLaunchpadProps) {
  const allMes = getAllMeCommands(lesson);
  const unsentCount = allMes.filter((c) => !copiedCommands[c]).length;

  const groups: { idx: number; title: string; items: MeCommand[] }[] = [
    { idx: 0, title: 'I · Opening & Hook', items: lesson.opening.meCommands },
    { idx: 1, title: 'II · Core Lore', items: lesson.core.meCommands },
    { idx: 2, title: 'III · Practice', items: lesson.practice.meCommands },
    { idx: 3, title: 'IV · Closing', items: lesson.closing.meCommands },
  ].filter((g) => g.items.length > 0);

  return (
    <aside
      className="no-print hidden lg:flex w-80 xl:w-88 shrink-0 flex-col border-l h-[calc(100vh-52px)] sticky top-[52px]"
      style={{ background: 'var(--sidebar-bg)', borderColor: 'var(--hairline-strong)' }}
    >
      <div className="p-3.5 border-b shrink-0 space-y-2.5" style={{ borderColor: 'var(--hairline)' }}>
        <div className="flex items-center justify-between gap-2">
          <span
            className="text-xs font-semibold flex items-center gap-1.5"
            style={{ color: 'var(--ink)' }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
            <span>Live Emote Launchpad</span>
          </span>
          <span className="text-xs tabular-nums" style={{ color: 'var(--ink-muted)' }}>
            {allMes.length - unsentCount}/{allMes.length} sent
          </span>
        </div>

        <button
          type="button"
          disabled={allMes.length === 0}
          onClick={onCopyNextMe}
          className="w-full py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-2 folio-cta disabled:opacity-45"
        >
          <Copy className="w-3.5 h-3.5" />
          <span>
            {allMes.length === 0
              ? 'No /me Commands Yet'
              : unsentCount > 0
              ? `Copy Next Emote (${unsentCount} left)`
              : 'All Sent ✓ (Re-copy #1)'}
          </span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {groups.length === 0 ? (
          <p className="text-xs italic text-center py-6 px-3" style={{ color: 'var(--ink-subtle)' }}>
            No /me commands added to this lesson yet.
          </p>
        ) : (
          groups.map((g) => (
          <div
            key={g.idx}
            className="rounded-xl p-2.5 border transition-colors"
            style={{
              background: 'var(--surface-subtle)',
              borderColor: 'var(--hairline)',
            }}
          >
            <div className="text-[11px] font-semibold mb-2" style={{ color: 'var(--ink-muted)' }}>
              {g.title}
            </div>
            <div className="space-y-1.5">
              {g.items.map((item, idx) => {
                const sent = !!copiedCommands[item.command];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onCopyCommand(item.command)}
                    className="w-full text-left rounded-lg p-2.5 border transition-all"
                    style={{
                      background: sent ? 'var(--me-copied-bg)' : 'var(--me-bg)',
                      borderColor: sent ? 'var(--me-copied-border)' : 'var(--me-border)',
                      opacity: sent ? 0.78 : 1,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span
                        className="text-[11px] font-semibold truncate"
                        style={{ color: sent ? 'var(--me-copied-ink)' : 'var(--accent-ink)' }}
                      >
                        {item.label}
                      </span>
                      {sent ? (
                        <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--me-copied-ink)' }} />
                      ) : (
                        <Copy className="w-3 h-3 shrink-0" style={{ color: 'var(--ink-subtle)' }} />
                      )}
                    </div>
                    <p className="font-mono-cmd text-[11px] leading-snug break-words" style={{ color: 'var(--me-ink)' }}>
                      {formatEmoteForChat(item.command, chatFormat, customChatPrefix)}
                    </p>
                    {showChatPreview && (
                      <p className="text-[10.5px] italic mt-0.5 truncate" style={{ color: 'var(--ink-subtle)' }}>
                        {formatChatPreview(item.command, professorName, chatFormat, customChatPrefix)}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          ))
        )}
      </div>
    </aside>
  );
}
