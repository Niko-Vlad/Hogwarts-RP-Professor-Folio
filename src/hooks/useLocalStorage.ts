import { useState, useEffect, useCallback } from 'react';

function isCompatibleValue<T>(parsed: unknown, initialValue: T): parsed is T {
  if (parsed === null || parsed === undefined) return false;
  if (Array.isArray(initialValue)) return Array.isArray(parsed);
  if (typeof initialValue === 'object') {
    return typeof parsed === 'object' && !Array.isArray(parsed);
  }
  return typeof parsed === typeof initialValue;
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) {
        const parsed = JSON.parse(raw) as unknown;
        if (isCompatibleValue(parsed, initialValue)) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return initialValue;
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota errors
    }
  }, [key, value]);

  const update = useCallback((updater: T | ((prev: T) => T)) => {
    setValue(updater);
  }, []);

  return [value, update] as const;
}
