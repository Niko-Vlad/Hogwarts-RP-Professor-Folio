import type { ReactNode } from 'react';

interface PhaseSectionProps {
  id?: string;
  isFirst?: boolean;
  roman: 'I' | 'II' | 'III' | 'IV';
  title: string;
  children: ReactNode;
}

export function PhaseSection({
  id,
  isFirst = false,
  roman,
  title,
  children,
}: PhaseSectionProps) {
  return (
    <section id={id} className={isFirst ? 'pt-1' : 'pt-2'}>
      {!isFirst && (
        <div className="no-print flex items-center gap-3 pb-6" aria-hidden="true">
          <div
            className="h-px flex-1"
            style={{ background: 'linear-gradient(90deg, transparent, var(--accent-border))' }}
          />
          <span className="text-[11px]" style={{ color: 'var(--accent-ink)' }}>
            ✦
          </span>
          <div
            className="h-px flex-1"
            style={{ background: 'linear-gradient(90deg, var(--accent-border), transparent)' }}
          />
        </div>
      )}

      <div className="flex items-center gap-2.5 mb-3.5">
        <span
          className="font-cinzel text-[11px] font-bold px-2 py-0.5 rounded-md border tracking-wider shrink-0"
          style={{
            background: 'var(--phase-badge-bg)',
            borderColor: 'var(--accent-border)',
            color: 'var(--phase-badge-ink)',
          }}
        >
          {roman}
        </span>
        <h3 className="font-cinzel text-[16px] font-semibold tracking-wide" style={{ color: 'var(--ink)' }}>
          {title}
        </h3>
      </div>

      <div className="space-y-3">{children}</div>
    </section>
  );
}
