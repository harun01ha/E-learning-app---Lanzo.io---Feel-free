import { Check } from "lucide-react";
import Link from "next/link";

import { LegalPage } from "@/components/legal/legal-page";
import { FOUNDING, PLANS, perMonth, savePercent } from "@/lib/billing/plans";

export const metadata = {
  title: "Pricing",
  description:
    "Lanzo is free to start. Premium opens every route: $12.99 a month or $79.99 a year.",
};

const plans = [
  {
    name: "Free",
    price: "$0",
    per: "",
    note: "No card, no time limit",
    points: [
      "The business quiz",
      "The first part of every route, up to its first real milestone",
      "Your progress saved to your account",
    ],
  },
  {
    name: "Premium monthly",
    price: PLANS.monthly.price,
    per: "/month",
    note: "Cancel any time",
    points: [
      "Every route, lesson and toolkit",
      "Run and scale: what to do after the first sale",
    ],
  },
  {
    name: "Premium yearly",
    price: PLANS.yearly.price,
    per: "/year",
    note: `${PLANS.yearly.trialDays} days free, then ${perMonth(PLANS.yearly.amount)}/month · save ${savePercent(PLANS.yearly.amount, PLANS.monthly.amount)}%`,
    points: ["Everything in Premium", "Best value"],
  },
  {
    name: "Founding member",
    price: FOUNDING.price,
    per: "/year",
    note: `First ${FOUNDING.seats} members only`,
    points: [
      "Everything in Premium",
      "This price for as long as you stay subscribed",
    ],
  },
];

export default function PricingPage() {
  return (
    <LegalPage
      title="Pricing"
      updated="27 November 2026"
      intro={
        <p>
          Lanzo is free to start. Premium is one subscription that opens every
          route. Prices are in US dollars; tax is added where required and shown
          before you pay.
        </p>
      }
      sections={[
        {
          title: "Good to know",
          points: [
            "Subscriptions renew automatically until you cancel. Cancel any time in Profile.",
            <>
              14-day money-back guarantee on website payments.{" "}
              <Link href="/refunds" className="font-medium underline">
                Refund policy
              </Link>
            </>,
            "Website payments are handled by Paddle, our reseller. In the iPhone app, Apple handles payment and may show a local price.",
          ],
        },
      ]}
    >
      <div className="mt-6 grid gap-3">
        {plans.map((p) => (
          <section key={p.name} className="bg-card rounded-3xl border p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-display text-lg font-bold">{p.name}</h2>
              <p className="shrink-0">
                <span className="font-display text-2xl font-bold tabular-nums">
                  {p.price}
                </span>
                <span className="text-muted-foreground text-sm">{p.per}</span>
              </p>
            </div>
            <p className="text-muted-foreground text-sm">{p.note}</p>
            <ul className="mt-3 space-y-1.5">
              {p.points.map((x) => (
                <li key={x} className="flex gap-2 text-[15px]">
                  <Check
                    className="text-primary-ink mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  {x}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <Link
          href="/learn"
          className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-2 inline-flex h-14 items-center justify-center rounded-full px-6 text-base font-semibold outline-none focus-visible:ring-[3px]"
        >
          Start free
        </Link>
      </div>
    </LegalPage>
  );
}
