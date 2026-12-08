import type { SubjectId, SurfaceMode } from '../types/curriculum';

interface SubjectMagicLayerProps {
  activeSubjectId: SubjectId;
  surfaceMode: SurfaceMode;
  enabled: boolean;
}

export function SubjectMagicLayer({
  activeSubjectId,
  surfaceMode,
  enabled,
}: SubjectMagicLayerProps) {
  if (!enabled) return null;

  const isDark = surfaceMode === 'dark';
  const strokeColor = isDark ? 'var(--accent-bright)' : 'var(--accent-ink)';
  const baseOpacity = isDark ? 'opacity-[0.22]' : 'opacity-[0.14]';

  return (
    <div
      aria-hidden="true"
      data-subject-magic={activeSubjectId}
      className="no-print fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Astronomy: Slow Rotating Brass Celestial Astrolabe & Meridian Rings */}
      {activeSubjectId === 'astronomy' && (
        <svg
          className={`hidden md:block absolute top-16 right-6 w-48 h-48 subject-magic-spin-slow ${baseOpacity}`}
          viewBox="0 0 200 200"
          fill="none"
          style={{ color: strokeColor }}
        >
          <circle cx="100" cy="100" r="84" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 5" />
          <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="1.1" />
          <ellipse cx="100" cy="100" rx="86" ry="30" transform="rotate(-28 100 100)" stroke="currentColor" strokeWidth="0.9" />
          <ellipse cx="100" cy="100" rx="86" ry="30" transform="rotate(34 100 100)" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="100" cy="100" r="9" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="164" cy="54" r="3" fill="currentColor" />
          <circle cx="38" cy="142" r="2.2" fill="currentColor" />
        </svg>
      )}

      {/* Potions: Rising Iridescent Cauldron Vapour Curls & Micro Bubbles */}
      {activeSubjectId === 'potions' && (
        <svg
          className={`hidden md:block absolute bottom-16 right-8 w-44 h-64 subject-magic-float ${baseOpacity}`}
          viewBox="0 0 160 220"
          fill="none"
          style={{ color: strokeColor }}
        >
          <path d="M58 210 C42 178, 76 154, 56 122 C40 94, 72 68, 54 34" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="5 4" />
          <path d="M98 214 C114 182, 82 152, 102 118 C118 88, 88 58, 106 24" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          <circle cx="62" cy="158" r="4" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="92" cy="126" r="5.5" stroke="currentColor" strokeWidth="1" />
          <circle cx="72" cy="84" r="3" fill="currentColor" fillOpacity="0.45" />
          <circle cx="104" cy="58" r="2.5" stroke="currentColor" strokeWidth="1" />
        </svg>
      )}

      {/* Defence Against the Dark Arts: Rotating Ward Rune Ring */}
      {activeSubjectId === 'dada' && (
        <svg
          className={`hidden md:block absolute top-20 right-8 w-44 h-44 subject-magic-spin-slow ${baseOpacity}`}
          viewBox="0 0 180 180"
          fill="none"
          style={{ color: strokeColor }}
        >
          <circle cx="90" cy="90" r="74" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
          <polygon points="90,22 149,124 31,124" stroke="currentColor" strokeWidth="1" />
          <polygon points="90,158 149,56 31,56" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.7" />
          <circle cx="90" cy="90" r="30" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="90" cy="90" r="4" fill="currentColor" />
        </svg>
      )}

      {/* Charms: Floating Feathers & Starlight Flourishes */}
      {activeSubjectId === 'charms' && (
        <svg
          className={`hidden md:block absolute top-20 right-10 w-44 h-52 subject-magic-float ${baseOpacity}`}
          viewBox="0 0 170 200"
          fill="none"
          style={{ color: strokeColor }}
        >
          <path d="M36 138 C52 92, 92 52, 134 36 C122 82, 84 118, 36 138 Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M30 144 L134 36" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M58 112 C48 102, 54 90, 66 96" stroke="currentColor" strokeWidth="0.9" />
          <path d="M114 148 L119 138 L124 148 L134 153 L124 158 L119 168 L114 158 L104 153 Z" stroke="currentColor" strokeWidth="1" />
          <circle cx="48" cy="56" r="2.2" fill="currentColor" />
          <circle cx="142" cy="94" r="1.8" fill="currentColor" />
        </svg>
      )}

      {/* Transfiguration: Nested Geometric Alchemy Mandala */}
      {activeSubjectId === 'transfiguration' && (
        <svg
          className={`hidden md:block absolute top-20 right-8 w-44 h-44 subject-magic-spin-slow ${baseOpacity}`}
          viewBox="0 0 180 180"
          fill="none"
          style={{ color: strokeColor }}
        >
          <circle cx="90" cy="90" r="76" stroke="currentColor" strokeWidth="1" />
          <rect x="36" y="36" width="108" height="108" stroke="currentColor" strokeWidth="0.95" transform="rotate(45 90 90)" />
          <rect x="44" y="44" width="92" height="92" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="90" cy="90" r="32" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <polygon points="90,52 123,112 57,112" stroke="currentColor" strokeWidth="1" />
        </svg>
      )}

      {/* Herbology: Botanical Dittany & Mandrake Leaf Engravings */}
      {activeSubjectId === 'herbology' && (
        <svg
          className={`hidden md:block absolute bottom-20 right-8 w-44 h-56 subject-magic-float ${baseOpacity}`}
          viewBox="0 0 170 210"
          fill="none"
          style={{ color: strokeColor }}
        >
          <path d="M40 190 C54 134, 88 86, 134 40" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M62 146 C38 124, 40 94, 68 92 C78 114, 72 134, 62 146 Z" stroke="currentColor" strokeWidth="1.1" />
          <path d="M88 114 C118 112, 134 86, 114 68 C94 74, 86 96, 88 114 Z" stroke="currentColor" strokeWidth="1.1" />
          <path d="M112 72 C92 52, 98 28, 126 28 C132 48, 124 64, 112 72 Z" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="52" cy="54" r="2" fill="currentColor" />
          <circle cx="136" cy="144" r="2.2" fill="currentColor" />
        </svg>
      )}

      {/* Divination: Lunar Phase Arc & Incense Smoke Trails */}
      {activeSubjectId === 'divination' && (
        <svg
          className={`hidden md:block absolute top-20 right-8 w-48 h-48 subject-magic-float ${baseOpacity}`}
          viewBox="0 0 190 190"
          fill="none"
          style={{ color: strokeColor }}
        >
          <path d="M24 90 Q 95 26 166 90" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 4" />
          <circle cx="42" cy="68" r="9" stroke="currentColor" strokeWidth="1.1" />
          <path d="M95 44 A 12 12 0 1 0 95 68 A 9 12 0 1 1 95 44 Z" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="148" cy="68" r="10" stroke="currentColor" strokeWidth="1.1" fill="currentColor" fillOpacity="0.16" />
          <path d="M82 172 C68 148, 112 132, 90 106 C76 88, 108 76, 94 60" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      )}

      {/* Care of Magical Creatures: Drifting Phoenix Plume & Claws/Scroll */}
      {activeSubjectId === 'beasts' && (
        <svg
          className={`hidden md:block absolute top-20 right-8 w-44 h-52 subject-magic-float ${baseOpacity}`}
          viewBox="0 0 170 200"
          fill="none"
          style={{ color: strokeColor }}
        >
          <path d="M38 164 C56 106, 86 58, 134 26" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M56 122 C44 96, 62 72, 92 68 M78 96 C96 104, 118 92, 124 68" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          <circle cx="116" cy="48" r="8" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="116" cy="48" r="2.5" fill="currentColor" />
        </svg>
      )}

      {/* History of Magic: Spectral Ink Quill & Archival Scrolls */}
      {activeSubjectId === 'history' && (
        <svg
          className={`hidden md:block absolute bottom-20 right-8 w-44 h-48 subject-magic-float ${baseOpacity}`}
          viewBox="0 0 170 180"
          fill="none"
          style={{ color: strokeColor }}
        >
          <path d="M36 124 H126 C134 124, 138 134, 130 142 H44 C34 142, 30 124, 36 124 Z" stroke="currentColor" strokeWidth="1.1" />
          <path d="M44 124 V66 C44 58, 52 54, 60 54 H124 V124" stroke="currentColor" strokeWidth="1.1" />
          <line x1="60" y1="74" x2="110" y2="74" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 3" />
          <line x1="60" y1="90" x2="112" y2="90" stroke="currentColor" strokeWidth="0.9" />
          <line x1="60" y1="106" x2="96" y2="106" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      )}

      {/* Flying & Quidditch: Graceful Wind Streamlines & Snitch Orbit */}
      {activeSubjectId === 'flying' && (
        <svg
          className={`hidden md:block absolute top-20 right-6 w-52 h-44 subject-magic-float ${baseOpacity}`}
          viewBox="0 0 210 170"
          fill="none"
          style={{ color: strokeColor }}
        >
          <path d="M18 68 C58 34, 128 34, 188 64" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeDasharray="10 6" />
          <path d="M30 98 C72 68, 138 68, 192 94" stroke="currentColor" strokeWidth="0.95" strokeLinecap="round" />
          <circle cx="144" cy="48" r="6" stroke="currentColor" strokeWidth="1.2" />
          <path d="M138 46 Q 116 32, 108 44 Q 124 52, 138 48" stroke="currentColor" strokeWidth="1" />
          <path d="M150 46 Q 172 32, 180 44 Q 164 52, 150 48" stroke="currentColor" strokeWidth="1" />
        </svg>
      )}

      {/* Muggle Studies: Interlocking Brass Clockwork Gears */}
      {activeSubjectId === 'muggle' && (
        <svg
          className={`hidden md:block absolute top-20 right-8 w-44 h-44 ${baseOpacity}`}
          viewBox="0 0 180 180"
          fill="none"
          style={{ color: strokeColor }}
        >
          <g className="subject-magic-spin-slow" style={{ transformOrigin: '68px 82px' }}>
            <circle cx="68" cy="82" r="34" stroke="currentColor" strokeWidth="1.2" strokeDasharray="8 4" />
            <circle cx="68" cy="82" r="18" stroke="currentColor" strokeWidth="1" />
            <circle cx="68" cy="82" r="4" fill="currentColor" />
          </g>
          <g className="subject-magic-spin-reverse" style={{ transformOrigin: '122px 118px' }}>
            <circle cx="122" cy="118" r="24" stroke="currentColor" strokeWidth="1.1" strokeDasharray="6 3" />
            <circle cx="122" cy="118" r="10" stroke="currentColor" strokeWidth="1" />
          </g>
        </svg>
      )}

      {/* Advanced Magical Theory: Rotating Ring of Ancient Runic/Arithmancy Glyphs */}
      {activeSubjectId === 'theory' && (
        <svg
          className={`hidden md:block absolute top-20 right-8 w-48 h-48 subject-magic-spin-slow ${baseOpacity}`}
          viewBox="0 0 190 190"
          fill="none"
          style={{ color: strokeColor }}
        >
          <circle cx="95" cy="95" r="78" stroke="currentColor" strokeWidth="1" />
          <circle cx="95" cy="95" r="56" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 4" />
          <polygon points="95,24 156,130 34,130" stroke="currentColor" strokeWidth="0.95" />
          <circle cx="95" cy="95" r="22" stroke="currentColor" strokeWidth="1" />
          <path d="M95 16 V32 M95 158 V174 M16 95 H32 M158 95 H174" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )}
    </div>
  );
}
