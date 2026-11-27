// Server only: uses the RevenueCat secret key. Never import from a client component.
import { ENTITLEMENT } from "./plans";

/**
 * RevenueCat keeps the truth about who paid: Apple today, and the web
 * (Paddle) later, both land on the same RevenueCat customer, so either one
 * unlocks the same Lanzo account. We ask RevenueCat and copy the answer onto
 * the member's row, which is what the app checks on every screen.
 */

/** The RevenueCat customer id for a Lanzo account. Same on every device. */
export function appUserId(testerId: string | number) {
  return `lanzo-${testerId}`;
}

/** The Lanzo account id back from a RevenueCat customer id, or null. */
export function testerIdFrom(appUser: unknown): string | null {
  if (typeof appUser !== "string") return null;
  const m = /^lanzo-(\d+)$/.exec(appUser);
  return m ? m[1] : null;
}

export type Membership = {
  plan: "premium" | "free";
  billingSource: "apple" | "web" | null;
  billingStatus:
    "trial" | "active" | "cancelled" | "billing_issue" | "expired" | null;
  billingProduct: string | null;
  premiumUntil: string | null;
};

type Subscription = {
  expires_date?: string | null;
  period_type?: string;
  store?: string;
  unsubscribe_detected_at?: string | null;
  billing_issues_detected_at?: string | null;
};

type SubscriberBody = {
  subscriber?: {
    entitlements?: Record<
      string,
      { expires_date?: string | null; product_identifier?: string }
    >;
    subscriptions?: Record<string, Subscription>;
  };
};

/** Turns RevenueCat's answer into the fields on the member's row. */
export function membershipFrom(
  body: SubscriberBody,
  now = Date.now(),
): Membership {
  const ent = body.subscriber?.entitlements?.[ENTITLEMENT];
  const product = ent?.product_identifier ?? null;
  const sub = product ? body.subscriber?.subscriptions?.[product] : undefined;
  const expires = ent?.expires_date ?? null;
  const live = Boolean(ent) && (expires === null || Date.parse(expires) > now);
  if (!ent)
    return {
      plan: "free",
      billingSource: null,
      billingStatus: null,
      billingProduct: null,
      premiumUntil: null,
    };
  const store = sub?.store ?? "app_store";
  return {
    plan: live ? "premium" : "free",
    billingSource:
      store === "app_store" || store === "mac_app_store" ? "apple" : "web",
    billingStatus: !live
      ? "expired"
      : sub?.billing_issues_detected_at
        ? "billing_issue"
        : sub?.unsubscribe_detected_at
          ? "cancelled"
          : sub?.period_type === "trial"
            ? "trial"
            : "active",
    billingProduct: product,
    premiumUntil: expires,
  };
}

/** Asks RevenueCat about one account. Null when it isn't set up or fails. */
export async function fetchMembership(
  testerId: string | number,
): Promise<Membership | null> {
  const key = process.env.REVENUECAT_SECRET_KEY;
  if (!key) return null;
  try {
    const r = await fetch(
      `https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(appUserId(testerId))}`,
      {
        headers: { Authorization: `Bearer ${key}` },
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!r.ok) return null;
    return membershipFrom((await r.json()) as SubscriberBody);
  } catch {
    return null;
  }
}

/**
 * The update to save on the member's row, or null to leave it alone.
 * Premium given by the team (no Apple or web billing) is never taken away
 * by a "nothing bought" answer.
 */
export function rowUpdate(
  current: { plan?: string | null; billingSource?: string | null },
  m: Membership,
): Membership | null {
  const given =
    current.plan === "premium" &&
    current.billingSource !== "apple" &&
    current.billingSource !== "web";
  if (given && m.plan === "free") return null;
  // A website (Paddle) membership is kept up to date by Paddle, not by
  // RevenueCat, so "nothing bought in the App Store" never removes it.
  if (current.billingSource === "web" && m.plan === "free") return null;
  if (m.plan === "free" && !current.billingSource && current.plan !== "premium")
    return null;
  return m;
}
