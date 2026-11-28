"use client";

import { useEffect } from "react";

import {
  emptySync,
  isEmpty,
  isSyncedSeenKey,
  mergeSync,
  withoutNotes,
  type SyncData,
} from "@/lib/learn/sync-merge";

import { JOURNEY_KEY, type Journey } from "./journey";
import {
  readJson,
  readText,
  removeKeys,
  subscribe,
  writeJson,
  writeText,
} from "./local-store";
import {
  type LessonWork,
  type Progress,
  PROGRESS_KEY,
  readResetAt,
  RESET_KEY,
  WORK_PREFIX,
} from "./progress";

let firstPullDone: () => void = () => {};
const firstPull = new Promise<void>((resolve) => {
  firstPullDone = resolve;
});

/**
 * Resolves once this visit has read the account's saved copy (or found
 * there is none), so a screen can check "seen before?" against the whole
 * account, not just this phone. Gives up waiting after a few seconds.
 */
export function accountLoaded(waitMs = 4000): Promise<void> {
  return Promise.race([
    firstPull,
    new Promise<void>((resolve) => setTimeout(resolve, waitMs)),
  ]);
}

/** Whose progress is on this phone, so two accounts never mix. */
const OWNER_KEY = "obapp:owner";
const SAVE_AFTER_MS = 3000;
/** Set while signing out, so the emptied phone is never sent to the account. */
let signingOut = false;

function storedKeys() {
  try {
    return Object.keys(localStorage);
  } catch {
    return [];
  }
}

function readLocal(): SyncData {
  const keys = storedKeys();
  const work: Record<string, LessonWork> = {};
  for (const key of keys)
    if (key.startsWith(WORK_PREFIX))
      work[key.slice(WORK_PREFIX.length)] = readJson<LessonWork>(key, {
        checked: {},
        notes: {},
        actions: {},
        step: 0,
        maxStep: 0,
      });
  const seen: Record<string, string> = {};
  for (const key of keys)
    if (isSyncedSeenKey(key)) {
      const value = readText(key);
      if (value !== null && value.length <= 2000) seen[key] = value;
    }
  return {
    ...(Object.keys(seen).length ? { seen } : {}),
    progress: keys.includes(PROGRESS_KEY)
      ? readJson<Progress>(PROGRESS_KEY, {
          done: {},
          last: null,
          routes: {},
          built: {},
        })
      : null,
    journey: keys.includes(JOURNEY_KEY)
      ? readJson<Journey>(JOURNEY_KEY, {
          answers: {},
          quizDone: null,
          chosen: null,
          weeklyGoal: 3,
        })
      : null,
    work,
    ...(readResetAt() ? { resetAt: readResetAt() } : {}),
  };
}

const ownKeys = (k: string) =>
  k === PROGRESS_KEY ||
  k === JOURNEY_KEY ||
  k === RESET_KEY ||
  k.startsWith(WORK_PREFIX) ||
  isSyncedSeenKey(k);

/** Makes this phone hold exactly `data` (nothing left over from before). */
function writeLocal(data: SyncData, replace = false) {
  if (replace) removeKeys(ownKeys);
  if (data.progress) writeJson(PROGRESS_KEY, data.progress);
  if (data.journey) writeJson(JOURNEY_KEY, data.journey);
  for (const [lesson, w] of Object.entries(data.work))
    writeJson(WORK_PREFIX + lesson, w);
  if (data.resetAt) writeJson(RESET_KEY, { at: data.resetAt });
  for (const [key, value] of Object.entries(data.seen ?? {}))
    if (isSyncedSeenKey(key) && readText(key) !== value) writeText(key, value);
}

/** Keys that belong to the person, not the phone: removed on sign-out. */
const personalKeys = (k: string) =>
  ownKeys(k) ||
  k === OWNER_KEY ||
  k === "obapp:medals" ||
  k === "obapp:goal-hint" ||
  k.startsWith("obapp:preview:");

/**
 * Before signing out: sends the latest progress to the account (without
 * notes), then removes this person's progress, notes and history from the
 * phone. Settings like sounds and theme stay, as they belong to the phone.
 */
export async function saveAndClearThisPhone() {
  signingOut = true;
  await fetch("/api/progress", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(withoutNotes(readLocal())),
    keepalive: true,
  }).catch(() => null);
  removeKeys(personalKeys);
}

/**
 * Copies the learner's progress to their account and back. The phone stays
 * the first place everything is saved, so the app is fast and works offline;
 * this keeps the account's copy up to date and fills a new phone from it.
 */
export function ProgressSync() {
  useEffect(() => {
    let ready = false;
    let pending = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    /**
     * Reads the account's copy and joins it with this phone's. If another
     * phone chose "Start over" since, the account's copy replaces this one.
     */
    const pull = async () => {
      const res = await fetch("/api/progress", { cache: "no-store" }).catch(
        () => null,
      );
      // Not signed in (204) or offline.
      if (!res?.ok || res.status === 204) return null;
      const { owner, data } = (await res.json()) as {
        owner: string;
        data: SyncData | null;
      };
      let before: string | null = null;
      try {
        before = localStorage.getItem(OWNER_KEY);
      } catch {
        // Storage blocked: nothing to protect.
      }
      // Someone else used the app on this phone: their progress is safe in
      // their own account, so start this person from their own copy.
      if (before && before !== owner) removeKeys(ownKeys);
      const local = readLocal();
      const remote = data ?? emptySync;
      const merged = mergeSync(local, remote);
      writeLocal(merged, (remote.resetAt ?? 0) > (local.resetAt ?? 0));
      try {
        localStorage.setItem(OWNER_KEY, owner);
      } catch {
        // Storage blocked.
      }
      return !isEmpty(local);
    };

    const upload = async (keepalive = false): Promise<void> => {
      if (signingOut) return;
      const res = await fetch("/api/progress", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(withoutNotes(readLocal())),
        keepalive,
      }).catch(() => null); // Offline: the next change or visit sends it.
      // Another phone started over since this one last looked: follow it,
      // then send what is left.
      if (res?.status === 409) {
        ready = false;
        const pulled = await pull();
        ready = true;
        if (pulled === null) return;
        await fetch("/api/progress", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(withoutNotes(readLocal())),
        }).catch(() => null);
      }
    };

    const save = () => {
      pending = false;
      void upload();
    };
    const unsubscribe = subscribe(() => {
      if (!ready) return;
      pending = true;
      clearTimeout(timer);
      timer = setTimeout(save, SAVE_AFTER_MS);
    });
    const onHide = () => {
      if (document.visibilityState === "hidden" && pending) {
        clearTimeout(timer);
        pending = false;
        void upload(true);
      }
    };
    document.addEventListener("visibilitychange", onHide);

    (async () => {
      const hadData = await pull().finally(() => firstPullDone());
      // Not signed in or offline: keep everything on the phone.
      if (hadData === null) return;
      ready = true;
      if (hadData) void upload();
    })();

    return () => {
      unsubscribe();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);
  return null;
}
