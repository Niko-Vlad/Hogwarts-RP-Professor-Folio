import { useEffect, useState } from 'react';

/** Decorative effects stop when hidden and honor the operating system's motion preference. */
export function useVisualEffectsActive(enabled: boolean): boolean {
  const [allowed, setAllowed] = useState(() =>
    document.visibilityState !== 'hidden' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAllowed(document.visibilityState !== 'hidden' && !motion.matches);
    update();
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    return () => {
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', update);
    };
  }, []);
  return enabled && allowed;
}
