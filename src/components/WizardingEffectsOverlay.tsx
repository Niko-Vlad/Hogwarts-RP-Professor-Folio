import { useMemo } from 'react';
import { Sparkles, X } from 'lucide-react';
import type { HouseTheme, RosterStudent } from '../types/curriculum';
import { emitWandSparks } from '../utils/sparks';

interface WizardingEffectsOverlayProps {
  houseTheme: HouseTheme;
  marauderMapActive: boolean;
  peevesActive: boolean;
  lowResourceMode: boolean;
  patronusPulseId: number;
  owlFlightId: number;
  timeTurnerPulseId: number;
  obliviatePulseId: number;
  rosterStudents: RosterStudent[];
  onDismissPeeves: () => void;
  onDismissMarauder: () => void;
}

const DEFAULT_CASTLE_WALKERS = [
  'Headmaster Phineas Nigellus Black',
  'The Fat Friar',
  'The Grey Lady',
  'Nearly Headless Nick',
  'Peeves the Poltergeist',
];

function HousePatronusSvg({ houseTheme }: { houseTheme: HouseTheme }) {
  // Iconic silver Patronus silhouettes matched to each Hogwarts House
  switch (houseTheme) {
    case 'slytherin':
      // Silver Serpent
      return (
        <svg viewBox="0 0 180 120" className="w-48 h-32" fill="none">
          <path
            d="M22 86 C48 96, 66 56, 94 64 C118 70, 128 36, 152 30 C162 28, 170 34, 162 42 C152 46, 146 38, 138 46"
            stroke="url(#patronusSilver)"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <circle cx="155" cy="33" r="2.2" fill="#ffffff" />
          <path d="M165 37 L174 34 M165 37 L173 41" stroke="#e0f2fe" strokeWidth="1.4" strokeLinecap="round" />
          <defs>
            <linearGradient id="patronusSilver" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.3" />
              <stop offset="60%" stopColor="#e0f2fe" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'ravenclaw':
      // Soaring Eagle
      return (
        <svg viewBox="0 0 180 120" className="w-48 h-32" fill="none">
          <path
            d="M16 66 C48 24, 78 28, 96 54 C114 26, 148 24, 168 58 C142 52, 118 58, 98 76 C74 58, 46 54, 16 66 Z"
            fill="url(#patronusEagle)"
            stroke="#f0f9ff"
            strokeWidth="2"
          />
          <path d="M98 74 L110 88 L90 84 Z" fill="#e0f2fe" />
          <defs>
            <linearGradient id="patronusEagle" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'hufflepuff':
      // Loyal Leaping Badger
      return (
        <svg viewBox="0 0 180 120" className="w-48 h-32" fill="none">
          <path
            d="M28 76 C44 56, 78 52, 112 58 C128 52, 146 52, 158 62 C152 72, 134 74, 120 76 L128 92 M98 76 L92 92 M58 76 L48 92 M36 74 L20 68"
            stroke="url(#patronusBadger)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="patronusBadger" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.96" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'gryffindor':
    default:
      // Prancing Stag with Antlers
      return (
        <svg viewBox="0 0 190 130" className="w-52 h-36" fill="none">
          <path
            d="M36 88 C62 72, 92 70, 122 66 L138 42 C142 36, 150 38, 154 44 L144 52 C136 62, 134 72, 128 84 L142 108 M112 80 L108 112 M66 86 L54 114 M44 86 L30 104"
            stroke="url(#patronusStag)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Branching Antlers */}
          <path
            d="M142 38 C134 24, 122 18, 112 14 M130 25 L134 12 M147 36 C154 22, 162 16, 172 12 M158 22 L168 24"
            stroke="#f0f9ff"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="patronusStag" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.35" />
              <stop offset="70%" stopColor="#e0f2fe" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
        </svg>
      );
  }
}

export function WizardingEffectsOverlay({
  houseTheme,
  marauderMapActive,
  peevesActive,
  lowResourceMode,
  patronusPulseId,
  owlFlightId,
  timeTurnerPulseId,
  obliviatePulseId,
  rosterStudents,
  onDismissPeeves,
  onDismissMarauder,
}: WizardingEffectsOverlayProps) {
  const walkers = useMemo(() => {
    const studentNames = rosterStudents.slice(0, 3).map((s) => s.name);
    return [...studentNames, ...DEFAULT_CASTLE_WALKERS].slice(0, 5);
  }, [rosterStudents]);

  return (
    <div
      className="no-print fixed inset-0 pointer-events-none z-40 overflow-hidden select-none"
    >
      {/* 1. Animated Owl Post Barn Owl Carrying Wax-Sealed Scroll */}
      {!lowResourceMode && owlFlightId > 0 && (
        <div
          aria-hidden="true"
          key={`owl-${owlFlightId}`}
          className="owl-swoop-flight fixed top-[10%] left-0 z-40 flex items-center gap-1"
        >
          <svg className="w-24 h-16 drop-shadow-lg" viewBox="0 0 120 72" fill="none">
            {/* Swept Owl Wings */}
            <path
              d="M8 38 C28 10, 48 14, 60 32 C72 14, 92 10, 112 38 C90 28, 74 32, 60 44 C46 32, 30 28, 8 38 Z"
              fill="#f3e6cf"
              stroke="#6c4d2d"
              strokeWidth="1.8"
            />
            <ellipse cx="60" cy="36" rx="10" ry="12" fill="#e6d2b2" stroke="#6c4d2d" strokeWidth="1.5" />
            <circle cx="56" cy="30" r="1.6" fill="#2c1e12" />
            <circle cx="64" cy="30" r="1.6" fill="#2c1e12" />
            <polygon points="60,32 58,36 62,36" fill="#b47924" />
            {/* Wax-Sealed Scroll Clutched in Talons */}
            <rect x="44" y="47" width="32" height="10" rx="3" fill="#f7eed7" stroke="#8f6b36" strokeWidth="1.3" />
            <circle cx="60" cy="52" r="3.4" fill="#991b1b" stroke="#f5d07a" strokeWidth="0.9" />
          </svg>
        </div>
      )}

      {/* 2. Expecto Patronum Silver Guardian Mist Wave */}
      {!lowResourceMode && patronusPulseId > 0 && (
        <div aria-hidden="true" key={`patronus-${patronusPulseId}`} className="fixed inset-0 z-40">
          <div
            className="absolute inset-0 transition-opacity duration-1000"
            style={{
              background:
                'radial-gradient(ellipse 75% 55% at 50% 48%, rgba(186, 230, 253, 0.22), rgba(147, 197, 253, 0.06) 60%, transparent 80%)',
            }}
          />
          <div
            className="patronus-glide fixed top-[28%] left-0 flex items-center"
            style={{ filter: 'drop-shadow(0 0 24px rgba(186, 230, 253, 0.85))' }}
          >
            <HousePatronusSvg houseTheme={houseTheme} />
          </div>
        </div>
      )}

      {/* 3. Spinning Time-Turner Medallion */}
      {!lowResourceMode && timeTurnerPulseId > 0 && (
        <div
          aria-hidden="true"
          key={`tt-${timeTurnerPulseId}`}
          className="fixed inset-0 z-40 flex items-center justify-center"
        >
          <div className="time-turner-spin w-36 h-36 rounded-full flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-36 h-36 drop-shadow-xl" fill="none">
              <circle cx="60" cy="60" r="52" stroke="#ebd089" strokeWidth="2.5" />
              <circle cx="60" cy="60" r="41" stroke="#c9a24b" strokeWidth="1.8" strokeDasharray="5 3" />
              <circle cx="60" cy="60" r="29" stroke="#f5dc99" strokeWidth="1.6" />
              <polygon points="48,38 72,38 60,60" fill="rgba(251, 219, 128, 0.45)" stroke="#ebd089" strokeWidth="1.3" />
              <polygon points="48,82 72,82 60,60" fill="rgba(251, 219, 128, 0.45)" stroke="#ebd089" strokeWidth="1.3" />
            </svg>
          </div>
        </div>
      )}

      {/* 4. Obliviate Purely Visual Memory Ripple */}
      {!lowResourceMode && obliviatePulseId > 0 && (
        <div
          aria-hidden="true"
          key={`obl-${obliviatePulseId}`}
          className="fixed inset-0 z-40 flex items-center justify-center"
        >
          <div
            className="obliviate-ripple w-96 h-96 rounded-full border-2"
            style={{
              borderColor: 'rgba(219, 234, 254, 0.65)',
              background:
                'radial-gradient(circle, rgba(226, 232, 240, 0.34) 0%, rgba(191, 219, 254, 0.14) 55%, transparent 75%)',
              boxShadow: '0 0 60px rgba(226, 232, 240, 0.45)',
            }}
          />
        </div>
      )}

      {/* 5. Marauder's Map Footprints & Name Banners in Outer Margins (zero sidebar overlap) */}
      {marauderMapActive && (
        <div className="hidden lg:block fixed inset-0 z-20 pointer-events-none">
          {walkers.map((name, idx) => {
            const onLeftClear = idx % 2 === 1;
            const topPct = 15 + idx * 13;
            return (
              <div
                key={name}
                aria-hidden="true"
                className={`marauder-footprint fixed flex items-center gap-2 ${
                  onLeftClear ? 'hidden 2xl:flex' : 'flex'
                }`}
                style={{
                  top: `${topPct}%`,
                  left: onLeftClear ? '296px' : undefined,
                  right: onLeftClear ? undefined : '28px',
                  animationDelay: `${idx * 0.9}s`,
                }}
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--accent-ink)' }}>
                  <ellipse cx="8" cy="9" rx="2.4" ry="4.5" transform="rotate(-10 8 9)" />
                  <ellipse cx="16" cy="14" rx="2.4" ry="4.5" transform="rotate(8 16 14)" />
                </svg>
                <span
                  className="font-epigraph italic text-[11.5px] px-2.5 py-0.5 rounded-full border shadow-xs"
                  style={{
                    background: 'var(--surface-popover)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--ink)',
                  }}
                >
                  {name}
                </span>
              </div>
            );
          })}

          <button
            type="button"
            onClick={onDismissMarauder}
            data-no-candle-click
            className="pointer-events-auto fixed bottom-20 right-7 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-cinzel font-semibold border shadow-md folio-hover"
            style={{
              background: 'var(--surface-popover)',
              borderColor: 'var(--accent-border)',
              color: 'var(--accent-ink)',
            }}
          >
            <Sparkles className="w-3 h-3" />
            <span>Mischief Managed</span>
          </button>
        </div>
      )}

      {/* 6. Peeves Poltergeist Cheeky Prank Note */}
      {peevesActive && (
        <div
          className="pointer-events-auto fixed bottom-20 right-5 z-40 max-w-[260px] rounded-xl p-3 border shadow-xl rotate-2 transition-transform hover:rotate-0"
          style={{
            background: 'var(--surface-popover)',
            borderColor: 'var(--accent-border)',
            color: 'var(--ink)',
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div
                className="font-cinzel text-[11px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--accent-ink)' }}
              >
                Peeves wuz ’ere!
              </div>
              <p className="font-epigraph italic text-xs mt-1 leading-snug" style={{ color: 'var(--ink-muted)' }}>
                “Oi Prof! Turned one o’ your floating candles upside down! Click here to shoo me off.”
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                emitWandSparks(e.clientX, e.clientY);
                onDismissPeeves();
              }}
              aria-label="Banish Peeves"
              className="apple-icon-btn w-6 h-6 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={(e) => {
              emitWandSparks(e.clientX, e.clientY);
              onDismissPeeves();
            }}
            className="mt-2 w-full py-1 rounded-lg text-[11px] font-semibold folio-cta"
          >
            Finite! Banish Peeves
          </button>
        </div>
      )}
    </div>
  );
}
