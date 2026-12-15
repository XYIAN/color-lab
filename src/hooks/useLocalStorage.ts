'use client';

import { useCallback, useMemo, useState, useSyncExternalStore } from 'react';

const LOCAL_CHANGE_EVENT = 'color-lab:local-storage';

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(LOCAL_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(LOCAL_CHANGE_EVENT, onChange);
  };
}

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    return null;
  }
}

/**
 * State persisted in localStorage and kept in sync across tabs and across
 * components in the same tab. The server render and hydration always see
 * `initialValue`, so stored data never causes a hydration mismatch.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [initial] = useState(initialValue);

  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null
  );

  const storedValue = useMemo<T>(() => {
    if (raw === null) return initial;
    try {
      return JSON.parse(raw) as T;
    } catch (error) {
      console.error(`Error parsing localStorage value for key "${key}":`, error);
      return initial;
    }
  }, [raw, key, initial]);

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const currentRaw = readRaw(key);
        const current = currentRaw === null ? initial : (JSON.parse(currentRaw) as T);
        const valueToStore = value instanceof Function ? value(current) : value;
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
        window.dispatchEvent(new Event(LOCAL_CHANGE_EVENT));
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, initial]
  );

  return [storedValue, setValue] as const;
}
