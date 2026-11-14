"use client";

import { useSyncExternalStore } from "react";

/**
 * A tiny store on top of localStorage that React components can watch.
 * Values survive reloads on this device only; if storage is blocked
 * (private mode), things still work for the visit and simply aren't kept.
 */
const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; value: unknown }>();
const memory = new Map<string, string>();

function readRaw(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return memory.get(key) ?? null;
  }
}

export function readJson<T>(key: string, fallback: T): T {
  const raw = readRaw(key);
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value: T = fallback;
  if (raw) {
    try {
      value = { ...fallback, ...(JSON.parse(raw) as T) };
    } catch {
      value = fallback;
    }
  }
  cache.set(key, { raw, value });
  return value;
}

export function writeJson(key: string, value: unknown): boolean {
  const raw = JSON.stringify(value);
  let ok = true;
  try {
    localStorage.setItem(key, raw);
  } catch {
    memory.set(key, raw);
    ok = false;
  }
  listeners.forEach((l) => l());
  return ok;
}

/** Reads a stored value as it is (not JSON), or null. */
export function readText(key: string): string | null {
  return readRaw(key);
}

/** Stores a value as it is (not JSON) and tells watching screens. */
export function writeText(key: string, raw: string) {
  try {
    localStorage.setItem(key, raw);
  } catch {
    memory.set(key, raw);
  }
  listeners.forEach((l) => l());
}

export function removeKeys(match: (key: string) => boolean) {
  try {
    Object.keys(localStorage)
      .filter(match)
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    // Nothing stored.
  }
  [...memory.keys()].filter(match).forEach((k) => memory.delete(k));
  listeners.forEach((l) => l());
}

/** Calls `listener` whenever a stored value changes (here or in another tab). */
export function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = () => listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * Watches one stored value. Returns null during server rendering and the
 * first paint, so screens show a neutral state instead of a wrong one.
 */
export function useStored<T>(key: string, fallback: T): T | null {
  return useSyncExternalStore(
    subscribe,
    () => readJson(key, fallback),
    () => null,
  );
}
