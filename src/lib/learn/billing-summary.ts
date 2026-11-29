import { FOUNDING, PLANS, savePercent } from "@/lib/billing/plans";

import type { Access } from "./access";

/**
 * What the Billing section of Settings shows: the plan, its state in one
 * line, and which actions fit. Worked out on the server from the member's
 * access; the page only lays it out.
 */
export type SwitchOption = {
  plan: "monthly" | "yearly";
  label: string;
  price: string;
  note: string | null;
};

export type BillingSummary = {
  plan: string;
  /** "$29.99 / month", when paying. */
  price: string | null;
  status: string;
  tone: "ok" | "warn" | "muted";
  /** Extra line under the plan (founding price, store). */
  note: string | null;
  /** Where to choose or buy a plan (free members, trials). */
  upgradeHref: string | null;
  /** Website members: switch monthly and yearly in the app. */
  switchTo: SwitchOption[];
  /** Links for a paying member; null when they don't apply. */
  manage: {
    changePlanHref: string | null;
    paymentHref: string | null;
    historyHref: string | null;
    cancelHref: string | null;
  } | null;
};

const APPLE_SUBSCRIPTIONS = "https://apps.apple.com/account/subscriptions";
const PORTAL = "/api/billing/portal";

const longDate = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })
    : null;

function planOf(product: string | null) {
  if (!product) return null;
  if (product.includes("founding")) return "founding" as const;
  if (product.includes("monthly")) return "monthly" as const;
  if (product.includes("yearly")) return "yearly" as const;
  return null;
}

const yearlyOption: SwitchOption = {
  plan: "yearly",
  label: "Yearly",
  price: `${PLANS.yearly.price} / year`,
  note: `Save ${savePercent(PLANS.yearly.amount, PLANS.monthly.amount)}% compared with monthly`,
};
const monthlyOption: SwitchOption = {
  plan: "monthly",
  label: "Monthly",
  price: `${PLANS.monthly.price} / month`,
  note: null,
};

export function billingSummary(
  access: Access,
  kind: "team" | "tester",
): BillingSummary {
  const base = {
    price: null,
    note: null,
    upgradeHref: null,
    switchTo: [],
    manage: null,
  };
  if (kind === "team")
    return {
      ...base,
      plan: "Team account",
      status: "Full access to every route.",
      tone: "ok",
    };
  if (!access.locks)
    return {
      ...base,
      plan: "Free beta",
      status: "Every route is open during the beta.",
      tone: "ok",
    };

  const until = longDate(access.renews);
  if (!access.billing) {
    if (access.trial === "active")
      return {
        ...base,
        plan: "Free trial",
        status: `${access.trialDaysLeft} ${access.trialDaysLeft === 1 ? "day" : "days"} left of full access.`,
        tone: "ok",
        upgradeHref: "/learn/premium",
      };
    return {
      ...base,
      plan: "Free",
      status: "The free part of every route. Premium opens all of it.",
      tone: "muted",
      upgradeHref: "/learn/premium",
    };
  }
  if (access.billing === "gift")
    return {
      ...base,
      plan: "Premium",
      status: "Given to you by the Lanzo team.",
      tone: "ok",
    };

  const which = planOf(access.product);
  const price =
    which === "founding"
      ? `${FOUNDING.price} / year`
      : which
        ? `${PLANS[which].price} / ${PLANS[which].per}`
        : null;
  const plan =
    which === "founding"
      ? "Premium · Founding member"
      : which === "yearly"
        ? "Premium · Yearly"
        : which === "monthly"
          ? "Premium · Monthly"
          : "Premium";
  const status = access.billingIssue
    ? "Your last payment didn't go through. Update your payment method to keep Premium."
    : access.storeTrial
      ? `Free trial${until ? `. First payment on ${until}` : ""}.`
      : access.cancelled
        ? `Cancelled. You keep Premium until ${until ?? "the end of the period"}.`
        : until
          ? `Renews on ${until}.`
          : "Active.";
  const tone = access.billingIssue || access.cancelled ? "warn" : "ok";

  if (access.billing === "apple")
    return {
      ...base,
      plan,
      price,
      status,
      tone,
      note: "Billed through the App Store.",
      manage: {
        changePlanHref: access.cancelled ? null : APPLE_SUBSCRIPTIONS,
        paymentHref: null,
        historyHref: null,
        cancelHref: access.cancelled ? null : APPLE_SUBSCRIPTIONS,
      },
    };

  const canSwitch =
    !access.billingIssue && !access.storeTrial && !access.cancelled;
  return {
    ...base,
    plan,
    price,
    status,
    tone,
    note:
      which === "founding"
        ? "Your founding price stays the same for as long as you're a member."
        : access.storeTrial && which === "yearly"
          ? "You can switch plans after your free trial."
          : null,
    switchTo: !canSwitch
      ? []
      : which === "monthly"
        ? [yearlyOption]
        : which === "yearly"
          ? [monthlyOption]
          : [],
    manage: {
      changePlanHref: null,
      paymentHref: `${PORTAL}?to=payment`,
      historyHref: PORTAL,
      cancelHref: access.cancelled ? null : `${PORTAL}?to=cancel`,
    },
  };
}
