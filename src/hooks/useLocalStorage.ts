'use client';

import { useCallback, useMemo, useState, useSyncExternalStore } from 'react';

const LOCAL_CHANGE_EVENT = 'color-lab:local-storage';

// Used when localStorage is unavailable or full (private mode, quota, sandboxed
// iframe), so the session keeps working in memory instead of silently losing saves.
const memoryFallback = new Map<string, string>();
let warned = false;

function warnOnce(action: string, error: unknown) {
  if (warned) return;
  warned = true;
  console.error(`localStorage ${action} failed; keeping data in memory for this session.`, error);
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(LOCAL_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(LOCAL_CHANGE_EVENT, onChange);
  };
}

function readRaw(key: string): string | null {
  const fallback = memoryFallback.get(key);
  if (fallback !== undefined) return fallback;
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    warnOnce('read', error);
    return null;
  }
}

function writeRaw(key: string, raw: string) {
  try {
    window.localStorage.setItem(key, raw);
    memoryFallback.delete(key);
  } catch (error) {
    warnOnce('write', error);
    memoryFallback.set(key, raw);
  }
}

function parse<T>(raw: string | null, fallback: T): T {
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/**
 * State persisted in localStorage and kept in sync across tabs and across
 * components in the same tab. The server render and hydration always see
 * `initialValue`, so stored data never causes a hydration mismatch. A corrupt
 * stored value reads as `initialValue` and is replaced by the next write.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [initial] = useState(initialValue);

  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null
  );

  const storedValue = useMemo<T>(() => parse(raw, initial), [raw, initial]);

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      const valueToStore = value instanceof Function ? value(parse(readRaw(key), initial)) : value;
      writeRaw(key, JSON.stringify(valueToStore));
      window.dispatchEvent(new Event(LOCAL_CHANGE_EVENT));
    },
    [key, initial]
  );

  return [storedValue, setValue] as const;
}

/** Test helper: forget in-memory fallback state. */
export function resetLocalStorageFallback() {
  memoryFallback.clear();
  warned = false;
}
