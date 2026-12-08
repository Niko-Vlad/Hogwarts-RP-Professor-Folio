import { Flame, CloudRain, FlaskConical, Wind, Volume2, VolumeX, X } from 'lucide-react';
import type { AmbientChannelId, AmbientChannelState } from '../utils/soundEngine';

export type AmbientChannelsMap = Record<AmbientChannelId, AmbientChannelState>;

interface SoundMixerPopoverProps {
  isOpen: boolean;
  masterVolume: number;
  channels: AmbientChannelsMap;
  sfxEnabled: boolean;
  onChangeMasterVolume: (vol: number) => void;
  onUpdateChannel: (id: AmbientChannelId, next: AmbientChannelState) => void;
  onToggleSfx: () => void;
  onStopAll: () => void;
  onClose: () => void;
}

const CHANNEL_META: {
  id: AmbientChannelId;
  label: string;
  subtitle: string;
  Icon: typeof Flame;
}[] = [
  { id: 'hearth', label: 'Great Hall Hearth', subtitle: 'Warm crackling fire', Icon: Flame },
  { id: 'rain', label: 'Highland Rain', subtitle: 'Rain on stone panes', Icon: CloudRain },
  { id: 'cauldron', label: 'Simmering Cauldron', subtitle: 'Soft dungeon bubbles', Icon: FlaskConical },
  { id: 'wind', label: 'Astronomy Wind', subtitle: 'High tower night breeze', Icon: Wind },
];

export function SoundMixerPopover({
  isOpen,
  masterVolume,
  channels,
  sfxEnabled,
  onChangeMasterVolume,
  onUpdateChannel,
  onToggleSfx,
  onStopAll,
  onClose,
}: SoundMixerPopoverProps) {
  if (!isOpen) return null;

  const anyActive = Object.values(channels).some((c) => c.enabled);

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/35 backdrop-blur-xs flex items-start justify-end p-3 sm:p-5 pt-14"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Castle Soundscape Mixer"
    >
      <div
        className="apple-popover w-full max-w-sm rounded-2xl p-4 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b pb-2.5"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
            <h2 className="text-[14px] font-semibold" style={{ color: 'var(--ink)' }}>
              Castle Soundscapes
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="apple-icon-btn w-7 h-7"
            aria-label="Close mixer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Master Volume */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            <span>Master Volume</span>
            <span className="tabular-nums">{Math.round(masterVolume * 100)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={masterVolume}
            onChange={(e) => onChangeMasterVolume(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* 4 Ambient Channels */}
        <div className="space-y-2.5">
          {CHANNEL_META.map(({ id, label, subtitle, Icon }) => {
            const ch = channels[id];
            return (
              <div
                key={id}
                className="rounded-xl p-2.5 border transition-colors"
                style={{
                  background: ch.enabled ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  borderColor: ch.enabled ? 'var(--accent-border)' : 'var(--hairline)',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <button
                    type="button"
                    onClick={() => onUpdateChannel(id, { ...ch, enabled: !ch.enabled })}
                    className="flex items-center gap-2.5 text-left min-w-0 flex-1"
                  >
                    <Icon
                      className="w-4 h-4 shrink-0"
                      style={{ color: ch.enabled ? 'var(--accent-ink)' : 'var(--ink-subtle)' }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>
                        {label}
                      </div>
                      <div className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                        {subtitle}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={ch.enabled}
                    data-checked={ch.enabled}
                    onClick={() => onUpdateChannel(id, { ...ch, enabled: !ch.enabled })}
                    className="apple-switch"
                    aria-label={`Toggle ${label}`}
                  >
                    <span className="apple-switch-thumb" />
                  </button>
                </div>

                <input
                  type="range"
                  min={0.05}
                  max={1}
                  step={0.05}
                  value={ch.volume}
                  disabled={!ch.enabled}
                  onChange={(e) =>
                    onUpdateChannel(id, { ...ch, volume: parseFloat(e.target.value) })
                  }
                  className="w-full accent-amber-500 cursor-pointer disabled:opacity-35"
                />
              </div>
            );
          })}
        </div>

        {/* UI SFX Toggle & Silence All */}
        <div
          className="pt-2.5 border-t flex items-center justify-between gap-2"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="flex items-center gap-2.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
            <button
              type="button"
              role="switch"
              aria-checked={sfxEnabled}
              data-checked={sfxEnabled}
              onClick={onToggleSfx}
              className="apple-switch"
              aria-label="Toggle UI Sound Effects"
            >
              <span className="apple-switch-thumb" />
            </button>
            <span>UI Sound Effects</span>
          </div>

          {anyActive && (
            <button
              type="button"
              onClick={onStopAll}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border"
              style={{ borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
            >
              <VolumeX className="w-3.5 h-3.5" />
              <span>Mute All</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
