import {
  Award,
  CalendarClock,
  CloudRain,
  Dices,
  Flame,
  FlaskConical,
  Keyboard,
  Package,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  VolumeX,
  Wind,
} from 'lucide-react';
import type { AmbientChannelId, AmbientChannelState } from '../utils/soundEngine';
import type { AmbientChannelsMap } from './SoundMixerPopover';
import type { CompanionTab } from './ClassroomCompanionRail';
import type { SettingsTab } from './ProfessorModal';

interface ToolsPopoverProps {
  isOpen: boolean;
  liveMode: boolean;
  miniMode: boolean;
  activeCompanionTab: CompanionTab | null;
  scheduleCount: number;
  masterVolume: number;
  ambientChannels: AmbientChannelsMap;
  taughtCount: number;
  totalCount: number;
  onSetViewMode: (mode: 'standard' | 'split' | 'mini') => void;
  onOpenCompanionTab: (tab: CompanionTab) => void;
  onChangeMasterVolume: (vol: number) => void;
  onUpdateAmbientChannel: (id: AmbientChannelId, next: AmbientChannelState) => void;
  onStopAllAmbient: () => void;
  onOwlPost: () => void;
  onOpenLessonExchange: () => void;
  onOpenLogbookModal: () => void;
  onOpenSettings: (tab?: SettingsTab) => void;
  restrictedUnlocked?: boolean;
  onOpenRestrictedSection?: () => void;
  onClose: () => void;
}

const SOUND_BUTTONS: { id: AmbientChannelId; label: string; Icon: typeof Flame }[] = [
  { id: 'hearth', label: 'Hearth', Icon: Flame },
  { id: 'rain', label: 'Rain', Icon: CloudRain },
  { id: 'cauldron', label: 'Cauldron', Icon: FlaskConical },
  { id: 'wind', label: 'Wind', Icon: Wind },
];

export function ToolsPopover({
  isOpen,
  liveMode,
  miniMode,
  activeCompanionTab,
  scheduleCount,
  masterVolume,
  ambientChannels,
  taughtCount,
  totalCount,
  onSetViewMode,
  onOpenCompanionTab,
  onChangeMasterVolume,
  onUpdateAmbientChannel,
  onStopAllAmbient,
  onOwlPost,
  onOpenLessonExchange,
  onOpenLogbookModal,
  onOpenSettings,
  restrictedUnlocked = false,
  onOpenRestrictedSection,
  onClose,
}: ToolsPopoverProps) {
  if (!isOpen) return null;

  const currentViewMode: 'standard' | 'split' | 'mini' = miniMode
    ? 'mini'
    : liveMode
      ? 'split'
      : 'standard';
  const anySoundActive = Object.values(ambientChannels).some((c) => c.enabled);
  const pct = totalCount > 0 ? Math.min(100, Math.round((taughtCount / totalCount) * 100)) : 0;

  return (
    <>
      <div className="no-print fixed inset-0 z-40" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-label="Hogwarts Teaching Control Center"
        className="no-print apple-popover fixed top-[56px] right-3 sm:right-5 z-50 w-[min(356px,calc(100vw-1.5rem))] rounded-2xl p-3 space-y-3"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. Compact View Mode Switcher */}
        <div className="space-y-1">
          <div
            className="px-0.5 text-[10.5px] font-semibold uppercase tracking-wider"
            style={{ color: 'var(--ink-subtle)' }}
          >
            Classroom View
          </div>
          <div className="apple-segmented w-full">
            <button
              type="button"
              data-active={currentViewMode === 'standard'}
              onClick={() => {
                onClose();
                onSetViewMode('standard');
              }}
              className="apple-segmented-item flex-1 py-1.5 px-1.5 text-[11.5px]"
            >
              Standard
            </button>
            <button
              type="button"
              data-active={currentViewMode === 'split'}
              onClick={() => {
                onClose();
                onSetViewMode('split');
              }}
              title="Pin Live Emote Launchpad beside lesson (F)"
              className="apple-segmented-item flex-1 py-1.5 px-1.5 text-[11.5px]"
            >
              Split (F)
            </button>
            <button
              type="button"
              data-active={currentViewMode === 'mini'}
              onClick={() => {
                onClose();
                onSetViewMode('mini');
              }}
              title="Compact always-on-top Mini HUD (H)"
              className="apple-segmented-item flex-1 py-1.5 px-1.5 text-[11.5px]"
            >
              Mini HUD (H)
            </button>
          </div>
        </div>

        {/* 2. Two Live Companion Hero Tiles */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCompanionTab('roll');
            }}
            className="rounded-xl p-2.5 border text-left transition-colors folio-hover space-y-1"
            style={{
              background: activeCompanionTab === 'roll' ? 'var(--accent-soft)' : 'var(--surface-elevated)',
              borderColor: activeCompanionTab === 'roll' ? 'var(--accent-border)' : 'var(--hairline-strong)',
              color: 'var(--ink)',
            }}
          >
            <div className="flex items-center justify-between">
              <Dices className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
              <kbd
                className="text-[10px] font-mono-cmd px-1.5 rounded border"
                style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
              >
                R
              </kbd>
            </div>
            <div className="text-xs font-semibold">Roll 1–100</div>
            <div className="text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
              Spell outcome check
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCompanionTab('twist');
            }}
            className="rounded-xl p-2.5 border text-left transition-colors folio-hover space-y-1"
            style={{
              background: activeCompanionTab === 'twist' ? 'var(--accent-soft)' : 'var(--surface-elevated)',
              borderColor: activeCompanionTab === 'twist' ? 'var(--accent-border)' : 'var(--hairline-strong)',
              color: 'var(--ink)',
            }}
          >
            <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
            <div className="text-xs font-semibold">RP Twist</div>
            <div className="text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
              Random class event
            </div>
          </button>
        </div>

        {/* 3. Inline 1-Tap Castle Soundscapes */}
        <div
          className="rounded-xl p-2.5 border space-y-2"
          style={{ background: 'var(--surface-elevated)', borderColor: 'var(--hairline-strong)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Castle Soundscapes
            </span>
            <div className="flex items-center gap-2">
              {anySoundActive && (
                <button
                  type="button"
                  onClick={onStopAllAmbient}
                  className="inline-flex items-center gap-1 text-[10.5px] font-medium"
                  style={{ color: 'var(--danger-ink)' }}
                >
                  <VolumeX className="w-3 h-3" />
                  <span>Mute</span>
                </button>
              )}
              <span className="text-[11px] tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
                {Math.round(masterVolume * 100)}%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {SOUND_BUTTONS.map(({ id, label, Icon }) => {
              const ch = ambientChannels[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onUpdateAmbientChannel(id, { ...ch, enabled: !ch.enabled })}
                  className="py-1.5 px-1 rounded-lg border flex flex-col items-center gap-1 text-[11px] font-medium transition-colors folio-hover"
                  style={
                    ch.enabled
                      ? {
                          background: 'var(--accent-soft)',
                          borderColor: 'var(--accent-border)',
                          color: 'var(--accent-ink)',
                        }
                      : {
                          background: 'var(--surface-subtle)',
                          borderColor: 'var(--hairline)',
                          color: 'var(--ink-muted)',
                        }
                  }
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <input
            type="range"
            aria-label="Castle Soundscapes Volume"
            min={0}
            max={1}
            step={0.05}
            value={masterVolume}
            onChange={(e) => onChangeMasterVolume(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer h-1.5"
          />
        </div>

        {/* 4. 2x2 Utility Tiles */}
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCompanionTab('schedule');
            }}
            className="px-2.5 py-2 rounded-xl border text-left flex items-center justify-between gap-1.5 folio-hover"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
          >
            <span className="flex items-center gap-2 min-w-0">
              <CalendarClock className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-ink)' }} />
              <span className="text-xs font-medium truncate">Queue</span>
            </span>
            <span className="text-[11px] tabular-nums font-semibold" style={{ color: 'var(--ink-muted)' }}>
              {scheduleCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOwlPost();
            }}
            className="px-2.5 py-2 rounded-xl border text-left flex items-center gap-2 folio-hover"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
          >
            <Shuffle className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-ink)' }} />
            <span className="text-xs font-medium truncate">Owl Post</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenLessonExchange();
            }}
            className="px-2.5 py-2 rounded-xl border text-left flex items-center gap-2 folio-hover"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
          >
            <Package className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-ink)' }} />
            <span className="text-xs font-medium truncate">Share Packs</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenLogbookModal();
            }}
            className="px-2.5 py-2 rounded-xl border text-left space-y-1 folio-hover"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)', color: 'var(--ink)' }}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="flex items-center gap-1.5 min-w-0">
                <Award className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-ink)' }} />
                <span className="text-xs font-medium truncate">Logbook</span>
              </span>
              <span className="text-[10.5px] tabular-nums shrink-0" style={{ color: 'var(--ink-muted)' }}>
                {taughtCount}/{totalCount}
              </span>
            </div>
            <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: 'var(--segmented-bg)' }}>
              <div className="h-full rounded-full" style={{ width: `${pct}%`, background: 'var(--accent)' }} />
            </div>
          </button>
        </div>

        {/* 5. Quiet Footer */}
        <div
          className="pt-2 border-t flex items-center justify-between gap-2"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSettings('profile');
            }}
            className="flex-1 py-1.5 px-2.5 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 folio-hover"
            style={{ color: 'var(--ink)' }}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" style={{ color: 'var(--ink-muted)' }} />
            <span>Settings &amp; Backups</span>
          </button>

          <span className="h-4 w-px" style={{ background: 'var(--hairline)' }} />

          {restrictedUnlocked && onOpenRestrictedSection && (
            <>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRestrictedSection();
                }}
                title="Open Restricted Section Spellbook"
                className="py-1.5 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1 folio-hover"
                style={{ color: 'var(--accent-ink)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Spells</span>
              </button>
              <span className="h-4 w-px" style={{ background: 'var(--hairline)' }} />
            </>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSettings('shortcuts');
            }}
            className="py-1.5 px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 folio-hover"
            style={{ color: 'var(--ink)' }}
          >
            <Keyboard className="w-3.5 h-3.5" style={{ color: 'var(--ink-muted)' }} />
            <span>Keys</span>
            <kbd
              className="text-[10px] font-mono-cmd px-1 rounded border"
              style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
            >
              ?
            </kbd>
          </button>
        </div>
      </div>
    </>
  );
}
