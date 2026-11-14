import { describe, expect, it } from "vitest";

import type { Journey } from "@/components/app/journey";
import type { LessonWork, Progress } from "@/components/app/progress";

import {
  emptySync,
  isEmpty,
  isSyncedSeenKey,
  mergeJourney,
  mergeSync,
  mergeWork,
  summarize,
  type SyncData,
  withoutNotes,
} from "./sync-merge";

const progress = (p: Partial<Progress>): Progress => ({
  done: {},
  last: null,
  routes: {},
  built: {},
  ...p,
});

const work = (w: Partial<LessonWork>): LessonWork => ({
  checked: {},
  notes: {},
  actions: {},
  step: 0,
  maxStep: 0,
  ...w,
});

const journey = (j: Partial<Journey>): Journey => ({
  answers: {},
  quizDone: null,
  chosen: null,
  weeklyGoal: 3,
  ...j,
});

describe("progress sync merge", () => {
  it("keeps lessons, actions and checks done on either phone", () => {
    const merged = mergeSync(
      {
        progress: progress({
          done: { a: "2026-11-10" },
          checks: { "a#2": 2 },
          open: { b: { step: 3 } as never },
        }),
        journey: null,
        work: {},
      },
      {
        progress: progress({
          done: { b: "2026-11-09" },
          built: {
            b: { route: "r", title: "B", outcome: "o", day: "2026-11-09" },
          },
        }),
        journey: null,
        work: {},
      },
    );
    expect(Object.keys(merged.progress!.done).sort()).toEqual(["a", "b"]);
    expect(merged.progress!.checks).toEqual({ "a#2": 2 });
    // The action was confirmed on the other phone, so it's no longer open.
    expect(merged.progress!.open).toEqual({});
  });

  it("loads the account's progress on a brand new phone", () => {
    const remote = {
      progress: progress({ done: { a: "2026-11-10" } }),
      journey: journey({ chosen: "freelancing", quizDone: "2026-11-01" }),
      work: { a: work({ maxStep: 4, step: 4 }) },
    };
    const merged = mergeSync(
      { progress: null, journey: null, work: {} },
      remote,
    );
    expect(merged.progress).toEqual(remote.progress);
    expect(merged.journey!.chosen).toBe("freelancing");
    expect(merged.work.a.maxStep).toBe(4);
  });

  it("prefers a finished quiz and keeps this phone's route choice", () => {
    const merged = mergeJourney(
      journey({ chosen: "amazon-kdp" }),
      journey({ quizDone: "2026-11-02", chosen: "freelancing" }),
    );
    expect(merged!.quizDone).toBe("2026-11-02");
    expect(merged!.chosen).toBe("amazon-kdp");
  });

  it("keeps notes on this phone and never takes them from the account", () => {
    const local = work({ notes: { 2: "my idea" }, maxStep: 1 });
    const remote = work({ notes: { 2: "x" }, maxStep: 5, step: 5 });
    const merged = mergeWork(local, remote);
    expect(merged.notes).toEqual({ 2: "my idea" });
    expect(merged.maxStep).toBe(5);
    expect(mergeWork(undefined, remote).notes).toEqual({});
  });

  it("strips notes before upload and counts what admin shows", () => {
    const data = {
      progress: progress({
        done: { a: "d", b: "d" },
        built: { a: { route: "r", title: "t", outcome: "o", day: "d" } },
        checks: { "a#1": 2 },
      }),
      journey: journey({ chosen: "freelancing" }),
      work: { a: work({ notes: { 1: "secret" } }) },
    };
    expect(withoutNotes(data).work.a.notes).toEqual({});
    expect(data.work.a.notes).toEqual({ 1: "secret" });
    expect(summarize(data)).toEqual({
      route: "freelancing",
      lessonsDone: 2,
      actionsDone: 1,
      checksRight: 1,
    });
    expect(isEmpty({ progress: null, journey: null, work: {} })).toBe(true);
    // Only real lessons and routes count when the lists are known.
    expect(
      summarize(data, { lessons: new Set(["a"]), routes: new Set(["pod"]) }),
    ).toEqual({ route: null, lessonsDone: 1, actionsDone: 1, checksRight: 1 });
  });
});

describe("start over on another phone", () => {
  const old: SyncData = {
    progress: progress({ done: { a: "2026-11-10" } }),
    journey: journey({ chosen: "ugc-creator" }),
    work: { a: work({ maxStep: 3, notes: { 1: "mine" } }) },
  };
  const fresh: SyncData = {
    progress: null,
    journey: null,
    work: {},
    resetAt: 5,
  };

  it("drops what this phone kept from before the reset", () => {
    expect(mergeSync(old, fresh)).toEqual(fresh);
  });

  it("keeps this phone's reset over the account's older copy", () => {
    const local = { ...fresh, progress: progress({ done: { b: "x" } }) };
    expect(mergeSync(local, old)).toEqual(local);
  });

  it("joins normally when both know the same reset", () => {
    const merged = mergeSync(
      { ...old, resetAt: 5 },
      { ...fresh, progress: progress({ done: { b: "x" } }) },
    );
    expect(Object.keys(merged.progress!.done).sort()).toEqual(["a", "b"]);
    expect(merged.resetAt).toBe(5);
  });

  it("a reset alone is worth sending", () => {
    expect(isEmpty(fresh)).toBe(false);
  });
});

describe("seen marks follow the learner", () => {
  it("joins both phones' marks, this phone first", () => {
    const merged = mergeSync(
      { ...emptySync, seen: { "obapp:tour": "2026-11-14" } },
      {
        ...emptySync,
        seen: { "obapp:tour": "2026-11-01", "obapp:intro:pod": "2026-11-02" },
      },
    );
    expect(merged.seen).toEqual({
      "obapp:tour": "2026-11-14",
      "obapp:intro:pod": "2026-11-02",
    });
  });

  it("only syncs known marks", () => {
    expect(isSyncedSeenKey("obapp:tour")).toBe(true);
    expect(isSyncedSeenKey("obapp:intro:ugc-creator")).toBe(true);
    expect(isSyncedSeenKey("obapp:settings")).toBe(false);
    expect(isSyncedSeenKey("obapp:progress:v1")).toBe(false);
  });
});

describe("start over on another phone", () => {
  const old: SyncData = {
    progress: progress({ done: { a: "2026-11-10" } }),
    journey: journey({ chosen: "ugc-creator" }),
    work: { a: work({ maxStep: 3, notes: { 1: "mine" } }) },
  };
  const fresh: SyncData = {
    progress: null,
    journey: null,
    work: {},
    resetAt: 5,
  };

  it("drops what this phone kept from before the reset", () => {
    expect(mergeSync(old, fresh)).toEqual(fresh);
  });

  it("keeps this phone's reset over the account's older copy", () => {
    const local = { ...fresh, progress: progress({ done: { b: "x" } }) };
    expect(mergeSync(local, old)).toEqual(local);
  });

  it("joins normally when both know the same reset", () => {
    const merged = mergeSync(
      { ...old, resetAt: 5 },
      { ...fresh, progress: progress({ done: { b: "x" } }) },
    );
    expect(Object.keys(merged.progress!.done).sort()).toEqual(["a", "b"]);
    expect(merged.resetAt).toBe(5);
  });

  it("a reset alone is worth sending", () => {
    expect(isEmpty(fresh)).toBe(false);
  });
});
