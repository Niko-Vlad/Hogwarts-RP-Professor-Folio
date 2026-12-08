export interface ToastState {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastProps {
  toast: ToastState | null;
}

export function Toast({ toast }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`no-print fixed bottom-22 left-1/2 -translate-x-1/2 z-50 apple-popover px-4 py-2 rounded-full text-xs font-medium flex items-center gap-3 transition-all duration-200 ${
        toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1 pointer-events-none'
      } ${toast?.onAction ? 'pointer-events-auto' : 'pointer-events-none'}`}
      style={{ color: 'var(--ink)' }}
    >
      <span>{toast?.message ?? ''}</span>
      {toast?.actionLabel && toast.onAction && (
        <button
          type="button"
          onClick={toast.onAction}
          className="px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors hover:brightness-110"
          style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
        >
          {toast.actionLabel}
        </button>
      )}
    </div>
  );
}
