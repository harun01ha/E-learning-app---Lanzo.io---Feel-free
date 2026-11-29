import { createHmac } from "crypto";

import { describe, expect, it } from "vitest";

import {
  membershipFromPaddle,
  memberIdOf,
  paddleConfig,
  paddleRowUpdate,
  planOfPrice,
  planOfProduct,
  planSwitchTargets,
  portalLinks,
  previewFromResponse,
  verifySignature,
} from "./paddle";
import { rowUpdate } from "./revenuecat";

const env = {
  NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: "test_abc",
  PADDLE_API_KEY: "key",
  PADDLE_WEBHOOK_SECRET: "secret",
  PADDLE_PRICE_YEARLY: "pri_y",
  PADDLE_PRICE_MONTHLY: "pri_m",
  PADDLE_PRICE_FOUNDING: "pri_f",
};
const config = paddleConfig(env)!;

describe("paddleConfig", () => {
  it("stays off until every required value is set", () => {
    expect(paddleConfig({})).toBeNull();
    expect(paddleConfig({ ...env, PADDLE_PRICE_MONTHLY: "" })).toBeNull();
  });
  it("reads sandbox or live from the token", () => {
    expect(config.environment).toBe("sandbox");
    expect(
      paddleConfig({ ...env, NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: "live_x" })
        ?.environment,
    ).toBe("production");
  });
  it("maps price ids back to plans", () => {
    expect(planOfPrice(config, "pri_f")).toBe("founding");
    expect(planOfPrice(config, "pri_other")).toBeNull();
  });
});

describe("verifySignature", () => {
  const body = '{"event_type":"subscription.created"}';
  const now = 1_800_000_000_000;
  const ts = String(now / 1000);
  const h1 = createHmac("sha256", "secret")
    .update(`${ts}:${body}`)
    .digest("hex");

  it("accepts Paddle's signature", () => {
    expect(verifySignature(body, `ts=${ts};h1=${h1}`, "secret", now)).toBe(
      true,
    );
  });
  it("refuses a changed body, a wrong secret or an old request", () => {
    expect(
      verifySignature(body + " ", `ts=${ts};h1=${h1}`, "secret", now),
    ).toBe(false);
    expect(verifySignature(body, `ts=${ts};h1=${h1}`, "other", now)).toBe(
      false,
    );
    expect(
      verifySignature(body, `ts=${ts};h1=${h1}`, "secret", now + 600_000),
    ).toBe(false);
    expect(verifySignature(body, null, "secret", now)).toBe(false);
    expect(verifySignature(body, "ts=1;h1=zz", "secret", now)).toBe(false);
  });
});

describe("membershipFromPaddle", () => {
  const base = {
    id: "sub_1",
    customer_id: "ctm_1",
    custom_data: { lanzo_member: "12" },
    items: [{ price: { id: "pri_y" } }],
    current_billing_period: { ends_at: "2027-11-27T00:00:00Z" },
  };
  it("opens Premium for active, trialing and past-due", () => {
    expect(membershipFromPaddle({ ...base, status: "active" }, config)).toEqual(
      {
        plan: "premium",
        billingSource: "web",
        billingStatus: "active",
        billingProduct: "web_yearly",
        premiumUntil: "2027-11-27T00:00:00Z",
      },
    );
    expect(
      membershipFromPaddle({ ...base, status: "trialing" }, config)
        .billingStatus,
    ).toBe("trial");
    expect(
      membershipFromPaddle({ ...base, status: "past_due" }, config),
    ).toMatchObject({ plan: "premium", billingStatus: "billing_issue" });
  });
  it("shows a scheduled cancel and closes a cancelled one", () => {
    expect(
      membershipFromPaddle(
        { ...base, status: "active", scheduled_change: { action: "cancel" } },
        config,
      ).billingStatus,
    ).toBe("cancelled");
    expect(
      membershipFromPaddle({ ...base, status: "canceled" }, config),
    ).toMatchObject({ plan: "free", billingStatus: "expired" });
  });
  it("reads the member id only when it is a plain number", () => {
    expect(memberIdOf(base)).toBe("12");
    expect(
      memberIdOf({ custom_data: { lanzo_member: "12; drop" } }),
    ).toBeNull();
    expect(memberIdOf(null)).toBeNull();
  });
});

describe("saving memberships", () => {
  const sub = { id: "sub_1", customer_id: "ctm_1" };
  const free = membershipFromPaddle(
    { id: "sub_1", status: "canceled", items: [{ price: { id: "pri_m" } }] },
    config,
  );
  it("an ended web subscription never removes Apple or team Premium", () => {
    expect(
      paddleRowUpdate(
        { plan: "premium", billingSource: "apple", premiumUntil: null },
        free,
        sub,
      ),
    ).toBeNull();
    expect(
      paddleRowUpdate({ plan: "premium", billingSource: "gift" }, free, sub),
    ).toBeNull();
  });
  it("an old subscription never overrides a newer one", () => {
    expect(
      paddleRowUpdate(
        {
          plan: "premium",
          billingSource: "web",
          paddleSubscriptionId: "sub_2",
        },
        free,
        sub,
      ),
    ).toBeNull();
  });
  it("saves the ids with the membership", () => {
    expect(paddleRowUpdate({ plan: "free" }, free, sub)).toMatchObject({
      plan: "free",
      paddleSubscriptionId: "sub_1",
    });
  });
  it("RevenueCat's 'nothing bought' never removes a web membership", () => {
    expect(
      rowUpdate(
        { plan: "premium", billingSource: "web" },
        {
          plan: "free",
          billingSource: null,
          billingStatus: null,
          billingProduct: null,
          premiumUntil: null,
        },
      ),
    ).toBeNull();
  });
});

describe("plan switching", () => {
  it("only swaps monthly and yearly on an active subscription", () => {
    expect(planSwitchTargets("monthly", "active")).toEqual(["yearly"]);
    expect(planSwitchTargets("yearly", "active")).toEqual(["monthly"]);
    expect(planSwitchTargets("founding", "active")).toEqual([]);
    expect(planSwitchTargets("yearly", "trial")).toEqual([]);
    expect(planSwitchTargets("monthly", "cancelled")).toEqual([]);
    expect(planSwitchTargets(null, "active")).toEqual([]);
  });
  it("reads plans from saved products", () => {
    expect(planOfProduct("web_yearly")).toBe("yearly");
    expect(planOfProduct("lanzo_premium_yearly")).toBeNull();
  });
  it("reads what is due today from Paddle's answer", () => {
    expect(
      previewFromResponse({
        data: {
          currency_code: "USD",
          immediate_transaction: {
            currency_code: "USD",
            details: { totals: { grand_total: "27500" } },
          },
        },
      }),
    ).toEqual({ dueNow: 27500, currency: "USD" });
    expect(
      previewFromResponse({
        data: { currency_code: "EUR", immediate_transaction: null },
      }),
    ).toEqual({ dueNow: 0, currency: "EUR" });
    expect(previewFromResponse(null)).toEqual({ dueNow: 0, currency: "USD" });
  });
});

describe("portalLinks", () => {
  it("picks the cancel and card links for the subscription", () => {
    const body = {
      data: {
        urls: {
          general: { overview: "https://p.test/o" },
          subscriptions: [
            {
              id: "sub_1",
              cancel_subscription: "https://p.test/c",
              update_subscription_payment_method: "https://p.test/u",
            },
          ],
        },
      },
    };
    expect(portalLinks(body, "sub_1")).toEqual({
      overview: "https://p.test/o",
      cancel: "https://p.test/c",
      payment: "https://p.test/u",
    });
    expect(portalLinks(body, "sub_2")).toEqual({
      overview: "https://p.test/o",
      cancel: null,
      payment: null,
    });
    expect(portalLinks({ data: { urls: {} } }, null).overview).toBeNull();
  });
});
