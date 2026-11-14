"use client";

import { localDay } from "@/lib/learn/local-day";

const SEEN_KEY = "obapp:seen";
// Read once per app load, so revisiting Home (or React running effects
// twice in development) doesn't lose the real previous visit.
let previousVisit: string | null | undefined;

/**
 * The day the learner last opened the app before today (null the first
 * time), then marks today. Only on this device.
 */
export function previousVisitOnce(): string | null {
  if (previousVisit === undefined) {
    try {
      const today = localDay();
      const seen = localStorage.getItem(SEEN_KEY);
      // A visit earlier today isn't "previous": keep the last other day.
      previousVisit = seen;
      if (seen !== today) localStorage.setItem(SEEN_KEY, today);
    } catch {
      previousVisit = null;
    }
  }
  return previousVisit;
}

export { localDay };
