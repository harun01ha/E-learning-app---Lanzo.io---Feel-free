/**
 * Who can open what. Free: every route up to its first real milestone (the
 * phases marked free). Premium: everything. The old no-card 7-day trial
 * (removed 2026-11-24) still runs out for accounts that started it; new
 * trials are Apple's own, card first, on the yearly plan.
 *
 * Two switches:
 * - PREMIUM_LOCKS=on   locks the premium phases for free accounts.
 * - PAYMENTS_LIVE=on   lets people pay on the website through Paddle (the
 *                      iPhone app sells through Apple whatever this says).
 *
 * Paid access comes from Apple (through RevenueCat) or is given by the team
 * in the admin. An Apple membership carries an end date; a given one doesn't.
 */
export const TRIAL_DAYS = 7;
const DAY_MS = 86_400_000;

export type Access = {
  /** Are premium phases locked for free accounts at all? */
  locks: boolean;
  /** Full access right now (paid, team, or in the trial). */
  premium: boolean;
  trial: "none" | "active" | "ended";
  /** Whole days left in the trial (0 unless active). */
  trialDaysLeft: number;
  /** Can people pay on the web? (The iPhone app always sells through Apple.) */
  payments: boolean;
  /** Who bills this member, when they pay. */
  billing: "apple" | "web" | "gift" | null;
  /** Apple's own free trial is running (first charge not taken yet). */
  storeTrial: boolean;
  /** When the paid period ends or renews (ISO), if known. */
  renews: string | null;
  /** The member turned auto-renew off: access ends at `renews`. */
  cancelled: boolean;
  /** The paid product ("web_monthly", an App Store id…), if paying. */
  product: string | null;
  /** The last payment failed and is being retried. */
  billingIssue: boolean;
};

export type AccessFlags = { locks: boolean; payments: boolean };

export function accessFlags(
  source: Record<string, string | undefined>,
): AccessFlags {
  return {
    locks: source.PREMIUM_LOCKS === "on",
    payments: source.PAYMENTS_LIVE === "on",
  };
}

export function accessFor(
  account: {
    kind: "team" | "tester";
    plan?: string | null;
    trialStartedAt?: string | null;
    premiumUntil?: string | null;
    billingSource?: string | null;
    billingStatus?: string | null;
    billingProduct?: string | null;
  },
  flags: AccessFlags,
  now = Date.now(),
): Access {
  const started = account.trialStartedAt
    ? Date.parse(account.trialStartedAt)
    : NaN;
  const left = Number.isNaN(started)
    ? 0
    : Math.ceil((started + TRIAL_DAYS * DAY_MS - now) / DAY_MS);
  const trial = Number.isNaN(started) ? "none" : left > 0 ? "active" : "ended";
  const until = account.premiumUntil ? Date.parse(account.premiumUntil) : NaN;
  // A day of grace after the end date: Apple renewals can land a little late.
  const current = Number.isNaN(until) || until + DAY_MS > now;
  const paid =
    account.kind === "team" || (account.plan === "premium" && current);
  const source = account.billingSource;
  const billing =
    account.kind === "team" || account.plan !== "premium"
      ? null
      : source === "apple" || source === "web"
        ? source
        : "gift";
  return {
    locks: flags.locks,
    premium: !flags.locks || paid || trial === "active",
    trial,
    trialDaysLeft: trial === "active" ? left : 0,
    payments: flags.payments,
    billing: paid ? billing : null,
    storeTrial: paid && account.billingStatus === "trial",
    renews: paid && !Number.isNaN(until) ? account.premiumUntil! : null,
    cancelled: paid && account.billingStatus === "cancelled",
    product: paid && billing ? (account.billingProduct ?? null) : null,
    billingIssue: paid && account.billingStatus === "billing_issue",
  };
}

/** Can this account open a lesson in a phase (free or premium)? */
export function canOpen(access: Access, free: boolean) {
  return free || access.premium;
}

/** Everything open: used where no account is known (tests, previews). */
export const openAccess: Access = {
  locks: false,
  premium: true,
  trial: "none",
  trialDaysLeft: 0,
  payments: false,
  billing: null,
  storeTrial: false,
  renews: null,
  cancelled: false,
  product: null,
  billingIssue: false,
};
