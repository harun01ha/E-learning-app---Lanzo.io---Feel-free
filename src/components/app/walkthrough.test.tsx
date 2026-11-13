import { existsSync } from "node:fs";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { poseSrc } from "@/lib/mascot/mascot";

import { TOUR, tourSeen } from "./walkthrough";

afterEach(() => localStorage.clear());

describe("first-time walkthrough", () => {
  it("is 5 short screens, each with a real shark pose", () => {
    expect(TOUR).toHaveLength(5);
    for (const s of TOUR) {
      expect(
        existsSync(path.join(process.cwd(), "public", poseSrc(s.pose))),
      ).toBe(true);
      expect(s.title.length).toBeLessThanOrEqual(40);
      expect(s.text.length).toBeLessThanOrEqual(110);
    }
  });

  it("shows once, until it has been seen", () => {
    expect(tourSeen()).toBe(false);
    localStorage.setItem("obapp:tour", "2026-11-13");
    expect(tourSeen()).toBe(true);
  });
});
