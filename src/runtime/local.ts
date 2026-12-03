"use client";

import { useSyncExternalStore } from "react";

/**
 * Favorites + recently used tools, kept ONLY in this browser (localStorage).
 * No files, no inputs: just tool ids and timestamps. Clearable from Settings.
 */
const FAV = "unfck:favorites";
const REC = "unfck:recent";
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function read<T>(key: string, fallback: T): T {
  if (typeof localStorage === "undefined") return fallback;
  try {
    return JSON.parse(localStorage.getItem(key) ?? "") as T;
  } catch {
    return fallback;
  }
}
function write(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* storage full or blocked: features just don't persist */
  }
  cache.delete(key);
  emit();
}
const cache = new Map<string, unknown>();
function snapshot<T>(key: string, fallback: T): T {
  if (!cache.has(key)) cache.set(key, read(key, fallback));
  return cache.get(key) as T;
}
if (typeof window !== "undefined") {
  addEventListener("storage", (e: StorageEvent) => {
    if (e.key === FAV || e.key === REC) {
      cache.delete(e.key);
      emit();
    }
  });
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

const EMPTY: string[] = [];
const EMPTY_R: { id: string; t: number }[] = [];

export function useFavorites() {
  const favs = useSyncExternalStore(subscribe, () => snapshot<string[]>(FAV, EMPTY), () => EMPTY);
  return {
    favs,
    isFav: (id: string) => favs.includes(id),
    toggle: (id: string) => write(FAV, favs.includes(id) ? favs.filter((x) => x !== id) : [id, ...favs].slice(0, 60)),
  };
}

export function useRecent() {
  return useSyncExternalStore(subscribe, () => snapshot<{ id: string; t: number }[]>(REC, EMPTY_R), () => EMPTY_R);
}

export function markUsed(id: string) {
  const cur = read<{ id: string; t: number }[]>(REC, []);
  write(REC, [{ id, t: Date.now() }, ...cur.filter((x) => x.id !== id)].slice(0, 24));
}

export function clearLocal() {
  try {
    localStorage.removeItem(FAV);
    localStorage.removeItem(REC);
  } catch {
    /* ignore */
  }
  cache.clear();
  emit();
}

export function ago(t: number) {
  const s = Math.max(1, Math.round((Date.now() - t) / 1000));
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.round(s / 60)}m ago`;
  if (s < 86400) return `${Math.round(s / 3600)}h ago`;
  return `${Math.round(s / 86400)}d ago`;
}
