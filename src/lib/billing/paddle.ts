// Server only: uses the Paddle API key and webhook secret. Never import from
// a client component.
import { createHmac, timingSafeEqual } from "crypto";

import type { Membership } from "./revenuecat";

/**
 * Web payments through Paddle (the "merchant of record": Paddle sells to the
 * customer, handles VAT and sales tax, cards, receipts and refunds, then pays
 * Lanzo). Paddle tells us about every subscription change by webhook; we
 * never trust the event's details and ask Paddle's API for the current state,
 * so late or repeated events are harmless. The answer lands on the same
 * member row that Apple payments use, so the rest of the app doesn't care who
 * took the money.
 */

export type WebPlanId = "yearly" | "monthly" | "founding";

/** What we save as the member's product, per plan. */
export const WEB_PRODUCT: Record<WebPlanId, string> = {
  yearly: "web_yearly",
  monthly: "web_monthly",
  founding: "web_founding",
};

/** The key in Paddle's custom data that holds the Lanzo account id. */
export const MEMBER_KEY = "lanzo_member";

export type PaddleConfig = {
  environment: "sandbox" | "production";
  /** Public: Paddle.js uses it in the browser. */
  clientToken: string;
  apiKey: string;
  webhookSecret: string;
  prices: Record<WebPlanId, string | null>;
};

/** Paddle's settings, or null until the required ones are all set. */
export function paddleConfig(
  env: Record<string, string | undefined>,
): PaddleConfig | null {
  const clientToken = env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN?.trim();
  const apiKey = env.PADDLE_API_KEY?.trim();
  const webhookSecret = env.PADDLE_WEBHOOK_SECRET?.trim();
  const yearly = env.PADDLE_PRICE_YEARLY?.trim() || null;
  const monthly = env.PADDLE_PRICE_MONTHLY?.trim() || null;
  if (!clientToken || !apiKey || !webhookSecret || !yearly || !monthly)
    return null;
  return {
    // Test tokens start with "test_"; live ones with "live_".
    environment:
      env.NEXT_PUBLIC_PADDLE_ENV === "production" ||
      clientToken.startsWith("live_")
        ? "production"
        : "sandbox",
    clientToken,
    apiKey,
    webhookSecret,
    prices: {
      yearly,
      monthly,
      founding: env.PADDLE_PRICE_FOUNDING?.trim() || null,
    },
  };
}

export function apiBase(config: Pick<PaddleConfig, "environment">) {
  return config.environment === "production"
    ? "https://api.paddle.com"
    : "https://sandbox-api.paddle.com";
}

/** Which of our plans a Paddle price id is, or null. */
export function planOfPrice(
  config: Pick<PaddleConfig, "prices">,
  priceId: string | null | undefined,
): WebPlanId | null {
  if (!priceId) return null;
  for (const id of ["yearly", "monthly", "founding"] as const)
    if (config.prices[id] === priceId) return id;
  return null;
}

/**
 * Checks the Paddle-Signature header ("ts=…;h1=…"): an HMAC-SHA256 of
 * "ts:raw body" with the webhook secret. Refuses anything older than five
 * minutes, so a copied request can't be replayed later.
 */
export function verifySignature(
  rawBody: string,
  header: string | null,
  secret: string,
  now = Date.now(),
  toleranceSeconds = 300,
) {
  if (!header || !secret) return false;
  const parts = header.split(";").map((p) => p.trim().split("="));
  const ts = parts.find(([k]) => k === "ts")?.[1];
  const sigs = parts.filter(([k]) => k === "h1").map(([, v]) => v ?? "");
  if (!ts || !/^\d+$/.test(ts) || sigs.length === 0) return false;
  if (Math.abs(now / 1000 - Number(ts)) > toleranceSeconds) return false;
  const want = createHmac("sha256", secret).update(`${ts}:${rawBody}`).digest();
  return sigs.some((s) => {
    const got = Buffer.from(s, "hex");
    return got.length === want.length && timingSafeEqual(got, want);
  });
}

/** The parts of a Paddle subscription we read. */
export type PaddleSubscription = {
  id: string;
  status: "active" | "trialing" | "past_due" | "paused" | "canceled" | string;
  customer_id?: string | null;
  custom_data?: Record<string, unknown> | null;
  items?: { price?: { id?: string } | null }[];
  current_billing_period?: { starts_at?: string; ends_at?: string } | null;
  next_billed_at?: string | null;
  canceled_at?: string | null;
  scheduled_change?: { action?: string; effective_at?: string } | null;
};

/** The Lanzo account id a subscription or transaction belongs to, or null. */
export function memberIdOf(
  item: { custom_data?: Record<string, unknown> | null } | null | undefined,
) {
  const v = item?.custom_data?.[MEMBER_KEY];
  const s = typeof v === "number" ? String(v) : v;
  return typeof s === "string" && /^\d+$/.test(s) ? s : null;
}

/** Turns a Paddle subscription into the fields on the member's row. */
export function membershipFromPaddle(
  sub: PaddleSubscription,
  config: Pick<PaddleConfig, "prices">,
): Membership {
  const priceId = sub.items?.[0]?.price?.id ?? null;
  const plan = planOfPrice(config, priceId);
  // While Paddle retries a failed card (past due) the member keeps access.
  const live =
    sub.status === "active" ||
    sub.status === "trialing" ||
    sub.status === "past_due";
  return {
    plan: live ? "premium" : "free",
    billingSource: "web",
    billingStatus: !live
      ? "expired"
      : sub.status === "past_due"
        ? "billing_issue"
        : sub.scheduled_change?.action === "cancel"
          ? "cancelled"
          : sub.status === "trialing"
            ? "trial"
            : "active",
    billingProduct: plan ? WEB_PRODUCT[plan] : priceId,
    premiumUntil: live
      ? (sub.current_billing_period?.ends_at ?? sub.next_billed_at ?? null)
      : (sub.canceled_at ?? sub.current_billing_period?.ends_at ?? null),
  };
}

type Row = {
  plan?: string | null;
  billingSource?: string | null;
  premiumUntil?: string | null;
  paddleSubscriptionId?: string | null;
};

/**
 * The update to save on the member's row, or null to leave it alone:
 * an ended web subscription never takes away an Apple membership, Premium
 * given by the team, or a newer web subscription.
 */
export function paddleRowUpdate(
  current: Row,
  m: Membership,
  sub: Pick<PaddleSubscription, "id" | "customer_id">,
  now = Date.now(),
) {
  const ids = {
    paddleSubscriptionId: sub.id,
    paddleCustomerId: sub.customer_id ?? null,
  };
  if (m.plan === "premium") return { ...m, ...ids };
  if (current.paddleSubscriptionId && current.paddleSubscriptionId !== sub.id)
    return null;
  const otherPremium =
    current.plan === "premium" &&
    current.billingSource !== "web" &&
    (!current.premiumUntil || Date.parse(current.premiumUntil) > now);
  if (otherPremium) return null;
  return { ...m, ...ids };
}

/**
 * Paddle's current webhook sender addresses, from Paddle itself (never a
 * hard-coded list: Paddle can change them). Cached for an hour. Null when
 * Paddle can't be reached; the signature check still protects the webhook.
 */
let ipCache: { at: number; env: string; ips: Set<string> } | null = null;
export async function paddleIps(
  config: Pick<PaddleConfig, "environment">,
  now = Date.now(),
): Promise<Set<string> | null> {
  if (
    ipCache &&
    ipCache.env === config.environment &&
    now - ipCache.at < 3_600_000
  )
    return ipCache.ips;
  try {
    const r = await fetch(`${apiBase(config)}/ips`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) return null;
    const body = (await r.json()) as { data?: { ipv4_cidrs?: string[] } };
    const ips = new Set(
      (body.data?.ipv4_cidrs ?? []).map((c) => c.replace(/\/32$/, "")),
    );
    if (ips.size === 0) return null;
    ipCache = { at: now, env: config.environment, ips };
    return ips;
  } catch {
    return null;
  }
}

/** The caller's address as Vercel reports it. */
export function callerIp(headers: Headers) {
  return (
    headers.get("x-real-ip")?.trim() ||
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    null
  );
}

async function paddleGet<T>(config: PaddleConfig, path: string) {
  try {
    const r = await fetch(`${apiBase(config)}${path}`, {
      headers: { Authorization: `Bearer ${config.apiKey}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return null;
    return ((await r.json()) as { data?: T }).data ?? null;
  } catch {
    return null;
  }
}

export function fetchSubscription(config: PaddleConfig, id: string) {
  if (!/^sub_[a-z0-9]+$/i.test(id)) return Promise.resolve(null);
  return paddleGet<PaddleSubscription>(config, `/subscriptions/${id}`);
}

export type PaddleTransaction = {
  id: string;
  status?: string;
  subscription_id?: string | null;
  custom_data?: Record<string, unknown> | null;
};

export function fetchTransaction(config: PaddleConfig, id: string) {
  if (!/^txn_[a-z0-9]+$/i.test(id)) return Promise.resolve(null);
  return paddleGet<PaddleTransaction>(config, `/transactions/${id}`);
}

export type PortalLinks = {
  overview: string | null;
  cancel: string | null;
  payment: string | null;
};

/** The https links in Paddle's portal-session answer. */
export function portalLinks(
  body: unknown,
  subscriptionId: string | null,
): PortalLinks {
  const urls =
    (
      body as {
        data?: {
          urls?: {
            general?: { overview?: string };
            subscriptions?: {
              id?: string;
              cancel_subscription?: string;
              update_subscription_payment_method?: string;
            }[];
          };
        };
      } | null
    )?.data?.urls ?? {};
  const safe = (u: unknown) =>
    typeof u === "string" && u.startsWith("https://") ? u : null;
  const sub = subscriptionId
    ? urls.subscriptions?.find((s) => s.id === subscriptionId)
    : undefined;
  return {
    overview: safe(urls.general?.overview),
    cancel: safe(sub?.cancel_subscription),
    payment: safe(sub?.update_subscription_payment_method),
  };
}

/**
 * One-time links to Paddle's customer page, where the member can change
 * their card, see receipts, or cancel. Null if Paddle doesn't answer.
 */
export async function portalUrls(
  config: PaddleConfig,
  customerId: string,
  subscriptionId: string | null,
): Promise<PortalLinks | null> {
  if (!/^ctm_[a-z0-9]+$/i.test(customerId)) return null;
  try {
    const r = await fetch(
      `${apiBase(config)}/customers/${customerId}/portal-sessions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          subscriptionId ? { subscription_ids: [subscriptionId] } : {},
        ),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!r.ok) return null;
    return portalLinks(await r.json(), subscriptionId);
  } catch {
    return null;
  }
}

/**
 * Which plans a website member may switch to from their current one. Only
 * monthly and yearly swap: founding members keep their locked-in price, and
 * nothing changes during a trial, a failed payment or a scheduled end.
 */
export function planSwitchTargets(
  current: WebPlanId | null,
  status: string | null | undefined,
): WebPlanId[] {
  if (status !== "active") return [];
  if (current === "monthly") return ["yearly"];
  if (current === "yearly") return ["monthly"];
  return [];
}

/** The plan a saved product id ("web_yearly") stands for, or null. */
export function planOfProduct(product: string | null | undefined) {
  for (const id of ["yearly", "monthly", "founding"] as const)
    if (WEB_PRODUCT[id] === product) return id;
  return null;
}

export type PlanChangePreview = {
  /** Charged today in the smallest unit (cents); 0 for a credit. */
  dueNow: number;
  currency: string;
};

/**
 * Swaps the subscription to another price. Billing changes straight away
 * and the difference is prorated: the unused part of the current period is
 * credited. With `preview` Paddle only answers what it would charge.
 */
export async function changeSubscriptionPrice(
  config: PaddleConfig,
  subscriptionId: string,
  priceId: string,
  preview: boolean,
): Promise<PlanChangePreview | null> {
  if (!/^sub_[a-z0-9]+$/i.test(subscriptionId)) return null;
  try {
    const r = await fetch(
      `${apiBase(config)}/subscriptions/${subscriptionId}${preview ? "/preview" : ""}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: [{ price_id: priceId, quantity: 1 }],
          proration_billing_mode: "prorated_immediately",
          ...(preview ? {} : { on_payment_failure: "prevent_change" }),
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      },
    );
    if (!r.ok) return null;
    return previewFromResponse(await r.json());
  } catch {
    return null;
  }
}

/** Reads what is charged today from Paddle's update or preview answer. */
export function previewFromResponse(body: unknown): PlanChangePreview {
  const data = (body as { data?: Record<string, unknown> } | null)?.data ?? {};
  const txn = data.immediate_transaction as
    | {
        currency_code?: string;
        details?: { totals?: { grand_total?: string } };
      }
    | null
    | undefined;
  const total = Number(txn?.details?.totals?.grand_total ?? 0);
  return {
    dueNow: Number.isFinite(total) && total > 0 ? Math.round(total) : 0,
    currency:
      txn?.currency_code ??
      (typeof data.currency_code === "string" ? data.currency_code : "USD"),
  };
}
