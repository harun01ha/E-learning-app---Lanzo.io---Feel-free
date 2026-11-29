// Server only: reads PostHog with a personal API key and Paddle with the
// payments API key. Never import from a client component.
import type { Payload } from "payload";

import { apiBase, paddleConfig, type PaddleConfig } from "@/lib/billing/paddle";
import { isStaffEmail, TEST_TRANSACTIONS } from "@/lib/staff";

/**
 * The numbers on the admin's live dashboard: who is on the website now
 * (PostHog), who is signed in to the app (our database) and the money
 * (Paddle). Each part works on its own: if one service doesn't answer, the
 * others still show, with a plain note about the missing one.
 */

const MIN = 60_000;
const DAY = 86_400_000;
/** Dubai is UTC+4 all year (no summer time). "Today" means a Dubai day. */
const DUBAI_OFFSET = 4 * 3_600_000;

/** Midnight in Dubai at the start of `now`'s day, as a UTC time. */
export function dubaiDayStart(now: number) {
  return Math.floor((now + DUBAI_OFFSET) / DAY) * DAY - DUBAI_OFFSET;
}

/** The 1st of `now`'s month in Dubai, at midnight, as a UTC time. */
export function dubaiMonthStart(now: number) {
  const d = new Date(now + DUBAI_OFFSET);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) - DUBAI_OFFSET;
}

/** Amounts per currency, in the smallest unit (cents). */
export type Money = Record<string, number>;

function add(m: Money, currency: string | undefined, cents: number) {
  const c = (currency || "USD").toUpperCase();
  m[c] = (m[c] ?? 0) + cents;
}

const cents = (v: unknown) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n) : 0;
};

// ---------------------------------------------------------------- Visitors

export type VisitorNow = {
  page: string;
  country: string | null;
  from: string | null;
  lastSeen: string;
};

export type Visitors =
  | {
      ok: true;
      now: number;
      last30min: number;
      today: number;
      week: number;
      /** Visitors from the UAE left out because hideUae was on. */
      hiddenUae: { now: number; today: number };
      people: VisitorNow[];
      topPages: { page: string; visitors: number }[];
      sources: { source: string; visitors: number }[];
      countries: { country: string; visitors: number }[];
    }
  | { ok: false; reason: string };

export type PosthogConfig = { host: string; projectId: string; key: string };

export function posthogConfig(
  env: Record<string, string | undefined>,
): PosthogConfig | null {
  const key = env.POSTHOG_PERSONAL_API_KEY?.trim();
  if (!key) return null;
  return {
    key,
    projectId: env.POSTHOG_PROJECT_ID?.trim() || "320278",
    host: (env.POSTHOG_API_HOST?.trim() || "https://eu.posthog.com").replace(
      /\/$/,
      "",
    ),
  };
}

async function hogql(config: PosthogConfig, query: string) {
  const r = await fetch(
    `${config.host}/api/projects/${config.projectId}/query/`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: { kind: "HogQLQuery", query } }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    },
  );
  if (!r.ok) throw new Error(`PostHog answered ${r.status}`);
  const body = (await r.json()) as { results?: unknown[][] };
  return body.results ?? [];
}

/** Only the real website: not previews, not a laptop running the app. */
const SITE = `properties.$host IN ('lanzo.io', 'www.lanzo.io')`;
const UAE = `ifNull(properties.$geoip_country_code, '') = 'AE'`;
const NOT_UAE = `ifNull(properties.$geoip_country_code, '') != 'AE'`;

/** The PostHog questions, as HogQL. `since` is a UTC time in ms. */
export function visitorQueries(todayStart: number, hideUae: boolean) {
  const today = `toDateTime(${Math.floor(todayStart / 1000)})`;
  const keep = hideUae ? `AND ${NOT_UAE}` : "";
  return {
    totals: `SELECT
  uniqIf(distinct_id, timestamp > now() - INTERVAL 5 MINUTE ${keep}),
  uniqIf(distinct_id, timestamp > now() - INTERVAL 30 MINUTE ${keep}),
  uniqIf(distinct_id, timestamp >= ${today} ${keep}),
  uniqIf(distinct_id, 1 = 1 ${keep}),
  uniqIf(distinct_id, timestamp > now() - INTERVAL 5 MINUTE AND ${UAE}),
  uniqIf(distinct_id, timestamp >= ${today} AND ${UAE})
FROM events
WHERE timestamp > now() - INTERVAL 7 DAY AND ${SITE}`,
    people: `SELECT
  argMax(properties.$pathname, timestamp),
  any(properties.$geoip_country_name),
  argMin(properties.$referring_domain, timestamp),
  max(timestamp)
FROM events
WHERE timestamp > now() - INTERVAL 5 MINUTE AND ${SITE} ${keep}
GROUP BY distinct_id
ORDER BY max(timestamp) DESC
LIMIT 25`,
    breakdown: `SELECT 'page', properties.$pathname AS v, uniq(distinct_id) AS n
FROM events
WHERE event = '$pageview' AND timestamp >= ${today} AND ${SITE} ${keep}
GROUP BY v ORDER BY n DESC LIMIT 8
UNION ALL
SELECT 'source', properties.$referring_domain AS v, uniq(distinct_id) AS n
FROM events
WHERE event = '$pageview' AND timestamp >= ${today} AND ${SITE} ${keep}
GROUP BY v ORDER BY n DESC LIMIT 8
UNION ALL
SELECT 'country', properties.$geoip_country_name AS v, uniq(distinct_id) AS n
FROM events
WHERE event = '$pageview' AND timestamp >= ${today} AND ${SITE} ${keep}
GROUP BY v ORDER BY n DESC LIMIT 8`,
  };
}

/** "$direct" and the site itself mean "typed the address / came back". */
export function sourceName(domain: unknown) {
  const d = typeof domain === "string" ? domain : "";
  if (!d || d === "$direct" || d === "lanzo.io" || d === "www.lanzo.io")
    return "Direct or returning";
  if (/google/.test(d)) return "Google";
  if (/(^|\.)t\.co$|twitter|x\.com/.test(d)) return "X";
  if (/instagram/.test(d)) return "Instagram";
  if (/tiktok/.test(d)) return "TikTok";
  if (/threads/.test(d)) return "Threads";
  if (/facebook/.test(d)) return "Facebook";
  if (/youtube/.test(d)) return "YouTube";
  if (/reddit/.test(d)) return "Reddit";
  if (/chatgpt|openai/.test(d)) return "ChatGPT";
  return d.replace(/^www\./, "");
}

/** Joins rows for the same source name (e.g. several Google domains). */
function mergeSources(rows: { source: string; visitors: number }[]) {
  const m = new Map<string, number>();
  for (const r of rows) m.set(r.source, (m.get(r.source) ?? 0) + r.visitors);
  return [...m]
    .map(([source, visitors]) => ({ source, visitors }))
    .sort((a, b) => b.visitors - a.visitors);
}

export async function loadVisitors(
  config: PosthogConfig | null,
  hideUae: boolean,
  now = Date.now(),
): Promise<Visitors> {
  if (!config)
    return {
      ok: false,
      reason:
        "Not connected yet: add POSTHOG_PERSONAL_API_KEY in Vercel (see docs/live-dashboard.md).",
    };
  const q = visitorQueries(dubaiDayStart(now), hideUae);
  try {
    const [totals, people, breakdown] = await Promise.all([
      hogql(config, q.totals),
      hogql(config, q.people),
      hogql(config, q.breakdown),
    ]);
    const t = (totals[0] ?? []).map((v) => Number(v) || 0);
    const pick = (kind: string) =>
      breakdown
        .filter((r) => r[0] === kind)
        .map((r) => ({ v: r[1], n: Number(r[2]) || 0 }));
    return {
      ok: true,
      now: t[0] ?? 0,
      last30min: t[1] ?? 0,
      today: t[2] ?? 0,
      week: t[3] ?? 0,
      hiddenUae: hideUae
        ? { now: t[4] ?? 0, today: t[5] ?? 0 }
        : { now: 0, today: 0 },
      people: people.map((r) => ({
        page: String(r[0] ?? "/"),
        country: r[1] ? String(r[1]) : null,
        from: r[2] ? sourceName(r[2]) : null,
        lastSeen: String(r[3] ?? ""),
      })),
      topPages: pick("page").map((r) => ({
        page: String(r.v ?? "/"),
        visitors: r.n,
      })),
      sources: mergeSources(
        pick("source").map((r) => ({ source: sourceName(r.v), visitors: r.n })),
      ),
      countries: pick("country").map((r) => ({
        country: r.v ? String(r.v) : "Unknown",
        visitors: r.n,
      })),
    };
  } catch (error) {
    return {
      ok: false,
      reason:
        error instanceof Error && /40[13]/.test(error.message)
          ? 'PostHog refused the key. Check that POSTHOG_PERSONAL_API_KEY has the "Query: Read" permission for this project.'
          : "PostHog didn't answer. Trying again shortly.",
    };
  }
}

// ---------------------------------------------------------------- Members

export type SignedIn = {
  now: number;
  last30min: number;
  today: number;
  week: number;
  people: { name: string; plan: string; lastSeen: string }[];
};

type MemberRow = {
  name?: string | null;
  email?: string | null;
  plan?: string | null;
  lastSeenAt?: string | null;
};

/** Counts members by when they last had the app open, team left out. */
export function countSignedIn(members: MemberRow[], now: number): SignedIn {
  const seen = members
    .filter((m) => m.lastSeenAt && !isStaffEmail(m.email))
    .map((m) => ({ ...m, at: Date.parse(String(m.lastSeenAt)) }))
    .filter((m) => Number.isFinite(m.at))
    .sort((a, b) => b.at - a.at);
  const since = (t: number) => seen.filter((m) => m.at > t).length;
  return {
    now: since(now - 5 * MIN),
    last30min: since(now - 30 * MIN),
    today: since(dubaiDayStart(now) - 1),
    week: since(now - 7 * DAY),
    people: seen
      .filter((m) => m.at > now - 30 * MIN)
      .slice(0, 25)
      .map((m) => ({
        name: m.name?.trim() || m.email || "No name yet",
        plan: m.plan === "premium" ? "Premium" : "Free",
        lastSeen: new Date(m.at).toISOString(),
      })),
  };
}

export async function loadSignedIn(
  payload: Payload,
  now = Date.now(),
): Promise<SignedIn> {
  const { docs } = await payload.find({
    collection: "testers",
    where: {
      lastSeenAt: { greater_than: new Date(now - 7 * DAY).toISOString() },
    },
    limit: 5000,
    depth: 0,
    pagination: false,
    select: { name: true, email: true, plan: true, lastSeenAt: true },
    overrideAccess: true,
  });
  return countSignedIn(docs, now);
}

// ---------------------------------------------------------------- Revenue

type Totals = {
  grand_total?: string;
  total?: string;
  earnings?: string | null;
  currency_code?: string;
};

export type PaddleTxn = {
  id: string;
  status?: string;
  customer_id?: string | null;
  customer?: { email?: string | null } | null;
  billed_at?: string | null;
  created_at?: string;
  currency_code?: string;
  origin?: string;
  items?: { price?: { id?: string; name?: string | null } | null }[];
  details?: {
    totals?: Totals | null;
    payout_totals?: Totals | null;
  } | null;
};

export type PaddleAdjustment = {
  id: string;
  transaction_id?: string;
  action?: string;
  status?: string;
  currency_code?: string;
  totals?: { total?: string; currency_code?: string } | null;
  payout_totals?: { total?: string; currency_code?: string } | null;
  created_at?: string;
};

export type PaddleSub = {
  id: string;
  status?: string;
  customer_id?: string | null;
  currency_code?: string;
  items?: {
    quantity?: number;
    price?: {
      id?: string;
      unit_price?: { amount?: string; currency_code?: string } | null;
      billing_cycle?: { interval?: string; frequency?: number } | null;
    } | null;
  }[];
};

export type Sale = {
  id: string;
  when: string;
  email: string | null;
  plan: string;
  amount: Money;
  refunded: boolean;
  test: boolean;
};

export type Revenue =
  | {
      ok: true;
      mrr: Money;
      paying: number;
      trialing: number;
      /** What the people in a free trial would add per month if they stay. */
      trialMrr: Money;
      today: Money;
      week: Money;
      month: Money;
      allTime: Money;
      youKeep: Money;
      refunds: Money;
      refundCount: number;
      sales: Sale[];
      tests: { count: number; amount: Money };
    }
  | { ok: false; reason: string };

/** Monthly value of one subscription, in cents per currency. */
export function monthlyValue(sub: PaddleSub): Money {
  const m: Money = {};
  for (const item of sub.items ?? []) {
    const price = item.price;
    const amount = cents(price?.unit_price?.amount) * (item.quantity ?? 1);
    const cycle = price?.billing_cycle;
    const every = Math.max(1, cycle?.frequency ?? 1);
    const perMonth =
      cycle?.interval === "year"
        ? amount / (12 * every)
        : cycle?.interval === "week"
          ? (amount * 52) / (12 * every)
          : cycle?.interval === "day"
            ? (amount * 365) / (12 * every)
            : amount / every;
    add(
      m,
      price?.unit_price?.currency_code ?? sub.currency_code,
      Math.round(perMonth),
    );
  }
  return m;
}

function addMoney(into: Money, from: Money) {
  for (const [c, v] of Object.entries(from)) add(into, c, v);
}

/** Paid amount of a transaction: what the customer paid, tax included. */
function paidOf(t: PaddleTxn): Money {
  const m: Money = {};
  const tot = t.details?.totals;
  add(m, tot?.currency_code ?? t.currency_code, cents(tot?.grand_total));
  return m;
}

/** What lands in the Paddle balance, after Paddle's fee and the tax. */
function earningsOf(t: PaddleTxn): Money {
  const m: Money = {};
  const p = t.details?.payout_totals ?? t.details?.totals;
  add(m, p?.currency_code ?? t.currency_code, cents(p?.earnings));
  return m;
}

function planName(t: PaddleTxn, config: Pick<PaddleConfig, "prices">) {
  const id = t.items?.[0]?.price?.id;
  if (id && id === config.prices.monthly) return "Monthly";
  if (id && id === config.prices.yearly) return "Yearly";
  if (id && id === config.prices.founding) return "Founding";
  return t.items?.[0]?.price?.name || "Other";
}

/** Turns Paddle's lists into the dashboard's money numbers. */
export function summarizeRevenue(
  input: {
    transactions: PaddleTxn[];
    adjustments: PaddleAdjustment[];
    subscriptions: PaddleSub[];
    /** Customer id -> email, for subscriptions. */
    emails: Record<string, string | null>;
  },
  config: Pick<PaddleConfig, "prices">,
  now = Date.now(),
): Extract<Revenue, { ok: true }> {
  const isTest = (t: PaddleTxn) =>
    TEST_TRANSACTIONS.includes(t.id) ||
    isStaffEmail(t.customer?.email ?? input.emails[t.customer_id ?? ""]);
  const refunds = input.adjustments.filter(
    (a) =>
      a.action === "refund" &&
      (a.status === "approved" || a.status === "pending_approval"),
  );
  const refundedIds = new Set(refunds.map((a) => a.transaction_id));
  const testIds = new Set(input.transactions.filter(isTest).map((t) => t.id));

  const real = input.transactions.filter(
    (t) =>
      (t.status === "completed" || t.status === "paid") &&
      cents(t.details?.totals?.grand_total) > 0 &&
      !testIds.has(t.id),
  );
  const tests = input.transactions.filter(
    (t) => testIds.has(t.id) && cents(t.details?.totals?.grand_total) > 0,
  );

  const sum = (from: number) => {
    const m: Money = {};
    for (const t of real)
      if (Date.parse(t.billed_at ?? t.created_at ?? "") >= from)
        addMoney(m, paidOf(t));
    return m;
  };

  const youKeep: Money = {};
  for (const t of real) addMoney(youKeep, earningsOf(t));
  const refundMoney: Money = {};
  let refundCount = 0;
  for (const a of refunds) {
    if (testIds.has(a.transaction_id ?? "")) continue;
    refundCount++;
    add(
      refundMoney,
      a.totals?.currency_code ?? a.currency_code,
      cents(a.totals?.total),
    );
  }
  const testMoney: Money = {};
  for (const t of tests) addMoney(testMoney, paidOf(t));

  const mrr: Money = {};
  const trialMrr: Money = {};
  let paying = 0;
  let trialing = 0;
  for (const s of input.subscriptions) {
    if (isStaffEmail(input.emails[s.customer_id ?? ""])) continue;
    if (s.status === "trialing") {
      trialing++;
      addMoney(trialMrr, monthlyValue(s));
    } else if (s.status === "active" || s.status === "past_due") {
      paying++;
      addMoney(mrr, monthlyValue(s));
    }
  }

  const toSale = (t: PaddleTxn, test: boolean): Sale => ({
    id: t.id,
    when: t.billed_at ?? t.created_at ?? "",
    email: t.customer?.email ?? input.emails[t.customer_id ?? ""] ?? null,
    plan: planName(t, config),
    amount: paidOf(t),
    refunded: refundedIds.has(t.id),
    test,
  });

  return {
    ok: true,
    mrr,
    paying,
    trialing,
    trialMrr,
    today: sum(dubaiDayStart(now)),
    week: sum(now - 7 * DAY),
    month: sum(dubaiMonthStart(now)),
    allTime: sum(0),
    youKeep,
    refunds: refundMoney,
    refundCount,
    sales: [
      ...real.map((t) => toSale(t, false)),
      ...tests.map((t) => toSale(t, true)),
    ]
      .sort((a, b) => Date.parse(b.when) - Date.parse(a.when))
      .slice(0, 15),
    tests: { count: tests.length, amount: testMoney },
  };
}

async function paddleList<T>(config: PaddleConfig, path: string) {
  const r = await fetch(`${apiBase(config)}${path}`, {
    headers: { Authorization: `Bearer ${config.apiKey}` },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!r.ok) throw new Error(`Paddle answered ${r.status} for ${path}`);
  return ((await r.json()) as { data?: T[] }).data ?? [];
}

export async function loadRevenue(
  env: Record<string, string | undefined>,
  now = Date.now(),
): Promise<Revenue> {
  const config = paddleConfig(env);
  if (!config)
    return { ok: false, reason: "Website payments aren't set up (Paddle)." };
  try {
    const [transactions, adjustments, subscriptions] = await Promise.all([
      paddleList<PaddleTxn>(
        config,
        "/transactions?status=completed,paid&include=customer&per_page=200&order_by=created_at[DESC]",
      ),
      paddleList<PaddleAdjustment>(
        config,
        "/adjustments?action=refund&per_page=50",
      ),
      paddleList<PaddleSub>(
        config,
        "/subscriptions?status=active,trialing,past_due&per_page=200",
      ),
    ]);
    const emails: Record<string, string | null> = {};
    for (const t of transactions)
      if (t.customer_id && t.customer?.email)
        emails[t.customer_id] = t.customer.email;
    const missing = [
      ...new Set(
        subscriptions
          .map((s) => s.customer_id)
          .filter((id): id is string => !!id && !(id in emails)),
      ),
    ].slice(0, 200);
    if (missing.length)
      for (const c of await paddleList<{ id: string; email?: string }>(
        config,
        `/customers?id=${missing.join(",")}&per_page=200`,
      ))
        emails[c.id] = c.email ?? null;
    return summarizeRevenue(
      { transactions, adjustments, subscriptions, emails },
      config,
      now,
    );
  } catch (error) {
    const code = error instanceof Error ? error.message : "";
    return {
      ok: false,
      reason: /40[13]/.test(code)
        ? "Paddle refused the request. The Paddle API key may need read permission for transactions, adjustments, subscriptions and customers."
        : "Paddle didn't answer. Trying again shortly.",
    };
  }
}

// ---------------------------------------------------------------- All

export type LiveStats = {
  at: string;
  visitors: Visitors;
  signedIn: SignedIn;
  revenue: Revenue;
};

/** A short memory so several admin tabs don't ask the services each time. */
const cache = new Map<string, { at: number; value: unknown }>();
async function remember<T>(key: string, ms: number, load: () => Promise<T>) {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < ms) return hit.value as T;
  const value = await load();
  cache.set(key, { at: Date.now(), value });
  return value;
}

export async function loadLiveStats(
  payload: Payload,
  options: { hideUae: boolean },
): Promise<LiveStats> {
  const env = process.env;
  const [visitors, signedIn, revenue] = await Promise.all([
    remember(`visitors:${options.hideUae}`, 15_000, () =>
      loadVisitors(posthogConfig(env), options.hideUae),
    ),
    loadSignedIn(payload),
    remember("revenue", 60_000, () => loadRevenue(env)),
  ]);
  return { at: new Date().toISOString(), visitors, signedIn, revenue };
}
