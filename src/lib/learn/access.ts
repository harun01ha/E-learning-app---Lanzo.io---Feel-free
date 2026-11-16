/**
 * Who can open what. Free: every route up to its first real milestone (the
 * phases marked free). Premium: everything. A 7-day free trial gives full
 * access once per account.
 *
 * Two switches, both off during the friends beta:
 * - PREMIUM_LOCKS=on   locks the premium phases for free accounts.
 * - PAYMENTS_LIVE=on   shows the payment step (needs the trade licence and
 *                      Stripe first). Off: the paywall offers the trial and
 *                      says payments open soon.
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
  /** Can people pay yet? */
  payments: boolean;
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
  const paid = account.kind === "team" || account.plan === "premium";
  return {
    locks: flags.locks,
    premium: !flags.locks || paid || trial === "active",
    trial,
    trialDaysLeft: trial === "active" ? left : 0,
    payments: flags.payments,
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
};
