import { describe, expect, it } from "vitest";

import {
  countSignedIn,
  dubaiDayStart,
  dubaiMonthStart,
  monthlyValue,
  sourceName,
  summarizeRevenue,
  type PaddleTxn,
} from "./live-stats";

const prices = {
  prices: { monthly: "pri_m", yearly: "pri_y", founding: "pri_f" },
};

describe("Dubai days", () => {
  it("starts the day at midnight Dubai time (20:00 UTC)", () => {
    const now = Date.parse("2026-11-29T11:00:00Z");
    expect(new Date(dubaiDayStart(now)).toISOString()).toBe(
      "2026-11-28T20:00:00.000Z",
    );
    // 21:00 UTC is already the next day in Dubai.
    expect(
      new Date(dubaiDayStart(Date.parse("2026-11-29T21:00:00Z"))).toISOString(),
    ).toBe("2026-11-29T20:00:00.000Z");
    expect(new Date(dubaiMonthStart(now)).toISOString()).toBe(
      "2026-10-31T20:00:00.000Z",
    );
  });
});

describe("sourceName", () => {
  it("names the common sources in plain words", () => {
    expect(sourceName("$direct")).toBe("Direct or returning");
    expect(sourceName("lanzo.io")).toBe("Direct or returning");
    expect(sourceName("www.google.com")).toBe("Google");
    expect(sourceName("l.instagram.com")).toBe("Instagram");
    expect(sourceName("www.example.org")).toBe("example.org");
  });
});

describe("countSignedIn", () => {
  it("counts by last seen and leaves the team out", () => {
    const now = Date.parse("2026-11-29T11:00:00Z");
    const at = (minAgo: number) =>
      new Date(now - minAgo * 60_000).toISOString();
    const s = countSignedIn(
      [
        { name: "A", email: "a@x.com", plan: "free", lastSeenAt: at(1) },
        { name: "B", email: "b@x.com", plan: "premium", lastSeenAt: at(20) },
        { name: "C", email: "c@x.com", plan: "free", lastSeenAt: at(600) },
        { name: "Me", email: "harun01ha@gmail.com", lastSeenAt: at(0) },
        { name: "Never", email: "n@x.com", lastSeenAt: null },
      ],
      now,
    );
    expect(s).toMatchObject({ now: 1, last30min: 2, today: 3, week: 3 });
    expect(s.people.map((p) => p.name)).toEqual(["A", "B"]);
    expect(s.people[1]?.plan).toBe("Premium");
  });
});

describe("monthlyValue", () => {
  it("turns a yearly price into its monthly share", () => {
    expect(
      monthlyValue({
        id: "sub_1",
        items: [
          {
            quantity: 1,
            price: {
              unit_price: { amount: "29999", currency_code: "USD" },
              billing_cycle: { interval: "year", frequency: 1 },
            },
          },
        ],
      }),
    ).toEqual({ USD: 2500 });
  });
});

describe("summarizeRevenue", () => {
  const now = Date.parse("2026-11-29T11:00:00Z");
  const txn = (
    id: string,
    email: string,
    when: string,
    cents: number,
  ): PaddleTxn => ({
    id,
    status: "completed",
    customer_id: `ctm_${id}`,
    customer: { email },
    billed_at: when,
    items: [{ price: { id: "pri_m" } }],
    details: {
      totals: { grand_total: String(cents), currency_code: "USD" },
      payout_totals: { earnings: String(cents - 300), currency_code: "USD" },
    },
  });

  it("counts real sales, leaves the team's tests out and flags refunds", () => {
    const r = summarizeRevenue(
      {
        transactions: [
          txn("txn_a", "buyer@x.com", "2026-11-29T08:00:00Z", 2999),
          txn("txn_b", "other@x.com", "2026-11-20T08:00:00Z", 29999),
          txn(
            "txn_01m8jxahdp2seh4kkv23f28157",
            "x@y.com",
            now.toString(),
            2999,
          ),
          txn("txn_c", "harunhha01@gmail.com", "2026-11-29T09:00:00Z", 2999),
        ],
        adjustments: [
          {
            id: "adj_1",
            action: "refund",
            status: "approved",
            transaction_id: "txn_b",
            totals: { total: "29999", currency_code: "USD" },
          },
          {
            id: "adj_2",
            action: "refund",
            status: "pending_approval",
            transaction_id: "txn_01m8jxahdp2seh4kkv23f28157",
            totals: { total: "2999", currency_code: "USD" },
          },
        ],
        subscriptions: [
          {
            id: "sub_a",
            status: "active",
            customer_id: "ctm_a",
            items: [
              {
                price: {
                  unit_price: { amount: "2999", currency_code: "USD" },
                  billing_cycle: { interval: "month", frequency: 1 },
                },
              },
            ],
          },
          {
            id: "sub_t",
            status: "trialing",
            customer_id: "ctm_t",
            items: [
              {
                price: {
                  unit_price: { amount: "29999", currency_code: "USD" },
                  billing_cycle: { interval: "year", frequency: 1 },
                },
              },
            ],
          },
          {
            id: "sub_me",
            status: "active",
            customer_id: "ctm_me",
            items: [
              {
                price: {
                  unit_price: { amount: "2999", currency_code: "USD" },
                  billing_cycle: { interval: "month", frequency: 1 },
                },
              },
            ],
          },
        ],
        emails: { ctm_me: "lanzo.io.app@gmail.com" },
      },
      prices,
      now,
    );
    expect(r.today).toEqual({ USD: 2999 });
    expect(r.allTime).toEqual({ USD: 32998 });
    expect(r.refunds).toEqual({ USD: 29999 });
    expect(r.refundCount).toBe(1);
    expect(r.tests.count).toBe(2);
    expect(r.mrr).toEqual({ USD: 2999 });
    expect(r.paying).toBe(1);
    expect(r.trialing).toBe(1);
    expect(r.trialMrr).toEqual({ USD: 2500 });
    expect(r.youKeep).toEqual({ USD: 32398 });
    const b = r.sales.find((s) => s.id === "txn_b");
    expect(b).toMatchObject({ refunded: true, plan: "Monthly", test: false });
    expect(r.sales.filter((s) => s.test)).toHaveLength(2);
  });
});
