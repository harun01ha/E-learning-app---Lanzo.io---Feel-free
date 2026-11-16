"use client";

import { ArrowRight, Check, Lock, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { track } from "@/lib/analytics";
import { type Access, TRIAL_DAYS } from "@/lib/learn/access";
import type { PaywallData } from "@/lib/learn/paywall";
import { cn } from "@/lib/utils";

import { feedback } from "./feedback";
import { useProgress } from "./progress";
import { SharkPose } from "./shark";

const primaryButton =
  "bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-5 text-base font-semibold outline-none focus-visible:ring-[3px] disabled:opacity-60";

/**
 * The paywall. It shows value before it asks: what the learner has already
 * built, what opens next, then one button. No countdowns, no fake prices,
 * no pressure: the free part stays free.
 *
 * - No trial used yet: "Start my 7 free days" (no card).
 * - Payments switched on (PAYMENTS_LIVE): the plan picker and payment step.
 * - Trial over and payments off: says premium opens soon.
 */
export function Paywall({
  access,
  data,
  backHref,
  nextHref,
}: {
  access: Access;
  data: PaywallData;
  /** Where the close button goes. */
  backHref: string;
  /** Where to go once the trial starts (default: stay and refresh). */
  nextHref?: string;
}) {
  const router = useRouter();
  const progress = useProgress();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<"yearly" | "monthly">("yearly");
  const route = data.route;

  useEffect(() => {
    track("paywall_viewed", { route: route?.slug ?? null });
  }, [route?.slug]);

  const done = progress ? Object.keys(progress.done).length : 0;
  const actions = progress ? Object.keys(progress.built).length : 0;
  const freeDone =
    route && progress
      ? route.freeLessons.every((s) => progress.done[s]) &&
        route.freeLessons.length > 0
      : false;

  const startTrial = async () => {
    setBusy(true);
    setError(null);
    feedback("unlock");
    track("trial_started", { route: route?.slug ?? null });
    try {
      const r = await fetch("/api/trial", { method: "POST" });
      if (!r.ok) throw new Error();
      if (nextHref) router.push(nextHref);
      router.refresh();
    } catch {
      setError("That didn't work. Check your connection and try again.");
      setBusy(false);
    }
  };

  const pay = async () => {
    setBusy(true);
    setError(null);
    track("upgrade_tapped", { plan });
    try {
      const r = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const body = (await r.json().catch(() => null)) as {
        url?: string;
      } | null;
      if (r.ok && body?.url) window.location.assign(body.url);
      else throw new Error();
    } catch {
      setError("Payments aren't open yet. Nothing was charged.");
      setBusy(false);
    }
  };

  const title = access.premium
    ? "You have Lanzo Premium"
    : freeDone
      ? `You finished the free part of ${route!.name}`
      : route
        ? `Unlock all of ${route.name}`
        : "Build your whole business";

  const opens = [
    route && route.lockedLessons > 0
      ? `${route.lockedLessons} more lessons in ${route.name}, to your first result and beyond`
      : null,
    `All ${data.routes} routes and ${data.lessons} lessons. Switch any time`,
    "Every toolkit pack: templates, checklists and spreadsheets",
    "Run and scale: what to do after the first sale",
  ].filter((x): x is string => Boolean(x));

  const trialOffer = !access.premium && access.trial === "none";
  const canPay = !access.premium && access.payments && !trialOffer;

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pt-1 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <Link
        href={backHref}
        className="focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-1 self-start rounded-full px-2 text-sm font-medium outline-none focus-visible:ring-[3px]"
      >
        <X className="size-5" aria-hidden="true" />
        Close
      </Link>

      <div className="animate-rise-in mt-2 text-center">
        <SharkPose pose="pack" size={132} className="mx-auto" />
        <p className="text-reward-ink mt-2 text-xs font-bold tracking-wide uppercase">
          Lanzo Premium
        </p>
        <h1 className="font-display mt-1 text-[1.7rem] leading-tight font-bold">
          {title}
        </h1>
        {done > 0 && !access.premium && (
          <p className="text-muted-foreground mt-2 text-base">
            So far you&apos;ve finished{" "}
            <strong className="text-foreground">
              {done} {done === 1 ? "lesson" : "lessons"}
            </strong>
            {actions > 0 && (
              <>
                {" "}
                and done{" "}
                <strong className="text-foreground">
                  {actions} real {actions === 1 ? "action" : "actions"}
                </strong>
              </>
            )}
            . Keep that going.
          </p>
        )}
      </div>

      <section
        aria-labelledby="opens"
        className="bg-card mt-5 rounded-3xl border p-5"
      >
        <h2 id="opens" className="text-sm font-semibold">
          {access.premium ? "What you have" : "What opens"}
        </h2>
        <ul className="mt-3 space-y-3">
          {opens.map((o) => (
            <li key={o} className="flex items-start gap-3">
              <span className="bg-success text-success-foreground mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full">
                <Check
                  className="size-3.5"
                  strokeWidth={3}
                  aria-hidden="true"
                />
              </span>
              <span className="text-base leading-snug">{o}</span>
            </li>
          ))}
        </ul>
        {route && route.nextPhases.length > 0 && !access.premium && (
          <>
            <h3 className="text-muted-foreground mt-5 text-xs font-bold tracking-wide uppercase">
              Next in {route.name}
            </h3>
            <ul className="mt-2 space-y-1.5">
              {route.nextPhases.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-2.5 text-base leading-snug font-medium"
                >
                  <Lock
                    className="text-reward-ink size-4 shrink-0"
                    aria-hidden="true"
                  />
                  {p}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {canPay && (data.prices.yearly || data.prices.monthly) && (
        <fieldset className="mt-4 grid grid-cols-2 gap-3">
          <legend className="sr-only">Choose a plan</legend>
          {(
            [
              ["yearly", "Yearly", data.prices.yearly, "a year · best value"],
              ["monthly", "Monthly", data.prices.monthly, "a month"],
            ] as const
          ).map(
            ([id, label, price, per]) =>
              price && (
                <label
                  key={id}
                  className={cn(
                    "bg-card has-focus-visible:ring-ring/50 block cursor-pointer rounded-2xl border-2 p-4 has-focus-visible:ring-[3px]",
                    plan === id ? "border-primary" : "border-border",
                  )}
                >
                  <input
                    type="radio"
                    name="plan"
                    className="sr-only"
                    checked={plan === id}
                    onChange={() => setPlan(id)}
                  />
                  <span className="block text-sm font-semibold">{label}</span>
                  <span className="font-display block text-2xl font-bold">
                    {price}
                  </span>
                  <span className="text-muted-foreground block text-xs">
                    {per}
                  </span>
                </label>
              ),
          )}
        </fieldset>
      )}

      <div className="mt-auto pt-6">
        {error && (
          <p role="alert" className="text-mistake-ink mb-3 text-center text-sm">
            {error}
          </p>
        )}
        {access.premium ? (
          <>
            {access.trial === "active" && (
              <p className="mb-3 text-center text-base font-medium">
                Free trial: {access.trialDaysLeft}{" "}
                {access.trialDaysLeft === 1 ? "day" : "days"} left. Everything
                is open.
              </p>
            )}
            <Link href={nextHref ?? backHref} className={primaryButton}>
              Keep building
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </>
        ) : trialOffer ? (
          <>
            <button
              type="button"
              disabled={busy}
              onClick={startTrial}
              className={primaryButton}
            >
              Start my {TRIAL_DAYS} free days
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
            <p className="text-muted-foreground mt-3 text-center text-sm">
              No card needed. Nothing is charged when it ends.
            </p>
          </>
        ) : canPay ? (
          <button
            type="button"
            disabled={busy}
            onClick={pay}
            className={primaryButton}
          >
            Continue
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        ) : (
          <>
            <p className="bg-reward-soft text-reward-ink rounded-2xl p-4 text-center text-base font-medium">
              Your free trial has ended. Premium opens soon. Everything you
              built stays yours.
            </p>
            <Link href={backHref} className={cn(primaryButton, "mt-3")}>
              Back to my route
            </Link>
          </>
        )}
        <p className="text-muted-foreground mt-3 text-center text-xs">
          Free forever: every route up to its first milestone.
        </p>
      </div>
    </main>
  );
}
