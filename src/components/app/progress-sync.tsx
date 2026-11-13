"use client";

import { useEffect } from "react";

import {
  emptySync,
  isEmpty,
  mergeSync,
  withoutNotes,
  type SyncData,
} from "@/lib/learn/sync-merge";

import { JOURNEY_KEY, type Journey } from "./journey";
import { readJson, removeKeys, subscribe, writeJson } from "./local-store";
import {
  type LessonWork,
  type Progress,
  PROGRESS_KEY,
  WORK_PREFIX,
} from "./progress";

/** Whose progress is on this phone, so two accounts never mix. */
const OWNER_KEY = "obapp:owner";
const SAVE_AFTER_MS = 3000;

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
  return {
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
  };
}

function writeLocal(data: SyncData) {
  if (data.progress) writeJson(PROGRESS_KEY, data.progress);
  if (data.journey) writeJson(JOURNEY_KEY, data.journey);
  for (const [lesson, w] of Object.entries(data.work))
    writeJson(WORK_PREFIX + lesson, w);
}

function upload(keepalive = false) {
  return fetch("/api/progress", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(withoutNotes(readLocal())),
    keepalive,
  }).catch(() => {
    // Offline: the next change or the next visit sends it again.
  });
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
      const res = await fetch("/api/progress", { cache: "no-store" }).catch(
        () => null,
      );
      if (!res?.ok) return; // Not signed in or offline: keep it on the phone.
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
      if (before && before !== owner)
        removeKeys(
          (k) =>
            k === PROGRESS_KEY ||
            k === JOURNEY_KEY ||
            k.startsWith(WORK_PREFIX),
        );
      const local = readLocal();
      const remote = data ?? emptySync;
      writeLocal(mergeSync(local, remote));
      try {
        localStorage.setItem(OWNER_KEY, owner);
      } catch {
        // Storage blocked.
      }
      ready = true;
      if (!isEmpty(local)) void upload();
    })();

    return () => {
      unsubscribe();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);
  return null;
}
