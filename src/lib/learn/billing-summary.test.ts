import { describe, expect, it } from "vitest";

import { type Access, openAccess } from "./access";
import { billingSummary } from "./billing-summary";

const locked: Access = { ...openAccess, locks: true, premium: false };
const paid = (over: Partial<Access>): Access => ({
  ...locked,
  premium: true,
  billing: "web",
  renews: "2026-12-29T05:45:00Z",
  product: "web_monthly",
  ...over,
});

describe("billingSummary", () => {
  it("shows the beta and team plans without actions", () => {
    expect(billingSummary(openAccess, "tester")).toMatchObject({
      plan: "Free beta",
      manage: null,
      upgradeHref: null,
    });
    expect(billingSummary(locked, "team").plan).toBe("Team account");
  });

  it("offers Premium to free members", () => {
    expect(billingSummary(locked, "tester")).toMatchObject({
      plan: "Free",
      upgradeHref: "/learn/premium",
      manage: null,
    });
  });

  it("lets a monthly website member switch to yearly, pay and cancel", () => {
    const s = billingSummary(paid({}), "tester");
    expect(s.plan).toBe("Premium · Monthly");
    expect(s.price).toBe("$29.99 / month");
    expect(s.status).toBe("Renews on Dec 29, 2026.");
    expect(s.switchTo.map((o) => o.plan)).toEqual(["yearly"]);
    expect(s.manage).toMatchObject({
      paymentHref: "/api/billing/portal?to=payment",
      cancelHref: "/api/billing/portal?to=cancel",
    });
  });

  it("never offers a switch to founding members, trials or cancelled plans", () => {
    expect(
      billingSummary(paid({ product: "web_founding" }), "tester").switchTo,
    ).toEqual([]);
    expect(
      billingSummary(
        paid({ product: "web_yearly", storeTrial: true }),
        "tester",
      ).switchTo,
    ).toEqual([]);
    const cancelled = billingSummary(paid({ cancelled: true }), "tester");
    expect(cancelled.switchTo).toEqual([]);
    expect(cancelled.manage?.cancelHref).toBeNull();
    expect(cancelled.status).toContain("until Dec 29, 2026");
  });

  it("sends App Store members to Apple to change or cancel", () => {
    const s = billingSummary(
      paid({ billing: "apple", product: "lanzo_premium_yearly" }),
      "tester",
    );
    expect(s.plan).toBe("Premium · Yearly");
    expect(s.manage?.cancelHref).toContain("apps.apple.com");
    expect(s.switchTo).toEqual([]);
  });

  it("warns about a failed payment", () => {
    const s = billingSummary(paid({ billingIssue: true }), "tester");
    expect(s.tone).toBe("warn");
    expect(s.switchTo).toEqual([]);
  });
});
