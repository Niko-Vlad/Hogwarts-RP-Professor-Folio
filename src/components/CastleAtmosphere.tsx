import { useEffect, useState } from 'react';
import type { HouseTheme, SkyMode, SurfaceMode } from '../types/curriculum';
import type { AmbientChannelsMap } from './SoundMixerPopover';

interface CastleAtmosphereProps {
  enabled: boolean;
  surfaceMode: SurfaceMode;
  houseTheme: HouseTheme;
  skyMode?: SkyMode;
  ambientChannels?: AmbientChannelsMap;
}

type ResolvedSkyPhase = 'dawn' | 'day' | 'dusk' | 'night';

const CONSTELLATIONS = [
  {
    name: 'SIRIUS',
    labelX: 162,
    labelY: 56,
    points: [
      [132, 34],
      [152, 42],
      [172, 36],
      [164, 58],
      [182, 74],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [3, 4],
    ],
  },
  {
    name: 'DRACO',
    labelX: 432,
    labelY: 48,
    points: [
      [388, 30],
      [412, 22],
      [430, 34],
      [410, 44],
      [452, 52],
      [476, 40],
      [496, 56],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [2, 4],
      [4, 5],
      [5, 6],
    ],
  },
  {
    name: 'CYGNUS',
    labelX: 705,
    labelY: 44,
    points: [
      [682, 24],
      [704, 42],
      [726, 62],
      [678, 56],
      [732, 28],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [3, 1],
      [1, 4],
    ],
  },
  {
    name: 'ORION',
    labelX: 878,
    labelY: 64,
    points: [
      [854, 28],
      [892, 32],
      [866, 54],
      [874, 52],
      [882, 50],
      [858, 78],
      [898, 74],
    ],
    edges: [
      [0, 2],
      [1, 4],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
    ],
  },
] as const;

const RAIN_DROPS = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  side: i % 2 === 0 ? 'left' : 'right',
  offset: 1 + ((i * 7) % 14),
  delay: `${((i * 0.21) % 1.4).toFixed(2)}s`,
  duration: `${(0.75 + (i % 4) * 0.14).toFixed(2)}s`,
  height: 18 + (i % 3) * 8,
}));

export function resolveSkyPhase(skyMode: SkyMode = 'auto', date = new Date()): ResolvedSkyPhase {
  if (skyMode !== 'auto') return skyMode;
  const hour = date.getHours();
  if (hour >= 5 && hour < 8) return 'dawn';
  if (hour >= 8 && hour < 17) return 'day';
  if (hour >= 17 && hour < 21) return 'dusk';
  return 'night';
}

function getSkyWashStyle(phase: ResolvedSkyPhase, isDark: boolean, rainOn: boolean): string {
  if (rainOn) {
    return isDark
      ? 'linear-gradient(180deg, rgba(22, 34, 54, 0.22) 0%, rgba(18, 26, 42, 0.1) 38%, transparent 70%)'
      : 'linear-gradient(180deg, rgba(72, 88, 110, 0.08) 0%, rgba(72, 88, 110, 0.03) 36%, transparent 66%)';
  }
  switch (phase) {
    case 'dawn':
      return isDark
        ? 'linear-gradient(180deg, rgba(224, 152, 108, 0.065) 0%, rgba(224, 152, 108, 0.022) 32%, transparent 65%)'
        : 'linear-gradient(180deg, rgba(212, 138, 92, 0.055) 0%, rgba(212, 138, 92, 0.015) 32%, transparent 65%)';
    case 'day':
      return isDark
        ? 'linear-gradient(180deg, rgba(160, 185, 205, 0.045) 0%, rgba(160, 185, 205, 0.014) 30%, transparent 62%)'
        : 'linear-gradient(180deg, rgba(145, 175, 200, 0.04) 0%, rgba(145, 175, 200, 0.01) 30%, transparent 62%)';
    case 'dusk':
      return isDark
        ? 'radial-gradient(ellipse 85% 42% at 78% 12%, rgba(210, 135, 72, 0.06), transparent 72%), linear-gradient(180deg, rgba(150, 92, 130, 0.055) 0%, transparent 60%)'
        : 'linear-gradient(180deg, rgba(165, 105, 128, 0.04) 0%, rgba(205, 136, 76, 0.02) 34%, transparent 64%)';
    case 'night':
    default:
      return isDark
        ? 'linear-gradient(180deg, rgba(32, 44, 88, 0.07) 0%, rgba(28, 36, 68, 0.028) 36%, transparent 68%)'
        : 'linear-gradient(180deg, rgba(42, 54, 92, 0.035) 0%, transparent 58%)';
  }
}

export function CastleAtmosphere({
  enabled,
  surfaceMode,
  houseTheme,
  skyMode = 'auto',
  ambientChannels,
}: CastleAtmosphereProps) {
  const [tickHour, setTickHour] = useState(() => new Date());

  useEffect(() => {
    if (!enabled || skyMode !== 'auto') return;
    const id = window.setInterval(() => setTickHour(new Date()), 5 * 60 * 1000);
    return () => window.clearInterval(id);
  }, [enabled, skyMode]);

  if (!enabled) return null;

  const isDark = surfaceMode === 'dark';
  const phase = resolveSkyPhase(skyMode, tickHour);
  const rainOn = Boolean(ambientChannels?.rain?.enabled);
  const hearthOn = Boolean(ambientChannels?.hearth?.enabled);
  const windOn = Boolean(ambientChannels?.wind?.enabled);
  const cauldronOn = Boolean(ambientChannels?.cauldron?.enabled);

  const showConstellations = (phase === 'night' || phase === 'dusk') && !rainOn;
  const visibleConstellations =
    phase === 'night' ? CONSTELLATIONS : phase === 'dusk' ? CONSTELLATIONS.slice(0, 2) : [];
  const windowOpacity =
    phase === 'night' ? 0.56 : phase === 'dusk' ? 0.44 : phase === 'dawn' ? 0.25 : 0.14;

  return (
    <div
      aria-hidden="true"
      data-house-bg={houseTheme}
      data-sky-phase={phase}
      data-weather-rain={rainOn ? 'on' : 'off'}
      className="no-print fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Living Enchanted Ceiling Sky Horizon Wash */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{ backgroundImage: getSkyWashStyle(phase, isDark, rainOn) }}
      />

      {/* Hearth Firelight Corner Glow (when Hearth channel active) */}
      {hearthOn && (
        <div
          className="absolute inset-0 hearth-ambient-pulse"
          style={{
            backgroundImage: isDark
              ? 'radial-gradient(ellipse 46% 32% at 6% 96%, rgba(235, 134, 42, 0.16), transparent 72%), radial-gradient(ellipse 42% 30% at 94% 96%, rgba(214, 112, 34, 0.14), transparent 72%)'
              : 'radial-gradient(ellipse 42% 28% at 6% 96%, rgba(214, 128, 38, 0.08), transparent 72%), radial-gradient(ellipse 38% 26% at 94% 96%, rgba(196, 108, 32, 0.07), transparent 72%)',
          }}
        />
      )}

      {/* Cauldron Vapour Corner Shimmer (when Cauldron channel active) */}
      {cauldronOn && (
        <div
          className="absolute inset-0 cauldron-vapour-drift"
          style={{
            backgroundImage: isDark
              ? 'radial-gradient(ellipse 38% 28% at 10% 92%, rgba(76, 175, 130, 0.12), transparent 70%), radial-gradient(ellipse 38% 28% at 90% 92%, rgba(142, 108, 198, 0.1), transparent 70%)'
              : 'radial-gradient(ellipse 34% 24% at 10% 92%, rgba(44, 138, 96, 0.06), transparent 70%)',
          }}
        />
      )}

      {/* Distant Sheet Lightning Flash & Margin Rain Streaks (when Rain active) */}
      {rainOn && (
        <>
          <div className="castle-sheet-lightning absolute inset-0" />
          <div className="hidden md:block">
            {RAIN_DROPS.map((drop) => (
              <span
                key={drop.id}
                className="castle-rain-streak absolute top-0 w-px rounded-full"
                style={{
                  left: drop.side === 'left' ? `${drop.offset}%` : undefined,
                  right: drop.side === 'right' ? `${drop.offset}%` : undefined,
                  height: `${drop.height}px`,
                  background: isDark
                    ? 'linear-gradient(180deg, transparent, rgba(164, 206, 240, 0.32), transparent)'
                    : 'linear-gradient(180deg, transparent, rgba(64, 92, 122, 0.18), transparent)',
                  animationDelay: drop.delay,
                  animationDuration: drop.duration,
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* Drifting Mist Ribbons along Outer Vault (when Wind active) */}
      {windOn && (
        <div className="castle-wind-ribbons absolute inset-x-0 top-12 h-32 opacity-45">
          <svg className="w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="none">
            <path
              d="M-80 42 Q 180 12, 420 44 T 940 36 T 1280 48"
              stroke={isDark ? 'rgba(220, 208, 180, 0.16)' : 'rgba(92, 74, 52, 0.09)'}
              strokeWidth="1.4"
              strokeDasharray="16 24"
            />
            <path
              d="M-120 78 Q 220 52, 540 82 T 1040 70 T 1320 84"
              stroke={isDark ? 'rgba(220, 208, 180, 0.12)' : 'rgba(92, 74, 52, 0.07)'}
              strokeWidth="1"
              strokeDasharray="10 28"
            />
          </svg>
        </div>
      )}

      {/* Enchanted Great Hall Constellations (Night & Dusk) */}
      {showConstellations && (
        <svg
          className="absolute inset-x-0 top-10 w-full h-[140px] opacity-80"
          viewBox="0 0 1000 120"
          preserveAspectRatio="xMidYMin slice"
          fill="none"
        >
          {visibleConstellations.map((c) => (
            <g
              key={c.name}
              style={{ color: isDark ? 'var(--accent-bright)' : 'var(--ink-subtle)' }}
              opacity={isDark ? 0.55 : 0.25}
            >
              {c.edges.map(([a, b], idx) => {
                const pA = c.points[a];
                const pB = c.points[b];
                if (!pA || !pB) return null;
                return (
                  <line
                    key={idx}
                    x1={pA[0]}
                    y1={pA[1]}
                    x2={pB[0]}
                    y2={pB[1]}
                    stroke="currentColor"
                    strokeOpacity="0.28"
                    strokeWidth="0.65"
                    strokeDasharray="2.5 2.5"
                  />
                );
              })}
              {c.points.map(([px, py], pIdx) => (
                <circle
                  key={pIdx}
                  cx={px}
                  cy={py}
                  r={pIdx === 0 ? 1.8 : 1.15}
                  fill="currentColor"
                  className="castle-star"
                  style={{ animationDelay: `${(pIdx * 0.45).toFixed(2)}s` }}
                />
              ))}
              <text
                x={c.labelX}
                y={c.labelY}
                fontSize="6"
                letterSpacing="2"
                fontFamily="Cinzel Decorative, Georgia, serif"
                fill="currentColor"
                fillOpacity="0.34"
              >
                {c.name}
              </text>
            </g>
          ))}
        </svg>
      )}

      {/* Crisp Engraved Architectural Hogwarts Silhouette + Viaduct + Black Lake */}
      <svg
        viewBox="0 0 960 270"
        fill="none"
        className={`absolute bottom-0 right-0 w-[720px] sm:w-[920px] max-w-[94vw] h-auto transition-opacity duration-500 ${
          isDark ? 'opacity-[0.11]' : 'opacity-[0.075]'
        }`}
        style={{ color: isDark ? '#ebd089' : '#3a2a18' }}
      >
        <defs>
          <linearGradient id="castleSilhouetteFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.96" />
            <stop offset="78%" stopColor="currentColor" stopOpacity="0.78" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Cliff Mass & Castle Superstructure (Owlery -> Great Hall -> Grand Staircase Tower -> Astronomy Tower -> Bell Towers) */}
        <path
          d="M70 255 L110 226 L152 214 L172 174 L178 134 L188 106 L198 134 L204 174 L228 174 L240 144 L252 174 L276 174 L276 130 L286 102 L292 68 L298 102 L308 130 L308 164 L344 164 L344 114 L360 72 L374 44 L388 72 L404 114 L404 150 L440 150 L440 100 L452 56 L464 20 L476 56 L488 100 L488 144 L526 144 L538 118 L550 144 L584 144 L584 82 L598 46 L612 82 L612 140 L648 140 L662 110 L674 68 L686 110 L700 144 L734 144 L742 122 L750 144 L782 152 L796 116 L806 86 L816 116 L830 158 L882 184 L924 218 L960 238 L960 270 L70 270 Z"
          fill="url(#castleSilhouetteFade)"
        />

        {/* Delicate Battlements & Needle Spires */}
        <path
          d="M292 68 V46 M374 44 V24 M464 20 V4 M598 46 V28 M674 68 V48 M806 86 V64"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Viaduct Courtyard Arches */}
        <g stroke="currentColor" strokeOpacity="0.45" strokeWidth="2.2">
          <path d="M136 226 H340" />
          <path d="M158 226 V254 M192 226 V254 M226 226 V254 M260 226 V254 M294 226 V254 M326 226 V254" />
        </g>

        {/* Warm Illuminated Lancet Windows (flickering by Sky Phase) */}
        <g fill="currentColor" fillOpacity={windowOpacity}>
          {/* Grand Staircase & Great Hall lancets */}
          <rect x="460" y="92" width="3.5" height="11" rx="1.75" />
          <rect x="468" y="92" width="3.5" height="11" rx="1.75" />
          <rect x="460" y="114" width="3.5" height="11" rx="1.75" />
          <rect x="468" y="114" width="3.5" height="11" rx="1.75" />
          <rect x="366" y="102" width="4" height="12" rx="2" />
          <rect x="376" y="102" width="4" height="12" rx="2" />
          {/* Astronomy & Bell tower lights */}
          <rect x="596" y="96" width="3.5" height="10" rx="1.75" />
          <rect x="672" y="114" width="3" height="9" rx="1.5" />
          <rect x="290" y="114" width="3" height="9" rx="1.5" />
          <rect x="804" y="128" width="3" height="8" rx="1.5" />
          {/* Great Hall row */}
          <rect x="526" y="162" width="3.5" height="12" rx="1.75" />
          <rect x="536" y="162" width="3.5" height="12" rx="1.75" />
          <rect x="546" y="162" width="3.5" height="12" rx="1.75" />
          <rect x="556" y="162" width="3.5" height="12" rx="1.75" />
        </g>

        {/* Black Lake Surface Shimmer & Tower Reflections */}
        <g stroke="currentColor" strokeLinecap="round">
          <path d="M180 256 H920" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="22 12" />
          <path d="M310 262 H870" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="14 16" />
          <path d="M440 267 H790" strokeOpacity="0.16" strokeWidth="0.9" strokeDasharray="8 18" />
        </g>
      </svg>
    </div>
  );
}
