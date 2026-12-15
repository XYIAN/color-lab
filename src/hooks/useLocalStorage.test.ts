import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetLocalStorageFallback, useLocalStorage } from './useLocalStorage';

const KEY = 'color-lab-test';

describe('useLocalStorage', () => {
  afterEach(() => resetLocalStorageFallback());

  it('returns the initial value when nothing is stored', () => {
    const { result } = renderHook(() => useLocalStorage<string[]>(KEY, []));
    expect(result.current[0]).toEqual([]);
  });

  it('reads an existing stored value', () => {
    window.localStorage.setItem(KEY, JSON.stringify(['#fff']));
    const { result } = renderHook(() => useLocalStorage<string[]>(KEY, []));
    expect(result.current[0]).toEqual(['#fff']);
  });

  it('persists a new value', () => {
    const { result } = renderHook(() => useLocalStorage<string[]>(KEY, []));
    act(() => result.current[1](['#000']));
    expect(result.current[0]).toEqual(['#000']);
    expect(JSON.parse(window.localStorage.getItem(KEY)!)).toEqual(['#000']);
  });

  it('supports functional updates, including two in a row', () => {
    const { result } = renderHook(() => useLocalStorage<number>(KEY, 1));
    act(() => {
      result.current[1](n => n + 1);
      result.current[1](n => n + 1);
    });
    expect(result.current[0]).toBe(3);
  });

  it('keeps two hooks on the same key in sync', () => {
    const a = renderHook(() => useLocalStorage<number>(KEY, 0));
    const b = renderHook(() => useLocalStorage<number>(KEY, 0));
    act(() => a.result.current[1](5));
    expect(b.result.current[0]).toBe(5);
  });

  it('picks up changes made in another tab', () => {
    const { result } = renderHook(() => useLocalStorage<number>(KEY, 0));
    act(() => {
      window.localStorage.setItem(KEY, '42');
      window.dispatchEvent(new StorageEvent('storage', { key: KEY, newValue: '42' }));
    });
    expect(result.current[0]).toBe(42);
  });

  it('falls back to the initial value when stored JSON is corrupt', () => {
    window.localStorage.setItem(KEY, '{not json');
    const { result } = renderHook(() => useLocalStorage<string>(KEY, 'fallback'));
    expect(result.current[0]).toBe('fallback');
  });

  it('recovers from a corrupt stored value on the next write', () => {
    window.localStorage.setItem(KEY, '{not json');
    const { result } = renderHook(() => useLocalStorage<string[]>(KEY, []));
    act(() => result.current[1](items => [...items, 'a']));
    expect(result.current[0]).toEqual(['a']);
    act(() => result.current[1]([]));
    expect(JSON.parse(window.localStorage.getItem(KEY)!)).toEqual([]);
  });

  it('keeps working in memory when storage writes fail', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('quota', 'QuotaExceededError');
    });
    const { result } = renderHook(() => useLocalStorage<number[]>(KEY, []));
    act(() => result.current[1]([1]));
    act(() => result.current[1](items => [...items, 2]));
    expect(result.current[0]).toEqual([1, 2]);
    expect(error).toHaveBeenCalledTimes(1);
  });

  it('resets to the initial value when the key is removed in another tab', () => {
    window.localStorage.setItem(KEY, '7');
    const { result } = renderHook(() => useLocalStorage<number>(KEY, 0));
    expect(result.current[0]).toBe(7);
    act(() => {
      window.localStorage.removeItem(KEY);
      window.dispatchEvent(new StorageEvent('storage', { key: KEY, newValue: null }));
    });
    expect(result.current[0]).toBe(0);
  });

  it('returns a stable value reference between renders', () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: 1 }));
    const { result, rerender } = renderHook(() => useLocalStorage<{ a: number }>(KEY, { a: 0 }));
    const first = result.current[0];
    rerender();
    expect(result.current[0]).toBe(first);
  });
});
