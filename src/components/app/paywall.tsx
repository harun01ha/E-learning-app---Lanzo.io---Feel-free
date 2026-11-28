"use client";

import {
  ArrowRight,
  Bell,
  Check,
  Crown,
  Map as MapIcon,
  Package,
  Rocket,
  Unlock,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { track } from "@/lib/analytics";
import {
  FOUNDING,
  PLANS,
  type PlanId,
  chargeDate,
  perMonth,
  savePercent,
} from "@/lib/billing/plans";
import type { Access } from "@/lib/learn/access";
import type { PaywallData, WebOffer } from "@/lib/learn/paywall";
import { cn } from "@/lib/utils";

import { feedback } from "./feedback";
import { webCheckout } from "./paddle";
import {
  buy,
  canBuyInApp,
  redeemCode,
  reminderDay,
  restore,
  scheduleTrialReminder,
  type StorePrice,
  storePrices,
} from "./native";
import { useProgress } from "./progress";
import { SharkPose } from "./shark";
import { useLocale, useT } from "@/components/app/i18n";
import { plural } from "@/lib/i18n/translate";
import { INTL_LOCALE } from "@/lib/i18n/locales";

const primaryButton =
  "bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-5 text-base font-semibold shadow-lg shadow-primary/25 outline-none focus-visible:ring-[3px] disabled:opacity-60 active:scale-[0.98] transition-transform";
const smallLink =
  "text-muted-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-2 text-xs font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px]";

/** Apple's standard licence: the Terms of Use every App Store app may use. */
const TERMS_URL =
  "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

/**
 * The paywall. Built the way the best-converting subscription apps do it:
 * personal headline, what opens (not a feature list), the yearly plan picked
 * first with its real saving, the free trial explained day by day with a
 * reminder before any charge, and one big button. Honest on purpose: no
 * countdowns, no fake discounts, no made-up reviews, and the close button is
 * always there.
 *
 * - In the iPhone app: Apple's payment sheet (through RevenueCat).
 * - On the website: Paddle's checkout window when web payments are on
 *   (`web`), with the founding plan while spots are left; otherwise a
 *   pointer to the iPhone app.
 */
export function Paywall({
  access,
  data,
  backHref,
  nextHref,
  memberId,
  web = null,
  saved = true,
}: {
  access: Access;
  data: PaywallData;
  /** Where the close button goes. */
  backHref: string;
  /** Where to go once unlocked (default: stay and refresh). */
  nextHref?: string;
  /** The RevenueCat customer id ("lanzo-12"), or null for team accounts. */
  memberId: string | null;
  /** Website payments, when they're on. */
  web?: WebOffer | null;
  /** The account is saved (has an email), so it can pay on the website. */
  saved?: boolean;
}) {
  const t = useT();
  const router = useRouter();
  const progress = useProgress();
  const [busy, setBusy] = useState<null | "buy" | "restore">(null);
  const [message, setMessage] = useState<string | null>(null);
  const foundingOpen = Boolean(web?.founding?.open);
  const [plan, setPlan] = useState<PlanId | "founding">(
    foundingOpen ? "founding" : "yearly",
  );
  const [native, setNative] = useState(false);
  const [store, setStore] = useState<Partial<Record<PlanId, StorePrice>>>({});
  const route = data.route;

  useEffect(() => {
    track("paywall_viewed", { route: route?.slug ?? null });
    const inApp = canBuyInApp() && Boolean(memberId);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the app shell is only known in the browser
    setNative(inApp);
    if (inApp) void storePrices(memberId!).then(setStore);
  }, [route?.slug, memberId]);

  const done = progress ? Object.keys(progress.done).length : 0;
  const freeDone =
    route && progress
      ? route.freeLessons.length > 0 &&
        route.freeLessons.every((s) => progress.done[s])
      : false;

  // Real local prices from Apple when we have them; ours otherwise.
  const yearly = store.yearly ?? {
    price: data.prices.yearly ?? PLANS.yearly.price,
    amount: PLANS.yearly.amount,
    currency: "USD",
  };
  const monthly = store.monthly ?? {
    price: data.prices.monthly ?? PLANS.monthly.price,
    amount: PLANS.monthly.amount,
    currency: "USD",
  };
  const save = savePercent(yearly.amount, monthly.amount);
  const trialDays = plan === "yearly" ? PLANS.yearly.trialDays : 0;
  const chosen =
    plan === "founding"
      ? { price: FOUNDING.price, amount: FOUNDING.amount, currency: "USD" }
      : plan === "yearly"
        ? yearly
        : monthly;
  // Website payments show only outside the iPhone app (Apple's rules).
  const onWeb = !native && Boolean(web);

  const unlocked = async () => {
    // RevenueCat may need a moment to see Apple's receipt: ask a few times.
    for (let i = 0; i < 4; i++) {
      const r = await fetch("/api/billing/refresh", { method: "POST" }).catch(
        () => null,
      );
      const body = (await r?.json().catch(() => null)) as {
        premium?: boolean;
      } | null;
      if (body?.premium) return true;
      await new Promise((ok) => setTimeout(ok, 1200 * (i + 1)));
    }
    return false;
  };

  const goOn = () => {
    if (nextHref) router.push(nextHref);
    router.refresh();
  };

  const purchase = async () => {
    if (!memberId) return;
    setBusy("buy");
    setMessage(null);
    track("upgrade_tapped", { plan, native: true });
    if (plan === "founding") return;
    const result = await buy(memberId, plan);
    if (result === "cancelled") {
      track("purchase_cancelled", { plan });
      setBusy(null);
      return;
    }
    if (result === "failed") {
      track("purchase_failed", { plan });
      setMessage("Apple couldn't finish the payment. Nothing was charged.");
      setBusy(null);
      return;
    }
    feedback("unlock");
    track("purchase_done", { plan, trial: trialDays > 0 });
    if (trialDays > 0) void scheduleTrialReminder(trialDays);
    if (await unlocked()) goOn();
    else {
      setMessage(
        "Payment done. Unlocking is taking a moment: tap Restore purchases if lessons stay locked.",
      );
      setBusy(null);
    }
  };

  const unlockedWeb = async (transactionId: string) => {
    // Ask Paddle about this payment: a few tries while it finishes.
    for (let i = 0; i < 5; i++) {
      const r = await fetch("/api/billing/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transactionId }),
      }).catch(() => null);
      const body = (await r?.json().catch(() => null)) as {
        premium?: boolean;
      } | null;
      if (body?.premium) return true;
      await new Promise((ok) => setTimeout(ok, 1500 * (i + 1)));
    }
    return false;
  };

  const purchaseWeb = async () => {
    if (!saved) {
      // Pay only with a saved account, so Premium can't be lost with the
      // browser. The premium page asks them to save it first.
      router.push(
        `/learn/premium${route ? `?route=${encodeURIComponent(route.slug)}` : ""}`,
      );
      return;
    }
    setBusy("buy");
    setMessage(null);
    track("upgrade_tapped", { plan, native: false });
    const result = await webCheckout(plan);
    if (result.kind === "closed") {
      track("purchase_cancelled", { plan, web: true });
      setBusy(null);
      return;
    }
    if (result.kind === "error") {
      track("purchase_failed", { plan, web: true, reason: result.reason });
      setMessage(
        result.reason === "founding-full"
          ? t("The founding spots just ran out. Pick yearly or monthly.")
          : result.reason === "already-premium"
            ? t("You already have Premium.")
            : t(
                "The payment window didn't open. Check your connection and try again. Nothing was charged.",
              ),
      );
      setBusy(null);
      if (result.reason === "already-premium") router.refresh();
      return;
    }
    feedback("unlock");
    track("purchase_done", { plan, trial: trialDays > 0, web: true });
    if (await unlockedWeb(result.transactionId)) goOn();
    else {
      setMessage(
        t(
          "Payment done. Unlocking is taking a moment: refresh this page in a minute. Paddle has emailed your receipt.",
        ),
      );
      setBusy(null);
    }
  };

  const restorePurchases = async () => {
    if (!memberId) return;
    setBusy("restore");
    setMessage(null);
    track("restore_tapped");
    const ok = (await restore(memberId)) && (await unlocked());
    if (ok) {
      feedback("unlock");
      goOn();
    } else {
      setMessage(t("No Lanzo Premium found for this Apple ID."));
      setBusy(null);
    }
  };

  if (access.premium)
    return (
      <Shell backHref={backHref}>
        <div className="animate-rise-in mt-4 text-center">
          <SharkPose pose="win" size={140} className="mx-auto" />
          <h1 className="font-display mt-3 text-3xl leading-tight font-bold">
            {access.trial === "active"
              ? plural(
                  t,
                  access.trialDaysLeft,
                  "Free trial: {n} day left",
                  "Free trial: {n} days left",
                )
              : t("You have Lanzo Premium")}
          </h1>
          <p className="text-muted-foreground mt-2 text-base">
            {t("Every route, lesson and toolkit is open.")}
          </p>
        </div>
        <div className="mt-auto pt-8">
          <Link href={nextHref ?? backHref} className={primaryButton}>
            {t("Keep building")}
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </div>
      </Shell>
    );

  const title = freeDone
    ? t("You finished the free part of {route}", { route: route!.name })
    : route
      ? t("Build all of your {route} business", { route: route.name })
      : t("Build your whole business with Lanzo");

  const opens = [
    {
      icon: Unlock,
      text:
        route && route.lockedLessons > 0
          ? t("{n} more lessons in {route}, step by step", {
              n: route.lockedLessons,
              route: route.name,
            })
          : t("Every lesson, step by step"),
    },
    {
      icon: MapIcon,
      text: t("All {n} business routes. Switch any time", { n: data.routes }),
    },
    { icon: Package, text: t("Every toolkit: templates, checklists, sheets") },
    { icon: Rocket, text: t("Run and scale: what to do after the first sale") },
  ];

  return (
    <Shell
      backHref={backHref}
      onClose={() => track("paywall_closed", { route: route?.slug ?? null })}
      restore={native ? restorePurchases : undefined}
      busy={busy}
    >
      <div className="animate-rise-in text-center">
        <SharkPose pose="pack" size={112} className="mx-auto" />
        <p className="text-reward-ink mt-1 inline-flex items-center gap-1 text-xs font-bold tracking-wide uppercase">
          <Crown className="size-3.5" aria-hidden="true" />
          {t("Lanzo Premium")}
        </p>
        <h1 className="font-display mt-1 text-[1.65rem] leading-[1.15] font-bold text-balance">
          {title}
        </h1>
        {done > 0 && (
          <p className="text-muted-foreground mt-2 text-base text-balance">
            {t("You've finished")}{" "}
            <strong className="text-foreground">
              {plural(t, done, "{n} lesson", "{n} lessons")}
            </strong>
            . {t("Don't stop at the start.")}
          </p>
        )}
      </div>

      <ul className="mt-5 space-y-2.5" aria-label={t("What opens")}>
        {opens.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3">
            <span className="bg-primary-soft text-primary-ink flex size-8 shrink-0 items-center justify-center rounded-xl">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <span className="text-[0.95rem] leading-snug font-medium">
              {text}
            </span>
          </li>
        ))}
      </ul>

      <fieldset className="mt-5 space-y-2.5">
        <legend className="sr-only">{t("Choose a plan")}</legend>
        {onWeb && foundingOpen && (
          <PlanOption
            id="founding"
            selected={plan === "founding"}
            onSelect={() => {
              setPlan("founding");
              track("plan_selected", { plan: "founding" });
            }}
            title={t("Founding member")}
            badge={
              web?.founding?.reserved
                ? t("Your spot")
                : t("{n} left", { n: web?.founding?.left ?? 0 })
            }
            price={FOUNDING.price}
            per="year"
            note={t("Limited spots · this price while you stay")}
          />
        )}
        <PlanOption
          id="yearly"
          selected={plan === "yearly"}
          onSelect={() => {
            setPlan("yearly");
            track("plan_selected", { plan: "yearly" });
          }}
          title={t("Yearly")}
          badge={save > 0 ? t("Save {n}%", { n: save }) : t("Best value")}
          price={yearly.price}
          per="year"
          note={`${PLANS.yearly.trialDays > 0 ? t("{n} days free · ", { n: PLANS.yearly.trialDays }) : ""}${t("just {price}/month", { price: perMonth(yearly.amount, yearly.currency) })}`}
        />
        <PlanOption
          id="monthly"
          selected={plan === "monthly"}
          onSelect={() => {
            setPlan("monthly");
            track("plan_selected", { plan: "monthly" });
          }}
          title={t("Monthly")}
          price={monthly.price}
          per="month"
          note={t("Cancel any time")}
        />
      </fieldset>

      {trialDays > 0 && (
        <TrialTimeline days={trialDays} price={yearly.price} web={onWeb} />
      )}

      <div
        data-focus-sticky
        className="bg-background/95 sticky bottom-0 -mx-4 mt-5 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur"
      >
        {message && (
          <p role="alert" className="text-mistake-ink mb-2 text-center text-sm">
            {t(message)}
          </p>
        )}
        {onWeb ? (
          <>
            <button
              type="button"
              disabled={busy !== null}
              onClick={purchaseWeb}
              className={primaryButton}
            >
              {busy === "buy"
                ? t("Opening secure checkout…")
                : !saved
                  ? t("Save my account to continue")
                  : trialDays > 0
                    ? t("Start my {n}-day free trial", { n: trialDays })
                    : t("Continue to payment")}
              {busy !== "buy" && (
                <ArrowRight className="size-5" aria-hidden="true" />
              )}
            </button>
            <p className="text-muted-foreground mt-2 text-center text-xs leading-relaxed">
              {trialDays > 0
                ? t("{n} days free, then {price} a year.", {
                    n: trialDays,
                    price: chosen.price,
                  })
                : plan === "monthly"
                  ? t("{price} a month. Renews monthly.", {
                      price: chosen.price,
                    })
                  : t("{price} a year. Renews yearly.", {
                      price: chosen.price,
                    })}{" "}
              {t(
                "Cancel any time in Profile. Payments by Paddle, with a 14-day refund.",
              )}
            </p>
          </>
        ) : native ? (
          <>
            <button
              type="button"
              disabled={busy !== null}
              onClick={purchase}
              className={primaryButton}
            >
              {busy === "buy"
                ? t("Opening Apple…")
                : trialDays > 0
                  ? t("Start my {n}-day free trial", { n: trialDays })
                  : t("Continue")}
              {busy !== "buy" && (
                <ArrowRight className="size-5" aria-hidden="true" />
              )}
            </button>
            <p className="text-muted-foreground mt-2 text-center text-xs leading-relaxed">
              {trialDays > 0
                ? t(
                    "{n} days free, then {price} a year. Cancel any time in Settings.",
                    { n: trialDays, price: chosen.price },
                  )
                : t(
                    "{price} a month. Renews monthly. Cancel any time in Settings.",
                    { price: chosen.price },
                  )}
            </p>
          </>
        ) : (
          <>
            <p className="bg-reward-soft text-reward-ink rounded-2xl p-3 text-center text-sm font-medium">
              {t(
                "Premium is sold in the Lanzo iPhone app. Web payments open soon. Everything you built stays yours.",
              )}
            </p>
            <Link href={backHref} className={cn(primaryButton, "mt-3")}>
              {t("Back to my route")}
            </Link>
          </>
        )}
      </div>

      <nav
        aria-label={t("Purchase links")}
        className="flex flex-wrap items-center justify-center gap-x-1"
      >
        {native && (
          <button
            type="button"
            className={smallLink}
            onClick={() => memberId && void redeemCode(memberId)}
          >
            {t("Redeem code")}
          </button>
        )}
        {onWeb ? (
          <>
            <Link href="/terms" className={smallLink}>
              {t("Terms")}
            </Link>
            <Link href="/refunds" className={smallLink}>
              {t("Refunds")}
            </Link>
          </>
        ) : (
          <a
            href={TERMS_URL}
            className={smallLink}
            target="_blank"
            rel="noreferrer"
          >
            {t("Terms of Use")}
          </a>
        )}
        <Link href="/privacy" className={smallLink}>
          {t("Privacy")}
        </Link>
      </nav>
    </Shell>
  );
}

function Shell({
  children,
  backHref,
  onClose,
  restore,
  busy,
}: {
  children: React.ReactNode;
  backHref: string;
  onClose?: () => void;
  restore?: () => void;
  busy?: string | null;
}) {
  const t = useT();
  return (
    <main
      data-paywall
      data-focus-card
      className="from-primary-soft/70 via-background to-background mx-auto flex w-full max-w-xl flex-1 flex-col bg-gradient-to-b px-4 pt-1"
    >
      <div className="flex items-center justify-between">
        <Link
          href={backHref}
          onClick={onClose}
          aria-label={t("Close")}
          className="bg-card/80 focus-visible:ring-ring/50 -ml-1 inline-flex size-11 items-center justify-center rounded-full border outline-none focus-visible:ring-[3px]"
        >
          <X className="size-5" aria-hidden="true" />
        </Link>
        {restore && (
          <button
            type="button"
            onClick={restore}
            disabled={Boolean(busy)}
            className="text-muted-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
          >
            {busy === "restore" ? t("Restoring…") : t("Restore")}
          </button>
        )}
      </div>
      {children}
    </main>
  );
}

function PlanOption({
  id,
  selected,
  onSelect,
  title,
  badge,
  price,
  per,
  note,
}: {
  id: PlanId | "founding";
  per: "year" | "month";
  selected: boolean;
  onSelect: () => void;
  title: string;
  badge?: string;
  price: string;
  note: string;
}) {
  const t = useT();
  return (
    <label
      className={cn(
        "bg-card has-focus-visible:ring-ring/50 relative flex min-h-16 cursor-pointer flex-wrap items-center gap-3 rounded-2xl border-2 px-4 py-3 transition-colors has-focus-visible:ring-[3px]",
        selected ? "border-primary bg-primary-soft/40" : "border-border",
      )}
    >
      <input
        type="radio"
        name="plan"
        value={id}
        className="sr-only"
        checked={selected}
        onChange={onSelect}
      />
      <span
        aria-hidden="true"
        className={cn(
          "flex size-6 shrink-0 items-center justify-center rounded-full border-2",
          selected
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border",
        )}
      >
        {selected && <Check className="size-3.5" strokeWidth={3} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="font-semibold">{title}</span>
          {badge && (
            <span className="bg-reward text-reward-foreground rounded-full px-2 py-0.5 text-[0.7rem] font-bold">
              {badge}
            </span>
          )}
        </span>
        <span className="text-muted-foreground block text-sm">{note}</span>
      </span>
      <span className="shrink-0 text-right leading-tight">
        <span className="font-display block text-lg font-bold tabular-nums">
          {price}
        </span>
        <span className="text-muted-foreground block text-xs">
          /{per === "year" ? t("year") : t("month")}
        </span>
      </span>
    </label>
  );
}

/** How the free trial works, day by day: the promise that earns the tap. */
function TrialTimeline({
  days,
  price,
  web = false,
}: {
  days: number;
  price: string;
  web?: boolean;
}) {
  const t = useT();
  const locale = useLocale();
  const steps = [
    {
      icon: Unlock,
      when: t("Today"),
      what: t("Everything opens. Keep building."),
    },
    web
      ? {
          icon: Bell,
          when: t("Any day"),
          what: t("Cancel in Profile with a few taps."),
        }
      : {
          icon: Bell,
          when:
            reminderDay(days) === 1
              ? t("Tomorrow")
              : t("Day {n}", { n: reminderDay(days) }),
          what: t("We remind you the trial is ending."),
        },
    {
      icon: Crown,
      when: `${t("Day {n}", { n: days })} · ${chargeDate(days, new Date(), INTL_LOCALE[locale])}`,
      what: t("You pay {price} for the year. Cancel before and pay nothing.", {
        price,
      }),
    },
  ];
  return (
    <section aria-label={t("How the free trial works")} className="mt-4">
      <ol className="relative space-y-3 pl-1">
        <span
          aria-hidden="true"
          className="from-primary to-reward absolute top-4 bottom-4 left-[1.05rem] w-0.5 bg-gradient-to-b"
        />
        {steps.map(({ icon: Icon, when, what }) => (
          <li key={when} className="relative flex items-start gap-3">
            <span className="bg-primary text-primary-foreground relative flex size-8 shrink-0 items-center justify-center rounded-full">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <span className="min-w-0 pt-0.5">
              <span className="block text-sm font-semibold">{when}</span>
              <span className="text-muted-foreground block text-sm leading-snug">
                {what}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
