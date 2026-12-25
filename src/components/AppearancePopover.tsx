import { useState } from 'react';
import { BatteryLow, Castle, Flame, Moon, Sparkles, Sun, Type, Volume2 } from 'lucide-react';
import { HOUSE_THEMES, HOUSE_THEME_ORDER, getCrestUrl } from '../data/themes';
import type {
  HouseTheme,
  ReadingFontFamily,
  ReadingFontSize,
  ReadingWidth,
  SkyMode,
  SurfaceMode,
} from '../types/curriculum';
import { resolveSkyPhase } from './CastleAtmosphere';

interface AppearancePopoverProps {
  isOpen: boolean;
  houseTheme: HouseTheme;
  surfaceMode: SurfaceMode;
  readingFontSize: ReadingFontSize;
  readingFontFamily: ReadingFontFamily;
  readingWidth: ReadingWidth;
  castleAtmosphereEnabled: boolean;
  skyMode: SkyMode;
  lowResourceMode: boolean;
  onToggleLowResource: () => void;
  candlesEnabled: boolean;
  wandTrailEnabled: boolean;
  sfxEnabled: boolean;
  onChangeHouse: (house: HouseTheme) => void;
  onSetSurface: (mode: SurfaceMode) => void;
  onSetReadingFontSize: (size: ReadingFontSize) => void;
  onSetReadingFontFamily: (family: ReadingFontFamily) => void;
  onSetReadingWidth: (width: ReadingWidth) => void;
  onToggleCastleAtmosphere: () => void;
  onSetSkyMode: (mode: SkyMode) => void;
  onToggleCandles: () => void;
  onToggleWandTrail: () => void;
  onToggleSfx: () => void;
  onClose: () => void;
}

export function AppearancePopover({
  isOpen,
  houseTheme,
  surfaceMode,
  readingFontSize,
  readingFontFamily,
  readingWidth,
  castleAtmosphereEnabled,
  skyMode,
  lowResourceMode,
  onToggleLowResource,
  candlesEnabled,
  wandTrailEnabled,
  sfxEnabled,
  onChangeHouse,
  onSetSurface,
  onSetReadingFontSize,
  onSetReadingFontFamily,
  onSetReadingWidth,
  onToggleCastleAtmosphere,
  onSetSkyMode,
  onToggleCandles,
  onToggleWandTrail,
  onToggleSfx,
  onClose,
}: AppearancePopoverProps) {
  const [tab, setTab] = useState<'style' | 'magic'>('style');

  if (!isOpen) return null;

  return (
    <>
      <div className="no-print fixed inset-0 z-40" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-label="Theme Studio: Style and Castle Magic"
        className="no-print apple-popover fixed top-[56px] right-3 sm:right-5 z-50 w-[322px] max-w-[95vw] max-h-[calc(100dvh-68px)] overflow-y-auto rounded-2xl p-3.5 space-y-3.5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 2-Tab Segmented Switcher */}
        <div className="apple-segmented w-full">
          <button
            type="button"
            data-active={tab === 'style'}
            onClick={() => setTab('style')}
            className="apple-segmented-item flex-1 py-1.5 text-xs"
          >
            Style &amp; Type
          </button>
          <button
            type="button"
            data-active={tab === 'magic'}
            onClick={() => setTab('magic')}
            className="apple-segmented-item flex-1 py-1.5 text-xs"
          >
            Castle &amp; Magic
          </button>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[13px] font-medium" style={{ color: 'var(--ink)' }}>
              <BatteryLow className="w-4 h-4" aria-hidden="true" />
              Low resource mode
            </div>
            <p id="resource-hint" className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
              {lowResourceMode ? 'Visual effects paused. Turn off to restore your settings.' : 'Pause visual effects and blur while playing.'}
            </p>
          </div>
          <button type="button" role="switch" aria-label="Low resource mode" aria-describedby="resource-hint"
            aria-checked={lowResourceMode} data-checked={lowResourceMode}
            onClick={onToggleLowResource} className="apple-switch shrink-0">
            <span className="apple-switch-thumb" />
          </button>
        </div>

        {tab === 'style' ? (
          <div className="space-y-3.5">
            {/* Reading Surface */}
            <div className="apple-segmented w-full">
              <button
                type="button"
                data-active={surfaceMode === 'dark'}
                onClick={() => onSetSurface('dark')}
                className="apple-segmented-item flex-1 py-1.5 px-2.5 flex items-center justify-center gap-1.5"
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark Desk</span>
              </button>
              <button
                type="button"
                data-active={surfaceMode === 'parchment'}
                onClick={() => onSetSurface('parchment')}
                className="apple-segmented-item flex-1 py-1.5 px-2.5 flex items-center justify-center gap-1.5"
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Warm Parchment</span>
              </button>
            </div>

            {/* 4 House Crest Chips in a Compact Row */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-0.5 text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
                <span className="font-semibold uppercase tracking-wider">House Crest</span>
                <span style={{ color: 'var(--ink-muted)' }}>{HOUSE_THEMES[houseTheme].name}</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {HOUSE_THEME_ORDER.map((id) => {
                  const meta = HOUSE_THEMES[id];
                  const active = id === houseTheme;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeHouse(id)}
                      title={`${meta.name} — ${meta.motto}`}
                      className="rounded-xl p-1.5 border flex flex-col items-center gap-1 transition-colors folio-hover"
                      style={{
                        background: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                        borderColor: active ? 'var(--accent)' : 'var(--hairline)',
                        color: active ? 'var(--accent-ink)' : 'var(--ink-muted)',
                      }}
                    >
                      <img
                        src={getCrestUrl(meta.crestFile)}
                        alt={meta.name}
                        className="w-7 h-7 rounded-full object-cover border"
                        style={{ borderColor: active ? 'var(--accent)' : 'var(--hairline-strong)' }}
                      />
                      <span className="text-[10px] font-semibold truncate w-full text-center">
                        {meta.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Typography (Aa) */}
            <div className="space-y-2 pt-2.5 border-t" style={{ borderColor: 'var(--hairline)' }}>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-0.5" style={{ color: 'var(--ink-subtle)' }}>
                <Type className="w-3 h-3" />
                <span>Typography (Aa)</span>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <div className="apple-segmented w-full">
                  {(
                    [
                      { id: 'sm', label: 'A-' },
                      { id: 'md', label: 'A' },
                      { id: 'lg', label: 'A+' },
                    ] as const
                  ).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      data-active={readingFontSize === s.id}
                      onClick={() => onSetReadingFontSize(s.id)}
                      className="apple-segmented-item flex-1 py-1 text-xs"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <div className="apple-segmented w-full">
                  <button
                    type="button"
                    data-active={readingFontFamily === 'serif'}
                    onClick={() => onSetReadingFontFamily('serif')}
                    className="apple-segmented-item flex-1 py-1 text-xs font-prose"
                  >
                    Serif
                  </button>
                  <button
                    type="button"
                    data-active={readingFontFamily === 'sans'}
                    onClick={() => onSetReadingFontFamily('sans')}
                    className="apple-segmented-item flex-1 py-1 text-xs font-ui"
                  >
                    Sans
                  </button>
                </div>
              </div>

              <div className="apple-segmented w-full">
                {(
                  [
                    { id: 'narrow', label: 'Narrow' },
                    { id: 'comfortable', label: 'Standard' },
                    { id: 'wide', label: 'Wide' },
                  ] as const
                ).map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    data-active={readingWidth === w.id}
                    onClick={() => onSetReadingWidth(w.id)}
                    className="apple-segmented-item flex-1 py-1 text-[11.5px]"
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <fieldset disabled={lowResourceMode} className="space-y-3 disabled:opacity-60">
              <div className="flex items-center justify-between gap-2 px-0.5 py-0.5">
                <span className="flex items-center gap-2 text-[13px]" style={{ color: 'var(--ink)' }}>
                  <Castle className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
                  <span>Castle Skyline &amp; Owls</span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={castleAtmosphereEnabled}
                  aria-label="Toggle Castle Atmosphere"
                  data-checked={castleAtmosphereEnabled}
                  onClick={onToggleCastleAtmosphere}
                  className="apple-switch"
                >
                  <span className="apple-switch-thumb" />
                </button>
              </div>

              {castleAtmosphereEnabled && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] px-0.5" style={{ color: 'var(--ink-muted)' }}>
                    <span>Castle Sky</span>
                    <span>
                      {skyMode === 'auto'
                        ? `Auto (${resolveSkyPhase('auto').replace(/^./, (c) => c.toUpperCase())})`
                        : skyMode.replace(/^./, (c) => c.toUpperCase())}
                    </span>
                  </div>
                  <div className="apple-segmented w-full" role="group" aria-label="Castle Sky Time">
                    {(
                      [
                        { id: 'auto', label: 'Auto' },
                        { id: 'dawn', label: 'Dawn' },
                        { id: 'day', label: 'Day' },
                        { id: 'dusk', label: 'Dusk' },
                        { id: 'night', label: 'Night' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        data-active={skyMode === opt.id}
                        onClick={() => onSetSkyMode(opt.id)}
                        className="apple-segmented-item flex-1 py-1 text-[11px]"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 px-0.5 py-0.5">
                <span className="flex items-center gap-2 text-[13px]" style={{ color: 'var(--ink)' }}>
                  <Flame className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
                  <span>Floating Candles</span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={candlesEnabled}
                  aria-label="Toggle Floating Candles"
                  data-checked={candlesEnabled}
                  onClick={onToggleCandles}
                  className="apple-switch"
                >
                  <span className="apple-switch-thumb" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 px-0.5 py-0.5">
                <span className="flex items-center gap-2 text-[13px]" style={{ color: 'var(--ink)' }}>
                  <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
                  <span>Wand Spark Trail</span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={wandTrailEnabled}
                  aria-label="Toggle Wand Spark Trail"
                  data-checked={wandTrailEnabled}
                  onClick={onToggleWandTrail}
                  className="apple-switch"
                >
                  <span className="apple-switch-thumb" />
                </button>
              </div>
            </fieldset>

            <div className="flex items-center justify-between gap-2 px-0.5 py-0.5">
              <span className="flex items-center gap-2 text-[13px]" style={{ color: 'var(--ink)' }}>
                <Volume2 className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
                <span>Enchanted SFX</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={sfxEnabled}
                aria-label="Toggle Enchanted SFX"
                data-checked={sfxEnabled}
                onClick={onToggleSfx}
                className="apple-switch"
              >
                <span className="apple-switch-thumb" />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
