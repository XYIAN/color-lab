import { renderHook } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { useMounted } from './useMounted';

function Probe() {
  return <span>{useMounted() ? 'client' : 'server'}</span>;
}

describe('useMounted', () => {
  it('is false during server rendering', () => {
    expect(renderToString(<Probe />)).toContain('server');
  });

  it('is true once rendered on the client', () => {
    const { result } = renderHook(() => useMounted());
    expect(result.current).toBe(true);
  });
});
