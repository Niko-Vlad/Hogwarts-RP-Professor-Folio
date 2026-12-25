export function isEditableTarget(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null;
  return Boolean(element?.closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"])'));
}

/** Leave Enter/Space and arrow keys to focused controls and text editors. */
export function isInteractiveTarget(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null;
  return isEditableTarget(target) || Boolean(element?.closest?.('button, a[href], [role="button"], [role="tab"]'));
}
