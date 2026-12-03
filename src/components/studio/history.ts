"use client";

import { useCallback, useRef, useState } from "react";

/**
 * Undo/redo history for a whole editor document.
 * `set(next, key)` with the same `key` within 700 ms coalesces into one step
 * (slider drags and typing become a single undo entry).
 */
export function useHistory<T>(initial: T, limit = 200) {
  const [state, setState] = useState<T>(initial);
  const past = useRef<T[]>([]);
  const future = useRef<T[]>([]);
  const last = useRef<{ key?: string; t: number }>({ t: 0 });
  const cur = useRef(state);
  cur.current = state;
  const [, force] = useState(0);

  const set = useCallback(
    (next: T | ((s: T) => T), key?: string) => {
      const value = typeof next === "function" ? (next as (s: T) => T)(cur.current) : next;
      if (Object.is(value, cur.current)) return;
      const now = performance.now();
      const merge = key && last.current.key === key && now - last.current.t < 700;
      if (!merge) {
        past.current.push(cur.current);
        if (past.current.length > limit) past.current.shift();
      }
      future.current = [];
      last.current = { key, t: now };
      cur.current = value;
      setState(value);
    },
    [limit],
  );
  /** replace without creating an undo step (selection, hover, transient UI) */
  const replace = useCallback((next: T | ((s: T) => T)) => {
    const value = typeof next === "function" ? (next as (s: T) => T)(cur.current) : next;
    cur.current = value;
    setState(value);
  }, []);
  const undo = useCallback(() => {
    const p = past.current.pop();
    if (p === undefined) return;
    future.current.push(cur.current);
    last.current = { t: 0 };
    cur.current = p;
    setState(p);
  }, []);
  const redo = useCallback(() => {
    const f = future.current.pop();
    if (f === undefined) return;
    past.current.push(cur.current);
    last.current = { t: 0 };
    cur.current = f;
    setState(f);
  }, []);
  const reset = useCallback((v: T) => {
    past.current = [];
    future.current = [];
    last.current = { t: 0 };
    cur.current = v;
    setState(v);
    force((n) => n + 1);
  }, []);
  /** mark a boundary so the next keyed set starts a new undo step */
  const seal = useCallback(() => {
    last.current = { t: 0 };
  }, []);
  return { state, set, replace, undo, redo, reset, seal, canUndo: past.current.length > 0, canRedo: future.current.length > 0, get: () => cur.current };
}
