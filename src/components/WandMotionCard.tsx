import type { FlattenedLesson } from '../types/curriculum';

interface GestureSpec {
  name: string;
  cue: string;
  path: string;
  startX: number;
  startY: number;
}

function pickWandGesture(lesson: FlattenedLesson): GestureSpec | null {
  if (!['charms', 'dada', 'transfiguration'].includes(lesson.subjectId)) {
    return null;
  }

  const hay = `${lesson.title} ${lesson.canon} ${lesson.opening.hook}`.toLowerCase();

  if (hay.includes('leviosa') || hay.includes('swish') || hay.includes('feather')) {
    return {
      name: 'Swish & Flick',
      cue: 'Smooth downward curve followed by a crisp wrist flick upward.',
      path: 'M 14 48 Q 40 60 66 40 T 106 16',
      startX: 14,
      startY: 48,
    };
  }
  if (hay.includes('diffindo') || hay.includes('severing') || hay.includes('sectum')) {
    return {
      name: 'Crisp V-Slash',
      cue: 'Sharp diagonal downward cut turning cleanly upward at the tip.',
      path: 'M 20 16 L 60 54 L 100 18',
      startX: 20,
      startY: 16,
    };
  }
  if (hay.includes('protego') || hay.includes('shield') || hay.includes('duel') || hay.includes('patron')) {
    return {
      name: 'Protective Arc',
      cue: 'Firm upward sweep anchoring a curved barrier in front of the shoulder.',
      path: 'M 18 52 C 30 16, 90 16, 102 52',
      startX: 18,
      startY: 52,
    };
  }
  if (hay.includes('bubble') || hay.includes('immobulus') || hay.includes('cheering') || hay.includes('riddikulus')) {
    return {
      name: 'Sweeping Halo',
      cue: 'Wide circular loop ending with a decisive horizontal snap.',
      path: 'M 28 36 A 26 20 0 1 1 88 36 L 108 32',
      startX: 28,
      startY: 36,
    };
  }
  if (hay.includes('vera verto') || hay.includes('matchstick') || hay.includes('button') || hay.includes('pin cushion')) {
    return {
      name: 'Three-Tap & Spiral',
      cue: 'Tap cleanly to anchor form, then trace a calm clockwise spiral.',
      path: 'M 22 46 C 22 18, 86 18, 86 40 C 86 54, 46 54, 46 38 C 46 30, 66 30, 66 38',
      startX: 22,
      startY: 46,
    };
  }
  if (hay.includes('silencio') || hay.includes('expelliarmus') || hay.includes('stupefy') || hay.includes('flipendo')) {
    return {
      name: 'Forward Thrust',
      cue: 'Level, eye-line jab ending in a sudden sharp wrist stop.',
      path: 'M 16 36 L 78 36 L 98 22',
      startX: 16,
      startY: 36,
    };
  }

  return {
    name: 'Deliberate Arc',
    cue: 'Steady wrist pivot tracing an unbroken golden figure-eight.',
    path: 'M 20 36 C 20 14, 58 14, 60 36 C 62 58, 100 58, 100 36 C 100 14, 62 14, 60 36',
    startX: 20,
    startY: 36,
  };
}

export function WandMotionCard({ lesson }: { lesson: FlattenedLesson }) {
  const gesture = pickWandGesture(lesson);
  if (!gesture) return null;

  return (
    <div
      className="no-print rounded-xl px-3.5 py-2.5 border flex items-center gap-3.5"
      style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
    >
      <svg className="w-24 h-12 shrink-0" viewBox="0 0 120 68" fill="none" aria-label={`Wand diagram: ${gesture.name}`}>
        <path d={gesture.path} stroke="var(--hairline-strong)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d={gesture.path}
          stroke="var(--accent)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="wand-motion-path"
        />
        <circle cx={gesture.startX} cy={gesture.startY} r="3.2" style={{ fill: 'var(--accent)' }} />
      </svg>

      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
          Wand Form · {gesture.name}
        </div>
        <p className="text-[13px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
          {gesture.cue}
        </p>
      </div>
    </div>
  );
}
