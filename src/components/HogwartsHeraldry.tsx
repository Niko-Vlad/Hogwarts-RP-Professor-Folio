import { useState } from 'react';
import { HOUSE_THEMES, getCrestUrl } from '../data/themes';
import type { HouseTheme, SubjectId } from '../types/curriculum';

interface CrestMedallionProps {
  houseTheme: HouseTheme;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function CrestMedallion({ houseTheme, size = 'md', className = '' }: CrestMedallionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const meta = HOUSE_THEMES[houseTheme];
  const dims =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';

  return (
    <div
      className={`relative rounded-full shrink-0 overflow-hidden crest-ring flex items-center justify-center ${dims} ${className}`}
      title={`${meta.name} — ${meta.motto}`}
    >
      {!imgFailed ? (
        <img
          src={getCrestUrl(meta.crestFile)}
          alt={`${meta.name} Crest`}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover scale-105"
        />
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v10M8.5 10.5h7" />
        </svg>
      )}
    </div>
  );
}

export function HouseWatermark({ houseTheme }: { houseTheme: HouseTheme }) {
  const letter =
    houseTheme === 'gryffindor'
      ? 'G'
      : houseTheme === 'slytherin'
      ? 'S'
      : houseTheme === 'ravenclaw'
      ? 'R'
      : 'H';

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.045]"
    >
      <svg className="w-[380px] h-[380px] sm:w-[460px] sm:h-[460px]" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="0.9" />
        <path
          d="M100 26 L154 48 V94 C154 132 131 161 100 176 C69 161 46 132 46 94 V48 L100 26 Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M100 38 L142 55 V93 C142 124 123 148 100 161 C77 148 58 124 58 93 V55 L100 38 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line x1="100" y1="38" x2="100" y2="161" stroke="currentColor" strokeWidth="0.9" />
        <line x1="58" y1="95" x2="142" y2="95" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="100" cy="95" r="22" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.4" />
        <text
          x="100"
          y="104"
          textAnchor="middle"
          fontSize="26"
          fontFamily="Cinzel Decorative, Georgia, serif"
          fontWeight="700"
          fill="currentColor"
        >
          {letter}
        </text>
      </svg>
    </div>
  );
}

/**
 * Refined Victorian-Gothic Antique Brass Corner Filigree for Grimoire Folio Sheets
 */
export function FiligreeCorners() {
  const cornerSvg = (extraClass: string) => (
    <svg
      className={`no-print w-11 h-11 absolute pointer-events-none opacity-45 ${extraClass}`}
      style={{ color: 'var(--accent-ink)' }}
      viewBox="0 0 48 48"
      fill="none"
    >
      <path d="M4 26 V7 C4 5 5 4 7 4 H26" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M4 16 C11 16 16 11 16 4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M8 22 C14 21 21 14 22 8" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" opacity="0.72" />
      <circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" />
      <path d="M4 32 C6.5 31.5 9 29 9.5 26 M32 4 C31.5 6.5 29 9 26 9.5" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.65" />
    </svg>
  );

  return (
    <>
      {cornerSvg('top-1 left-1')}
      {cornerSvg('top-1 right-1 scale-x-[-1]')}
    </>
  );
}

/**
 * Ornate Victorian-Gothic Section Divider (Quill & Star Flourish) between Lesson Phases
 */
export function PhaseDivider() {
  return (
    <div className="no-print flex items-center gap-3 py-1 opacity-70" aria-hidden="true">
      <div
        className="h-px flex-1"
        style={{ background: 'linear-gradient(90deg, transparent, var(--accent-border))' }}
      />
      <svg
        className="w-16 h-4 shrink-0"
        viewBox="0 0 80 20"
        fill="none"
        style={{ color: 'var(--accent-ink)' }}
      >
        <path
          d="M4 10 C12 10 18 5 24 10 C18 15 12 10 4 10 Z"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.65"
        />
        <path
          d="M76 10 C68 10 62 5 56 10 C62 15 68 10 76 10 Z"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.65"
        />
        <path
          d="M40 3 L42.2 8 L47 10 L42.2 12 L40 17 L37.8 12 L33 10 L37.8 8 Z"
          fill="currentColor"
          fillOpacity="0.82"
        />
        <circle cx="29" cy="10" r="1.1" fill="currentColor" />
        <circle cx="51" cy="10" r="1.1" fill="currentColor" />
      </svg>
      <div
        className="h-px flex-1"
        style={{ background: 'linear-gradient(90deg, var(--accent-border), transparent)' }}
      />
    </div>
  );
}

/**
 * Layered 3D Embossed Crimson/Gold Hogwarts Wax Seal Ornament
 */
export function EmbossedWaxSeal({
  size = 'md',
  justStamped = false,
  className = '',
  label = 'H',
}: {
  size?: 'sm' | 'md' | 'lg';
  justStamped?: boolean;
  className?: string;
  label?: string;
}) {
  const sizeCls =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-16 h-16' : 'w-12 h-12';

  return (
    <div
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${sizeCls} ${
        justStamped ? 'wax-stamp-press' : ''
      } ${className}`}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md" fill="none">
        <defs>
          <radialGradient id="waxBodyGrad" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#c43440" />
            <stop offset="52%" stopColor="var(--seal-bg)" />
            <stop offset="100%" stopColor="var(--seal-dark)" />
          </radialGradient>
        </defs>
        {/* Scalloped Molten Wax Outer Rim */}
        <path
          d="M50 5 C57 4 63 9 70 10 C78 11 84 17 87 24 C92 30 95 38 93 45 C97 53 95 61 90 67 C91 75 86 81 79 85 C74 91 66 94 58 92 C51 96 43 95 36 91 C28 91 21 86 17 79 C10 74 7 66 9 58 C5 51 6 43 10 36 C10 28 15 21 22 17 C27 10 35 7 43 9 C45 6 47 5 50 5 Z"
          fill="url(#waxBodyGrad)"
          stroke="rgba(255, 224, 168, 0.35)"
          strokeWidth="1.2"
        />
        {/* Deep Inner Rim Bevel */}
        <circle
          cx="50"
          cy="50"
          r="30"
          fill="none"
          stroke="rgba(20, 6, 6, 0.42)"
          strokeWidth="3"
        />
        <circle
          cx="50"
          cy="50"
          r="28.5"
          fill="none"
          stroke="rgba(252, 226, 174, 0.55)"
          strokeWidth="1.1"
          strokeDasharray="3 2"
        />
        {/* Specular Wax Highlight */}
        <path
          d="M30 28 Q 42 20 58 24"
          stroke="rgba(255, 240, 210, 0.45)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Embossed Monogram */}
        <text
          x="50"
          y="58"
          textAnchor="middle"
          fontSize="26"
          fontFamily="Cinzel Decorative, Georgia, serif"
          fontWeight="700"
          fill="rgba(252, 232, 186, 0.9)"
        >
          {label}
        </text>
      </svg>
    </div>
  );
}

interface WaxDripSealProps {
  isTaught: boolean;
  justStamped: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export function WaxDripSeal({ isTaught, justStamped, onClick }: WaxDripSealProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={isTaught ? 'Click to remove Taught Wax Seal' : 'Click to stamp lesson as Taught'}
      className={`no-print wax-seal-btn ${justStamped ? 'wax-seal-just-stamped' : ''} relative w-20 h-20 rounded-full flex flex-col items-center justify-center text-center leading-tight shrink-0 self-start ${
        isTaught ? 'wax-seal-stamped' : 'wax-seal-unstamped'
      }`}
    >
      {isTaught && (
        <svg
          className="absolute -inset-1 w-[88px] h-[88px] pointer-events-none opacity-85"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M50 3 C57 3 62 7 68 8 C75 9 82 14 86 21 C91 27 95 34 94 42 C97 49 96 57 92 64 C92 72 87 79 80 84 C74 91 66 94 58 93 C51 97 43 96 36 92 C28 91 21 86 16 79 C10 74 6 66 7 58 C3 51 4 43 8 36 C8 28 13 21 20 16 C26 10 34 6 42 7 C45 4 47 3 50 3 Z"
            stroke="rgba(249, 230, 188, 0.35)"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>
      )}
      <span className="font-deco text-sm font-bold leading-none relative z-10">{isTaught ? '★' : '❖'}</span>
      <span className="font-cinzel text-[10px] font-bold tracking-widest uppercase mt-1 relative z-10">
        {isTaught ? 'Taught' : 'Stamp'}
      </span>
      <span className="font-cinzel text-[8px] tracking-wider uppercase opacity-80 mt-0.5 relative z-10">
        {isTaught ? 'Sealed' : 'Wax Seal'}
      </span>
    </button>
  );
}

export function SubjectMotif({ subjectId }: { subjectId: SubjectId }) {
  const common = 'no-print pointer-events-none select-none w-24 h-24 opacity-[0.09] shrink-0 hidden sm:block';

  switch (subjectId) {
    case 'astronomy':
      return (
        <svg className={common} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.4">
          <circle cx="50" cy="50" r="36" strokeDasharray="3 3" />
          <ellipse cx="50" cy="50" rx="44" ry="18" transform="rotate(-24 50 50)" />
          <circle cx="50" cy="50" r="7" fill="currentColor" fillOpacity="0.35" />
          <circle cx="23" cy="30" r="2.5" fill="currentColor" />
          <circle cx="78" cy="64" r="2" fill="currentColor" />
        </svg>
      );
    case 'potions':
      return (
        <svg className={common} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M30 46 H70 V54 C70 69 59 79 50 79 C41 79 30 69 30 54 Z" />
          <path d="M25 46 H75 M36 78 L31 89 M64 78 L69 89" />
          <path d="M44 34 C44 26 50 24 50 16 M57 37 C57 30 62 28 62 21" strokeLinecap="round" />
        </svg>
      );
    case 'herbology':
      return (
        <svg className={common} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 78 C30 48 52 26 78 22 C74 48 52 70 22 78 Z" />
          <path d="M22 78 L72 28 M40 60 L34 45 M55 45 L68 48" strokeLinecap="round" />
        </svg>
      );
    case 'divination':
      return (
        <svg className={common} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="50" cy="42" r="24" />
          <path d="M34 78 H66 L59 66 H41 L34 78 Z" />
          <path d="M38 38 C42 29 52 26 59 31" strokeLinecap="round" />
          <circle cx="50" cy="42" r="32" strokeDasharray="2 4" />
        </svg>
      );
    default:
      return (
        <svg className={common} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.4">
          <polygon points="50,12 60,38 88,38 65,55 74,82 50,66 26,82 35,55 12,38 40,38" />
          <circle cx="50" cy="50" r="28" strokeDasharray="3 3" />
        </svg>
      );
  }
}
