import { Check, Copy, Dices, Maximize2, Shuffle, Zap } from 'lucide-react';
import { CASTLE_ROOMS } from '../data/themes';
import type {
  ChatFormatStyle,
  FlattenedLesson,
  HouseTheme,
  QuickMacro,
  RosterStudent,
} from '../types/curriculum';
import { getAllMeCommands } from '../utils/exportLesson';
import { formatChatPreview, formatEmoteForChat } from '../utils/chatFormat';
import { isElectronDesktop } from '../utils/desktopBridge';
import { CrestMedallion } from './HogwartsHeraldry';

interface MiniCompanionViewProps {
  lesson: FlattenedLesson;
  houseTheme: HouseTheme;
  unsentMeCount: number;
  nextMeCommand: string | null;
  copiedCommands: Record<string, boolean>;
  quickMacros: QuickMacro[];
  professorName: string;
  showChatPreview: boolean;
  chatFormat: ChatFormatStyle;
  customChatPrefix: string;
  rosterStudents: RosterStudent[];
  activeStudentName: string | null;
  onCopyNextMe: () => void;
  onCopyCommand: (command: string) => void;
  onCopyMacro: (macro: QuickMacro) => void;
  onFairPickStudent: () => void;
  onOpenCastRoll: () => void;
  onExitMiniMode: () => void;
}

export function MiniCompanionView({
  lesson,
  houseTheme,
  unsentMeCount,
  nextMeCommand,
  copiedCommands,
  quickMacros,
  professorName,
  showChatPreview,
  chatFormat,
  customChatPrefix,
  rosterStudents,
  activeStudentName,
  onCopyNextMe,
  onCopyCommand,
  onCopyMacro,
  onFairPickStudent,
  onOpenCastRoll,
  onExitMiniMode,
}: MiniCompanionViewProps) {
  const isElectron = isElectronDesktop();
  const room = CASTLE_ROOMS[lesson.subjectId];

  const allMes = [
    ...lesson.opening.meCommands.map((m) => ({ phase: 'I · Opening', ...m })),
    ...lesson.core.meCommands.map((m) => ({ phase: 'II · Core', ...m })),
    ...lesson.practice.meCommands.map((m) => ({ phase: 'III · Practice', ...m })),
    ...lesson.closing.meCommands.map((m) => ({ phase: 'IV · Closing', ...m })),
  ];
  const rawTotal = getAllMeCommands(lesson).length;
  const sentCount = rawTotal - unsentMeCount;
  const formatCmd = (cmd: string) =>
    formatEmoteForChat(cmd, chatFormat, customChatPrefix, activeStudentName);
  const formatPreview = (cmd: string) =>
    formatChatPreview(cmd, professorName, chatFormat, customChatPrefix, activeStudentName);

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isElectron ? '' : 'items-center justify-center p-4 sm:p-8'
      }`}
      style={{ background: 'var(--app-bg)' }}
    >
      <div
        className={`flex flex-col w-full ${
          isElectron
            ? 'h-screen'
            : 'max-w-[390px] h-[600px] rounded-2xl border shadow-2xl overflow-hidden'
        }`}
        style={{
          background: 'var(--folio-bg)',
          borderColor: 'var(--hairline-strong)',
        }}
      >
        {/* Top Draggable HUD Header */}
        <header
          className={`electron-drag shrink-0 px-3.5 py-2.5 border-b flex items-center justify-between gap-2 apple-glass ${
            isElectron ? 'electron-titlebar-pad' : ''
          }`}
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <CrestMedallion houseTheme={houseTheme} size="sm" />
            <div className="min-w-0">
              <div className="text-[10.5px] font-semibold truncate" style={{ color: 'var(--accent-ink)' }}>
                {room.wing}
              </div>
              <h1 className="font-cinzel text-[13px] font-bold truncate" style={{ color: 'var(--ink)' }}>
                {lesson.title}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={onExitMiniMode}
            title="Expand back to Full Folio (Hotkey: H)"
            className="electron-no-drag shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors"
            style={{
              background: 'var(--surface-subtle)',
              borderColor: 'var(--hairline)',
              color: 'var(--ink)',
            }}
          >
            <Maximize2 className="w-3 h-3" />
            <span>Expand</span>
          </button>
        </header>

        {/* Scrollable HUD Body */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
          {/* Primary Next /me Card */}
          <div
            className="rounded-xl p-3 border space-y-2"
            style={{
              background: 'var(--accent-soft)',
              borderColor: 'var(--accent-border)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold" style={{ color: 'var(--accent-ink)' }}>
                {rawTotal === 0
                  ? 'No /me commands yet'
                  : unsentMeCount > 0
                  ? `Up Next · ${unsentMeCount} /me left`
                  : 'All /me Sent ✓'}
              </span>
              <span className="text-[11px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                {sentCount}/{rawTotal}
              </span>
            </div>

            {nextMeCommand && (
              <p className="font-mono-cmd text-xs leading-snug break-words" style={{ color: 'var(--ink)' }}>
                {formatCmd(nextMeCommand)}
              </p>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={rawTotal === 0}
                onClick={onCopyNextMe}
                className="flex-1 py-1.5 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 folio-cta disabled:opacity-45"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Next Emote</span>
              </button>

              <button
                type="button"
                onClick={onOpenCastRoll}
                title="Spell & Outcome Roll (1–100)"
                aria-label="Spell & Outcome Roll (1–100)"
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium border inline-flex items-center gap-1"
                style={{
                  background: 'var(--surface-elevated)',
                  borderColor: 'var(--hairline)',
                  color: 'var(--ink)',
                }}
              >
                <Dices className="w-3.5 h-3.5" />
                <span>1–100</span>
              </button>

              {rosterStudents.length > 0 && (
                <button
                  type="button"
                  onClick={onFairPickStudent}
                  title="Fair-pick a student from roster"
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium border inline-flex items-center gap-1"
                  style={{
                    background: 'var(--surface-elevated)',
                    borderColor: 'var(--hairline)',
                    color: 'var(--ink)',
                  }}
                >
                  <Shuffle className="w-3 h-3" />
                  <span>{activeStudentName ?? 'Pick'}</span>
                </button>
              )}
            </div>
          </div>

          {/* All Lesson /me Queue */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold px-0.5" style={{ color: 'var(--ink-subtle)' }}>
              Lesson /me Queue
            </div>
            {allMes.length === 0 ? (
              <p className="text-xs italic py-4 text-center" style={{ color: 'var(--ink-subtle)' }}>
                No /me commands added to this lesson yet.
              </p>
            ) : (
              allMes.map((m, i) => {
                const sent = !!copiedCommands[m.command];
                const previewCmd = formatCmd(m.command);
                return (
                  <button
                    key={`${m.phase}-${i}`}
                    type="button"
                    onClick={() => onCopyCommand(m.command)}
                    className="w-full text-left rounded-xl p-2.5 border transition-colors"
                    style={{
                      background: sent ? 'var(--me-copied-bg)' : 'var(--me-bg)',
                      borderColor: sent ? 'var(--me-copied-border)' : 'var(--hairline)',
                      opacity: sent ? 0.72 : 1,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span
                        className="text-[10.5px] font-semibold truncate"
                        style={{ color: sent ? 'var(--me-copied-ink)' : 'var(--accent-ink)' }}
                      >
                        {m.phase} · {m.label}
                      </span>
                      {sent ? (
                        <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--me-copied-ink)' }} />
                      ) : (
                        <Copy className="w-3 h-3 shrink-0" style={{ color: 'var(--ink-subtle)' }} />
                      )}
                    </div>
                    <p className="font-mono-cmd text-[11px] leading-snug break-words" style={{ color: 'var(--me-ink)' }}>
                      {previewCmd}
                    </p>
                    {showChatPreview && (
                      <p className="text-[10px] italic mt-0.5 truncate" style={{ color: 'var(--ink-subtle)' }}>
                        {formatPreview(m.command)}
                      </p>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Footer Quick Macros */}
        <div
          className="px-3.5 py-2.5 border-t shrink-0 space-y-1.5"
          style={{ borderColor: 'var(--hairline)', background: 'var(--sidebar-bg)' }}
        >
          <div className="flex items-center gap-1.5 text-[10.5px] font-semibold" style={{ color: 'var(--ink-subtle)' }}>
            <Zap className="w-3 h-3" style={{ color: 'var(--accent-ink)' }} />
            <span>Quick Macros</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {quickMacros.slice(0, 6).map((macro) => (
              <button
                key={macro.id}
                type="button"
                onClick={() => onCopyMacro(macro)}
                title={formatEmoteForChat(macro.command, chatFormat, customChatPrefix)}
                className="px-2 py-1 rounded-md text-[11px] font-medium border transition-colors"
                style={{
                  background: 'var(--me-bg)',
                  borderColor: 'var(--hairline)',
                  color: 'var(--ink)',
                }}
              >
                {macro.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
