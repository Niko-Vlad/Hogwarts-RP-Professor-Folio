import { useState } from 'react';
import {
  LayoutGrid,
  Minimize2,
  PanelLeft,
  Presentation,
  Search,
} from 'lucide-react';
import { HOUSE_THEMES } from '../data/themes';
import type { HouseTheme } from '../types/curriculum';
import { CrestMedallion } from './HogwartsHeraldry';

interface HeaderProps {
  professorName: string;
  activeSubjectName: string;
  activeYearLabel: string;
  houseTheme: HouseTheme;
  liveMode: boolean;
  sidebarCollapsed: boolean;
  toolsOpen: boolean;
  appearanceOpen: boolean;
  hasActiveTools: boolean;
  onToggleSidebar: () => void;
  onToggleMobileDrawer: () => void;
  onOpenCommandPalette: () => void;
  onOpenTeleprompter: () => void;
  onOpenAppointmentLetter: () => void;
  onExitLiveMode: () => void;
  onDropLessonToSchedule: (lessonId: string) => void;
  onToggleTools: () => void;
  onToggleAppearance: () => void;
}

export function Header({
  professorName,
  activeSubjectName,
  activeYearLabel,
  houseTheme,
  liveMode,
  sidebarCollapsed,
  toolsOpen,
  appearanceOpen,
  hasActiveTools,
  onToggleSidebar,
  onToggleMobileDrawer,
  onOpenCommandPalette,
  onOpenTeleprompter,
  onOpenAppointmentLetter,
  onExitLiveMode,
  onDropLessonToSchedule,
  onToggleTools,
  onToggleAppearance,
}: HeaderProps) {
  const [dragOverTools, setDragOverTools] = useState(false);
  const houseMeta = HOUSE_THEMES[houseTheme];
  const profLabel = professorName.trim() || 'Set Profile';

  const handleSidebarBtn = () => {
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      onToggleSidebar();
    } else {
      onToggleMobileDrawer();
    }
  };

  return (
    <header
      className="no-print electron-drag electron-titlebar-pad sticky top-0 z-30 h-[52px] apple-glass border-b"
      style={{ borderColor: 'var(--hairline-strong)' }}
    >
      <div className="h-full px-3 sm:px-4 flex items-center justify-between gap-2.5 sm:gap-4">
        {/* Left: Sidebar Toggle, Crest, Brand & Professor Profile Chip */}
        <div className="electron-no-drag flex items-center gap-2 min-w-0 shrink-0">
          {!liveMode && (
            <button
              type="button"
              onClick={handleSidebarBtn}
              data-active={!sidebarCollapsed}
              title="Toggle Curriculum Sidebar (B)"
              aria-label="Toggle Curriculum Sidebar"
              className="apple-icon-btn w-8 h-8 border"
              style={{ borderColor: 'var(--hairline)' }}
            >
              <PanelLeft className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCommandPalette}
            title="Cast a secret spell or search lessons (⌘K)"
            className="flex items-center gap-2 min-w-0 rounded-full pr-2 py-0.5 transition-opacity hover:opacity-90 cursor-pointer"
          >
            <CrestMedallion houseTheme={houseTheme} size="sm" />
            <span
              className="font-cinzel text-[13.5px] font-semibold tracking-wide whitespace-nowrap"
              style={{ color: 'var(--ink)' }}
            >
              Hogwarts Folio
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenAppointmentLetter}
            title="Edit Professor Profile, Department & RP Chat Format"
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium border folio-hover max-w-[140px]"
            style={{
              background: 'var(--surface-subtle)',
              borderColor: 'var(--hairline)',
              color: professorName.trim() ? 'var(--ink-muted)' : 'var(--accent-ink)',
            }}
          >
            <span className="truncate">{profLabel}</span>
          </button>
        </div>

        {/* Center: Unmistakable Search Pill */}
        <div className="electron-no-drag flex-1 flex justify-center min-w-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            title={`Search lessons & commands — currently ${activeSubjectName} (${activeYearLabel})`}
            aria-label="Search Lessons and Commands"
            className="w-full max-w-sm h-8 px-3 rounded-lg border flex items-center justify-between gap-2 text-xs folio-hover"
            style={{
              background: 'var(--input-bg)',
              borderColor: 'var(--hairline-strong)',
              color: 'var(--ink-muted)',
            }}
          >
            <span className="flex items-center gap-2 min-w-0">
              <Search className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-ink)' }} />
              <span className="truncate">Search lessons &amp; tools…</span>
            </span>
            <kbd
              className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10.5px] font-mono-cmd font-medium border shrink-0"
              style={{
                background: 'var(--surface-subtle)',
                borderColor: 'var(--hairline)',
                color: 'var(--ink-muted)',
              }}
            >
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right: 3 Clear, Labeled Controls */}
        <div className="electron-no-drag flex items-center gap-1.5 shrink-0">
          {liveMode && (
            <button
              type="button"
              onClick={onExitLiveMode}
              title="Exit Live Focus Mode (F)"
              className="h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold border folio-hover"
              style={{
                background: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent-ink)',
              }}
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exit Live</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenTeleprompter}
            title="Present Class in Teleprompter (P)"
            aria-label="Present Class"
            className="h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium border folio-hover"
            style={{
              background: 'var(--surface-subtle)',
              borderColor: 'var(--hairline)',
              color: 'var(--ink)',
            }}
          >
            <Presentation className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-ink)' }} />
            <span className="hidden sm:inline">Present</span>
          </button>

          <button
            type="button"
            onClick={onToggleTools}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverTools(true);
            }}
            onDragLeave={() => setDragOverTools(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOverTools(false);
              const lessonId =
                e.dataTransfer.getData('application/x-hogwarts-lesson-id') ||
                e.dataTransfer.getData('text/plain');
              if (lessonId) onDropLessonToSchedule(lessonId);
            }}
            data-active={toolsOpen || dragOverTools}
            title="Classroom Tools, 1–100 Roll, Schedule & Sharing (drag lesson here to queue)"
            aria-label="Teaching Tools Menu"
            className="relative h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium border folio-hover"
            style={
              toolsOpen || dragOverTools
                ? {
                    background: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent-ink)',
                  }
                : {
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline)',
                    color: 'var(--ink)',
                  }
            }
          >
            <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Tools</span>
            {hasActiveTools && (
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: 'var(--accent)' }}
              />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleAppearance}
            data-active={appearanceOpen}
            title={`Theme, Surface & Typography (${houseMeta.name})`}
            aria-label="Appearance and Typography"
            className="h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium border folio-hover"
            style={
              appearanceOpen
                ? {
                    background: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent-ink)',
                  }
                : {
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline)',
                    color: 'var(--ink)',
                  }
            }
          >
            <span
              className="w-3 h-3 rounded-full border shrink-0"
              style={{
                background: houseMeta.swatchGradient,
                borderColor: 'var(--hairline-strong)',
              }}
            />
            <span className="hidden md:inline">Theme</span>
          </button>
        </div>
      </div>
    </header>
  );
}
