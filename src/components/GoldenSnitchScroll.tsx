import { useEffect, useRef, useState } from 'react';
import { HOUSE_THEMES } from '../data/themes';
import type { HouseTheme } from '../types/curriculum';
import { emitWandSparks } from '../utils/sparks';

interface GoldenSnitchScrollProps {
  visible: boolean;
  houseTheme: HouseTheme;
  onCatchSnitch: (houseName: string) => void;
}

export function GoldenSnitchScroll({
  visible,
  houseTheme,
  onCatchSnitch,
}: GoldenSnitchScrollProps) {
  const [progress, setProgress] = useState(0);
  const [caughtPulse, setCaughtPulse] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!visible) return;
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        (document.documentElement.scrollHeight || 1) - (window.innerHeight || 1);
      const next = docHeight > 24 ? Math.max(0, Math.min(1, scrollTop / docHeight)) : 0;
      setProgress(next);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [visible]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!visible) return null;

  const houseName = HOUSE_THEMES[houseTheme].name;

  const handleCatch = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    emitWandSparks(rect.left + rect.width / 2, rect.top + rect.height / 2);
    setCaughtPulse(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCaughtPulse(false), 750);
    onCatchSnitch(houseName);
  };

  return (
    <div
      aria-label="Lesson Scroll Progress & Golden Snitch"
      className="no-print hidden lg:flex fixed right-3 top-24 bottom-24 z-20 flex-col items-center pointer-events-none select-none"
    >
      <div
        className="relative w-px flex-1"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, var(--accent-border) 14%, var(--accent-border) 86%, transparent 100%)',
        }}
      >
        <button
          type="button"
          onClick={handleCatch}
          data-no-candle-click
          title={`Lesson Progress: ${Math.round(progress * 100)}% — Click to catch the Golden Snitch!`}
          aria-label="Catch the Golden Snitch"
          className={`pointer-events-auto absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-6 flex items-center justify-center cursor-pointer transition-transform hover:scale-125 focus:outline-none ${
            caughtPulse ? 'scale-125' : ''
          }`}
          style={{ top: `${Math.round(8 + progress * 84)}%` }}
        >
          <svg
            viewBox="0 0 48 24"
            className="w-10 h-6 drop-shadow-sm overflow-visible"
            fill="none"
          >
            {/* Left Fluttering Wing */}
            <g className="snitch-wing-left" style={{ transformOrigin: '21px 12px' }}>
              <path
                d="M21 12 C14 5, 5 4, 2 9 C7 11, 13 13, 21 13 Z"
                fill="rgba(255, 248, 224, 0.85)"
                stroke="var(--accent-bright)"
                strokeWidth="0.9"
              />
            </g>
            {/* Right Fluttering Wing */}
            <g className="snitch-wing-right" style={{ transformOrigin: '27px 12px' }}>
              <path
                d="M27 12 C34 5, 43 4, 46 9 C41 11, 35 13, 27 13 Z"
                fill="rgba(255, 248, 224, 0.85)"
                stroke="var(--accent-bright)"
                strokeWidth="0.9"
              />
            </g>
            {/* Chased Gold Orb */}
            <defs>
              <radialGradient id="snitchOrbGrad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#fff3c4" />
                <stop offset="45%" stopColor="#e5b338" />
                <stop offset="100%" stopColor="#8d6210" />
              </radialGradient>
            </defs>
            <circle
              cx="24"
              cy="12"
              r="4.8"
              fill="url(#snitchOrbGrad)"
              stroke="#fff0b8"
              strokeWidth="0.7"
            />
            <path
              d="M21 10.5 Q 24 12.2 27 10.5"
              stroke="rgba(120, 74, 8, 0.55)"
              strokeWidth="0.7"
              fill="none"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
