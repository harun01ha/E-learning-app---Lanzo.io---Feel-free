import { describe, expect, it } from "vitest";

import { PLANS, perMonth, savePercent } from "./plans";
import {
  appUserId,
  membershipFrom,
  rowUpdate,
  testerIdFrom,
} from "./revenuecat";

const now = Date.parse("2026-12-20T12:00:00Z");
const later = "2027-01-20T12:00:00Z";
const body = (sub: Record<string, unknown>, expires = later) => ({
  subscriber: {
    entitlements: {
      premium: {
        expires_date: expires,
        product_identifier: "lanzo_premium_yearly",
      },
    },
    subscriptions: { lanzo_premium_yearly: { store: "app_store", ...sub } },
  },
});

describe("plans", () => {
  it("shows the yearly plan as about 16% cheaper and $24.99 a month", () => {
    expect(savePercent(PLANS.yearly.amount, PLANS.monthly.amount)).toBe(16);
    expect(perMonth(PLANS.yearly.amount)).toBe("$24.99");
  });
});

describe("RevenueCat", () => {
  it("maps Lanzo accounts to customer ids and back", () => {
    expect(appUserId(12)).toBe("lanzo-12");
    expect(testerIdFrom("lanzo-12")).toBe("12");
    expect(testerIdFrom("$RCAnonymousID:abc")).toBeNull();
  });

  it("reads an Apple trial, a cancel and a billing problem", () => {
    expect(membershipFrom(body({ period_type: "trial" }), now)).toMatchObject({
      plan: "premium",
      billingSource: "apple",
      billingStatus: "trial",
    });
    expect(
      membershipFrom(body({ unsubscribe_detected_at: "x" }), now).billingStatus,
    ).toBe("cancelled");
    expect(
      membershipFrom(body({ billing_issues_detected_at: "x" }), now)
        .billingStatus,
    ).toBe("billing_issue");
  });

  it("marks an ended membership and a web purchase", () => {
    expect(membershipFrom(body({}, "2026-12-01T00:00:00Z"), now)).toMatchObject(
      { plan: "free", billingStatus: "expired" },
    );
    expect(membershipFrom(body({ store: "paddle" }), now).billingSource).toBe(
      "web",
    );
  });

  it("never takes away premium the team gave", () => {
    const free = membershipFrom({ subscriber: {} }, now);
    expect(rowUpdate({ plan: "premium", billingSource: "gift" }, free)).toBe(
      null,
    );
    expect(rowUpdate({ plan: "premium", billingSource: null }, free)).toBe(
      null,
    );
    expect(
      rowUpdate({ plan: "premium", billingSource: "apple" }, free),
    ).toEqual(free);
  });
});
