import { beforeEach, describe, expect, it } from "vitest";

import {
  queuedForTests,
  resetAnalyticsForTests,
  startAnalytics,
  track,
  trackingSwitchedOff,
} from "./analytics";

describe("analytics", () => {
  beforeEach(() => {
    resetAnalyticsForTests();
    localStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it("queues events until PostHog has loaded", () => {
    track("lesson_finished", { lesson: "a" });
    expect(queuedForTests()).toEqual([["lesson_finished", { lesson: "a" }]]);
  });

  it("keeps the queue short", () => {
    for (let i = 0; i < 80; i++) track("todo_added");
    expect(queuedForTests()).toHaveLength(50);
  });

  it("?notrack switches counting off for this browser, ?track back on", () => {
    window.history.replaceState(null, "", "/?notrack");
    expect(trackingSwitchedOff()).toBe(true);
    window.history.replaceState(null, "", "/learn");
    expect(trackingSwitchedOff()).toBe(true);
    window.history.replaceState(null, "", "/?track");
    expect(trackingSwitchedOff()).toBe(false);
  });

  it("drops events once counting is off", () => {
    window.history.replaceState(null, "", "/?notrack");
    track("lesson_started");
    startAnalytics("token", "https://example.test");
    track("lesson_finished");
    expect(queuedForTests()).toEqual([]);
  });
});
