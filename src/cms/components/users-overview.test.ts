import { describe, expect, it } from "vitest";

import { signupsByDay } from "./users-overview";

describe("signupsByDay", () => {
  it("counts sign-ups per UTC day, oldest first, including empty days", () => {
    const now = Date.parse("2026-11-29T06:00:00Z");
    const days = signupsByDay(
      [
        "2026-11-29T01:00:00Z",
        "2026-11-28T22:00:00Z",
        "2026-11-28T06:00:00Z",
        "2026-11-01T06:00:00Z",
      ],
      3,
      now,
    );
    expect(days).toEqual([
      { day: "2026-11-27", count: 0 },
      { day: "2026-11-28", count: 2 },
      { day: "2026-11-29", count: 1 },
    ]);
  });
});
