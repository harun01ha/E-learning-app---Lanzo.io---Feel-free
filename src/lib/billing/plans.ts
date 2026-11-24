/**
 * Lanzo Premium: one subscription that opens every route. Prices decided by
 * Harun on 2026-11-22 (see docs/decisions.md). In the iPhone app the real,
 * local price always comes from Apple; these are the fallbacks shown on the
 * web and before the App Store answers.
 *
 * Product ids must match App Store Connect exactly (see docs/ios-app.md).
 */
export type PlanId = "yearly" | "monthly";

export type Plan = {
  id: PlanId;
  /** The App Store product id. */
  productId: string;
  /** Price as shown, e.g. "$79.99". */
  price: string;
  /** Price in US dollars, for the "per month" and "save" maths. */
  amount: number;
  per: "year" | "month";
  /** Free days before the first charge (Apple's introductory offer). */
  trialDays: number;
};

export const PLANS: Record<PlanId, Plan> = {
  yearly: {
    id: "yearly",
    productId: "lanzo_premium_yearly",
    price: "$79.99",
    amount: 79.99,
    per: "year",
    // Harun 2026-11-24: 3 days, card first (Apple), yearly only.
    trialDays: 3,
  },
  monthly: {
    id: "monthly",
    productId: "lanzo_premium_monthly",
    price: "$12.99",
    amount: 12.99,
    per: "month",
    trialDays: 0,
  },
};

/** The entitlement id that RevenueCat grants for either plan. */
export const ENTITLEMENT = "premium";

/** Founding members: first 100, $49.99 for the first year (Apple offer code). */
export const FOUNDING = { price: "$49.99", amount: 49.99, seats: 100 };

/** "$6.67" a month for the yearly plan. */
export function perMonth(amount: number, currency = "USD") {
  return formatMoney(amount / 12, currency);
}

/** How much cheaper yearly is than 12 months, rounded down: 48. */
export function savePercent(yearly: number, monthly: number) {
  if (!(yearly > 0 && monthly > 0)) return 0;
  return Math.max(0, Math.floor((1 - yearly / (monthly * 12)) * 100));
}

export function formatMoney(amount: number, currency = "USD") {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Math.floor(amount * 100) / 100);
  } catch {
    return `$${amount.toFixed(2)}`;
  }
}

/** The date the first payment is taken, for "You're charged on 29 Nov". */
export function chargeDate(trialDays: number, from = new Date()) {
  const d = new Date(from.getTime() + trialDays * 86_400_000);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
