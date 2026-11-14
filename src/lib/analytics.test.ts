import { beforeEach, describe, expect, it } from "vitest";

import { queuedForTests, resetAnalyticsForTests, track } from "./analytics";

describe("analytics", () => {
  beforeEach(() => resetAnalyticsForTests());

  it("queues events until PostHog has loaded", () => {
    track("lesson_finished", { lesson: "a" });
    expect(queuedForTests()).toEqual([["lesson_finished", { lesson: "a" }]]);
  });

  it("keeps the queue short", () => {
    for (let i = 0; i < 80; i++) track("todo_added");
    expect(queuedForTests()).toHaveLength(50);
  });
});
