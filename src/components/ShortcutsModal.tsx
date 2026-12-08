import { Keyboard, Sparkles, X } from 'lucide-react';
import { isElectronDesktop } from '../utils/desktopBridge';

interface ShortcutsModalProps {
  isOpen: boolean;
  globalHotkeysEnabled: boolean;
  onClose: () => void;
}

const NAVIGATION_KEYS = [
  { keys: '⌘K / /', desc: 'Spotlight search, spells & commands' },
  { keys: 'J / K or [ / ]', desc: 'Next / previous lesson in current band' },
  { keys: 'B', desc: 'Toggle curriculum sidebar' },
  { keys: 'Esc', desc: 'Close open modal, palette, or popover' },
];

const TEACHING_KEYS = [
  { keys: 'C', desc: 'Copy next unsent emote command' },
  { keys: 'P', desc: 'Present mode (distraction-free Teleprompter)' },
  { keys: 'F', desc: 'Live Focus split-screen launchpad' },
  { keys: 'H', desc: 'Mini Companion HUD window' },
  { keys: 'R', desc: 'Spell & Outcome Roll (1–100)' },
  { keys: '?', desc: 'Open this Quick Shortcut Sheet' },
];

export function ShortcutsModal({ isOpen, globalHotkeysEnabled, onClose }: ShortcutsModalProps) {
  if (!isOpen) return null;

  const isElectron = isElectronDesktop();

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard Shortcuts"
    >
      <div
        className="apple-popover w-full max-w-lg rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="flex items-center gap-2">
            <Keyboard className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
            <h2 className="text-[15px] font-semibold" style={{ color: 'var(--ink)' }}>
              Keyboard Shortcuts
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="apple-icon-btn w-8 h-8"
            aria-label="Close shortcuts"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto text-sm" style={{ color: 'var(--ink)' }}>
          <section className="space-y-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-subtle)' }}>
              Navigation &amp; Search
            </h3>
            <div className="space-y-1">
              {NAVIGATION_KEYS.map((item) => (
                <div
                  key={item.keys}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl border"
                  style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
                >
                  <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {item.desc}
                  </span>
                  <kbd
                    className="font-mono-cmd text-[11px] font-semibold px-2 py-0.5 rounded-md border shrink-0"
                    style={{ background: 'var(--me-bg)', borderColor: 'var(--hairline)', color: 'var(--accent-ink)' }}
                  >
                    {item.keys}
                  </kbd>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-subtle)' }}>
              Live Classroom Controls
            </h3>
            <div className="space-y-1">
              {TEACHING_KEYS.map((item) => (
                <div
                  key={item.keys}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl border"
                  style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
                >
                  <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {item.desc}
                  </span>
                  <kbd
                    className="font-mono-cmd text-[11px] font-semibold px-2 py-0.5 rounded-md border shrink-0"
                    style={{ background: 'var(--me-bg)', borderColor: 'var(--hairline)', color: 'var(--accent-ink)' }}
                  >
                    {item.keys}
                  </kbd>
                </div>
              ))}
            </div>
          </section>

          <section
            className="rounded-xl p-3.5 border space-y-2"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold" style={{ color: 'var(--accent-ink)' }}>
                Desktop Global Hotkeys (While In-Game)
              </span>
              <span
                className="text-[10.5px] font-medium px-2 py-0.5 rounded-full border"
                style={{
                  background: isElectron && globalHotkeysEnabled ? 'var(--me-copied-bg)' : 'var(--me-bg)',
                  borderColor: isElectron && globalHotkeysEnabled ? 'var(--me-copied-border)' : 'var(--hairline)',
                  color: isElectron && globalHotkeysEnabled ? 'var(--me-copied-ink)' : 'var(--ink-subtle)',
                }}
              >
                {!isElectron
                  ? 'Available in .exe'
                  : globalHotkeysEnabled
                    ? 'Enabled'
                    : 'Disabled in Settings'}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg" style={{ background: 'var(--me-bg)' }}>
                <span style={{ color: 'var(--ink-muted)' }}>Next Emote</span>
                <kbd className="font-mono-cmd text-[10.5px]">Ctrl+Shift+C</kbd>
              </div>
              <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg" style={{ background: 'var(--me-bg)' }}>
                <span style={{ color: 'var(--ink-muted)' }}>Top Macro</span>
                <kbd className="font-mono-cmd text-[10.5px]">Ctrl+Shift+M</kbd>
              </div>
            </div>
          </section>

          <div
            className="rounded-xl px-3.5 py-2.5 border flex items-start gap-2 text-xs leading-relaxed"
            style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)', color: 'var(--ink-muted)' }}
          >
            <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: 'var(--accent-ink)' }} />
            <span>
              Double-click any lesson title, lore point, activity step, homework, or emote card to edit it right on the page.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
