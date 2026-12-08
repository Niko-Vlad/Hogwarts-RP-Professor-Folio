import { LockOpen, Sparkles, Wand2, X } from 'lucide-react';
import { SPELLBOOK, type SpellId } from '../data/spellbook';

interface RestrictedSectionModalProps {
  isOpen: boolean;
  onCastSpell: (spell: SpellId) => void;
  onClose: () => void;
}

export function RestrictedSectionModal({
  isOpen,
  onCastSpell,
  onClose,
}: RestrictedSectionModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Restricted Section Spellbook"
    >
      <div
        className="apple-popover w-full max-w-2xl max-h-[86vh] rounded-2xl flex flex-col overflow-hidden"
        style={{ borderColor: 'var(--accent-border)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-4 border-b flex items-center justify-between gap-3"
          style={{
            borderColor: 'var(--hairline)',
            background: 'linear-gradient(135deg, var(--accent-soft), transparent 75%)',
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0"
              style={{ background: 'var(--surface-elevated)', borderColor: 'var(--accent-border)', color: 'var(--accent-ink)' }}
            >
              <LockOpen className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--accent-ink)' }}>
                Hogwarts Library · Special Permission
              </p>
              <h2 className="font-cinzel text-lg font-semibold truncate" style={{ color: 'var(--ink)' }}>
                Restricted Section — Wizarding Grimoire
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="apple-icon-btn w-8 h-8 shrink-0"
            aria-label="Close Restricted Section"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          <div
            className="rounded-xl p-3.5 border space-y-1.5"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--accent-border)' }}
          >
            <div className="font-semibold flex items-center gap-1.5" style={{ color: 'var(--accent-ink)' }}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hidden Interactive Castle Secrets</span>
            </div>
            <ul className="space-y-1 text-[11.5px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              <li>• Move your wand cursor near any floating candle to bend the flame; click a candle directly to snuff or relight it.</li>
              <li>• Watch the right desktop edge while reading — click the fluttering <strong>Golden Snitch</strong> to catch it.</li>
              <li>• Click your <strong>Living Portrait Plaque</strong> at the bottom of the sidebar for fresh sightings around the castle.</li>
              <li>• Type <code className="font-mono-cmd font-semibold" style={{ color: 'var(--accent-ink)' }}>Accio &lt;topic&gt;</code> inside Search (⌘K) to summon any lesson with sparks.</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SPELLBOOK.map((spell) => (
              <div
                key={spell.id}
                className="rounded-xl p-3 border flex items-start justify-between gap-2.5"
                style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-cinzel text-[12.5px] font-semibold" style={{ color: 'var(--ink)' }}>
                      {spell.incantation}
                    </span>
                    {spell.secret && (
                      <span
                        className="text-[9.5px] px-1.5 py-0.2 rounded font-semibold uppercase"
                        style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
                      >
                        Secret
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                    {spell.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onCastSpell(spell.id);
                    if (spell.id !== 'alohomora') onClose();
                  }}
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border folio-hover"
                  style={{
                    background: 'var(--surface-elevated)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <Wand2 className="w-3 h-3" />
                  <span>Cast</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
