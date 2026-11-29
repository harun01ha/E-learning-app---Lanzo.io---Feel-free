"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CreditCard,
  Gem,
  Receipt,
  Repeat,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { formatMoney } from "@/lib/billing/plans";
import type { BillingSummary, SwitchOption } from "@/lib/learn/billing-summary";
import { cn } from "@/lib/utils";

const actionRow =
  "focus-visible:ring-ring/50 flex min-h-14 w-full items-center gap-3 px-4 py-2 text-left font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-inset lg:px-6";

function ActionIcon({ Icon }: { Icon: typeof Gem }) {
  return (
    <span
      aria-hidden="true"
      className="bg-muted text-muted-foreground flex size-8 shrink-0 items-center justify-center rounded-lg"
    >
      <Icon className="size-4" />
    </span>
  );
}

function ActionLink({
  href,
  Icon,
  label,
  danger = false,
}: {
  href: string;
  Icon: typeof Gem;
  label: string;
  danger?: boolean;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(actionRow, danger && "text-destructive")}
    >
      <ActionIcon Icon={Icon} />
      <span className="min-w-0 flex-1">{label}</span>
      {external ? (
        <ArrowUpRight
          className="text-muted-foreground size-4 shrink-0"
          aria-hidden="true"
        />
      ) : (
        <ArrowRight
          className="text-muted-foreground size-4 shrink-0"
          aria-hidden="true"
        />
      )}
    </a>
  );
}

type Step =
  | { kind: "closed" }
  | { kind: "choose" }
  | { kind: "loading"; option: SwitchOption }
  | { kind: "review"; option: SwitchOption; dueNow: number; currency: string }
  | { kind: "saving"; option: SwitchOption }
  | { kind: "done"; option: SwitchOption }
  | { kind: "failed"; message: string };

async function askChange(plan: string, confirm: boolean) {
  const r = await fetch("/api/billing/change-plan", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ plan, confirm }),
  }).catch(() => null);
  if (!r?.ok) return null;
  return (await r.json()) as { dueNow: number; currency: string };
}

/** Switch between monthly and yearly, with the amount shown before paying. */
function ChangePlan({ options }: { options: SwitchOption[] }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>({ kind: "closed" });
  const failed =
    "We couldn't change your plan right now. Please try again in a few minutes.";

  if (step.kind === "closed")
    return (
      <button
        type="button"
        onClick={() => setStep({ kind: "choose" })}
        className={actionRow}
      >
        <ActionIcon Icon={Repeat} />
        <span className="min-w-0 flex-1">Change plan</span>
        <ArrowRight
          className="text-muted-foreground size-4 shrink-0"
          aria-hidden="true"
        />
      </button>
    );

  const busy = step.kind === "loading" || step.kind === "saving";
  return (
    <div className="space-y-4 p-4 lg:px-6 lg:py-5" aria-live="polite">
      <p className="font-semibold">Change plan</p>
      {step.kind === "done" ? (
        <p className="text-sm">
          You&apos;re now on the {step.option.label.toLowerCase()} plan. A
          receipt is on its way to your email.
        </p>
      ) : step.kind === "failed" ? (
        <p role="alert" className="text-mistake-ink text-sm">
          {step.message}
        </p>
      ) : step.kind === "review" ? (
        <div className="bg-muted/60 rounded-xl p-4 text-sm leading-relaxed">
          <p className="font-semibold">
            Switch to {step.option.label} · {step.option.price}
          </p>
          <p className="text-muted-foreground mt-1">
            {step.dueNow > 0
              ? `You'll pay ${formatMoney(step.dueNow / 100, step.currency)} today. The unused part of your current plan is already taken off.`
              : "Nothing to pay today. The unused part of your current plan is credited to your next payments."}{" "}
            The new plan starts today and renews automatically.
          </p>
        </div>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {options.map((o) => (
            <li key={o.plan}>
              <button
                type="button"
                disabled={busy}
                onClick={async () => {
                  setStep({ kind: "loading", option: o });
                  const p = await askChange(o.plan, false);
                  setStep(
                    p
                      ? { kind: "review", option: o, ...p }
                      : { kind: "failed", message: failed },
                  );
                }}
                className="focus-visible:ring-ring/50 hover:border-primary bg-card w-full rounded-xl border p-4 text-left outline-none focus-visible:ring-[3px] disabled:opacity-60"
              >
                <span className="block font-semibold">{o.label}</span>
                <span className="block text-sm">{o.price}</span>
                {o.note && (
                  <span className="text-success mt-1 block text-xs font-semibold">
                    {o.note}
                  </span>
                )}
                {step.kind === "loading" && step.option.plan === o.plan && (
                  <span className="text-muted-foreground mt-1 block text-xs">
                    Checking the price…
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-2">
        {step.kind === "review" || step.kind === "saving" ? (
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              const option = step.option;
              setStep({ kind: "saving", option });
              const p = await askChange(option.plan, true);
              if (!p) return setStep({ kind: "failed", message: failed });
              setStep({ kind: "done", option });
              router.refresh();
            }}
            className="focus-visible:ring-ring/50 bg-primary text-primary-foreground h-10 rounded-full px-5 text-sm font-semibold outline-none focus-visible:ring-[3px] disabled:opacity-60"
          >
            {step.kind === "saving" ? "Changing plan…" : "Confirm change"}
          </button>
        ) : null}
        <button
          type="button"
          disabled={step.kind === "saving"}
          onClick={() => setStep({ kind: "closed" })}
          className="focus-visible:ring-ring/50 bg-card h-10 rounded-full border px-5 text-sm font-semibold outline-none focus-visible:ring-[3px] disabled:opacity-60"
        >
          {step.kind === "done" ? "Done" : "Cancel"}
        </button>
      </div>
    </div>
  );
}

/** Plan, status and every billing action, like the billing page of any site. */
export function BillingSection({
  summary,
  unavailable = false,
  supportEmail,
}: {
  summary: BillingSummary;
  supportEmail: string;
  /** The provider's page couldn't be opened just now. */
  unavailable?: boolean;
}) {
  const m = summary.manage;
  return (
    <>
      <div className="flex flex-wrap items-start gap-x-6 gap-y-3 p-4 lg:px-6 lg:py-5">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400 to-indigo-700 text-white"
        >
          <Gem className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
            Current plan
          </p>
          <p className="font-display text-lg leading-tight font-bold">
            {summary.plan}
          </p>
          {summary.price && (
            <p className="text-sm font-semibold sm:hidden">{summary.price}</p>
          )}
          <p
            className={cn(
              "mt-1 text-sm",
              summary.tone === "warn"
                ? "text-mistake-ink font-medium"
                : "text-muted-foreground",
            )}
          >
            {summary.status}
          </p>
          {summary.note && (
            <p className="text-muted-foreground mt-1 text-sm">{summary.note}</p>
          )}
        </div>
        {summary.price && (
          <p className="font-display hidden text-lg font-bold sm:block sm:text-right">
            {summary.price}
          </p>
        )}
        {summary.upgradeHref && (
          <Link
            href={summary.upgradeHref}
            className="focus-visible:ring-ring/50 bg-primary text-primary-foreground inline-flex h-10 items-center rounded-full px-5 text-sm font-semibold outline-none focus-visible:ring-[3px]"
          >
            {summary.plan === "Free" ? "Upgrade to Premium" : "Choose a plan"}
          </Link>
        )}
      </div>
      {unavailable && (
        <p
          role="alert"
          className="bg-mistake-soft text-mistake-ink p-4 text-sm"
        >
          The billing page didn&apos;t open. Please try again in a moment, or
          email {supportEmail}.
        </p>
      )}
      {summary.switchTo.length > 0 && <ChangePlan options={summary.switchTo} />}
      {m?.changePlanHref && (
        <ActionLink href={m.changePlanHref} Icon={Repeat} label="Change plan" />
      )}
      {m?.paymentHref && (
        <ActionLink
          href={m.paymentHref}
          Icon={CreditCard}
          label="Update payment method"
        />
      )}
      {m?.historyHref && (
        <ActionLink
          href={m.historyHref}
          Icon={Receipt}
          label="Billing history and receipts"
        />
      )}
      {m?.cancelHref && (
        <ActionLink
          href={m.cancelHref}
          Icon={XCircle}
          label="Cancel subscription"
          danger
        />
      )}
    </>
  );
}
