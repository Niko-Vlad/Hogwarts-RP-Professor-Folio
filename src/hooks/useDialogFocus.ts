import { useEffect, useRef } from 'react';

/** Keep keyboard focus inside an open dialog and restore it when the dialog closes. */
export function useDialogFocus(open: boolean, focusInitialControl = true) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const previous = document.activeElement;
    const focusable = () => Array.from(dialog.querySelectorAll<HTMLElement>(
      'button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])'
    )).filter((element) => element.getClientRects().length > 0 && !element.closest('[inert]'));
    dialog.tabIndex = -1;
    if (!dialog.contains(document.activeElement)) {
      (focusInitialControl ? focusable()[0] ?? dialog : dialog).focus();
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const elements = focusable();
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (!first) {
        event.preventDefault();
        dialog.focus();
      } else if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    dialog.addEventListener('keydown', onKeyDown);
    return () => {
      dialog.removeEventListener('keydown', onKeyDown);
      if (previous instanceof HTMLElement && previous.isConnected &&
          (dialog.contains(document.activeElement) || document.activeElement === document.body)) {
        previous.focus();
      }
    };
  }, [open, focusInitialControl]);
  return ref;
}
