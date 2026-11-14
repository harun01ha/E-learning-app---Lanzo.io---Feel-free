import { describe, expect, it } from "vitest";

import { localDay } from "./local-day";

describe("localDay", () => {
  it("uses the learner's own calendar day, not UTC", () => {
    // Sunday 8:30 pm on the phone's clock, whatever the time zone.
    expect(localDay(new Date(2026, 10, 15, 20, 30))).toBe("2026-11-15");
    expect(localDay(new Date(2026, 0, 1, 0, 5))).toBe("2026-01-01");
  });
});
