import { describe, expect, it } from "vitest";

import { accessFlags, accessFor, canOpen } from "./access";

const on = { locks: true, payments: false };
const now = Date.parse("2026-11-16T12:00:00Z");

describe("access", () => {
  it("keeps everything open while the locks are off (the beta)", () => {
    const a = accessFor({ kind: "tester" }, accessFlags({}), now);
    expect(a.locks).toBe(false);
    expect(canOpen(a, false)).toBe(true);
  });

  it("locks premium phases for a free account, never the free ones", () => {
    const a = accessFor({ kind: "tester", plan: "free" }, on, now);
    expect(canOpen(a, true)).toBe(true);
    expect(canOpen(a, false)).toBe(false);
  });

  it("opens everything for paid accounts and the team", () => {
    expect(accessFor({ kind: "tester", plan: "premium" }, on).premium).toBe(
      true,
    );
    expect(accessFor({ kind: "team" }, on).premium).toBe(true);
  });

  it("gives 7 days of trial, counted down, then locks again", () => {
    const day = (n: number) => new Date(now - n * 86_400_000).toISOString();
    const fresh = accessFor(
      { kind: "tester", trialStartedAt: day(0) },
      on,
      now,
    );
    expect(fresh).toMatchObject({ premium: true, trial: "active" });
    expect(fresh.trialDaysLeft).toBe(7);
    expect(
      accessFor({ kind: "tester", trialStartedAt: day(6.5) }, on, now)
        .trialDaysLeft,
    ).toBe(1);
    const over = accessFor({ kind: "tester", trialStartedAt: day(7) }, on, now);
    expect(over).toMatchObject({ premium: false, trial: "ended" });
  });

  it("reads the two switches from the environment", () => {
    expect(accessFlags({ PREMIUM_LOCKS: "on", PAYMENTS_LIVE: "on" })).toEqual({
      locks: true,
      payments: true,
    });
    expect(accessFlags({ PREMIUM_LOCKS: "yes" }).locks).toBe(false);
  });

  it("ends an Apple membership a day after its end date", () => {
    const iso = (days: number) =>
      new Date(now + days * 86_400_000).toISOString();
    const member = (until: string, status = "active") =>
      accessFor(
        {
          kind: "tester",
          plan: "premium",
          premiumUntil: until,
          billingSource: "apple",
          billingStatus: status,
        },
        on,
        now,
      );
    expect(member(iso(20))).toMatchObject({
      premium: true,
      billing: "apple",
      cancelled: false,
    });
    expect(member(iso(3), "trial").storeTrial).toBe(true);
    expect(member(iso(5), "cancelled").cancelled).toBe(true);
    expect(member(iso(-0.5)).premium).toBe(true);
    expect(member(iso(-2))).toMatchObject({ premium: false, billing: null });
  });

  it("treats premium given in the admin as a gift with no end date", () => {
    const a = accessFor({ kind: "tester", plan: "premium" }, on, now);
    expect(a).toMatchObject({ premium: true, billing: "gift", renews: null });
  });
});
