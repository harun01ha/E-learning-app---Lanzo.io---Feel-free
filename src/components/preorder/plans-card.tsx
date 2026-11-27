"use client";

import { ArrowRight, Check, Crown } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { track } from "@/lib/analytics";

import { FOUNDING_PRICE, REGULAR_MONTHLY, REGULAR_YEARLY } from "./offer";

/**
 * The home page's start card: Lanzo is free to start, Premium is one
 * subscription, and the founding price holds for the first members. The
 * spots-left number is the real count, shown only once we know it (and
 * never the total, Harun 2026-11-23).
 */
export function PlansCard() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    let alive = true;
    fetch("/api/preorder")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { spotsLeft: number | null } | null) => {
        if (alive && typeof d?.spotsLeft === "number") setLeft(d.spotsLeft);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="bg-card rounded-[28px] border p-5 shadow-xl shadow-black/5 sm:p-6">
      <p className="text-primary-ink text-xs font-semibold tracking-wide uppercase">
        Free to start
      </p>
      <h2 className="font-display mt-1 text-2xl leading-tight font-bold">
        Start your first route today
      </h2>
      <ul className="mt-4 space-y-2">
        {[
          "The 2-minute business quiz",
          "The first part of every route, free",
          "No card needed",
        ].map((x) => (
          <li key={x} className="flex gap-2 text-[15px]">
            <Check
              className="text-primary-ink mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            {x}
          </li>
        ))}
      </ul>
      <Link
        href="/learn"
        onClick={() => track("start_free_tapped", { from: "plans_card" })}
        className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50 shadow-primary/25 mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-base font-semibold shadow-lg transition-colors outline-none focus-visible:ring-[3px]"
      >
        Start free
        <ArrowRight className="size-5" aria-hidden="true" />
      </Link>

      <div className="bg-reward-soft mt-5 rounded-2xl p-4">
        <p className="text-reward-ink flex items-center justify-between gap-2 text-xs font-bold tracking-wide uppercase">
          <span className="inline-flex items-center gap-1">
            <Crown className="size-3.5" aria-hidden="true" />
            Founding members
          </span>
          <span>
            {left === null
              ? "Limited spots"
              : left > 0
                ? `${left} left`
                : "All taken"}
          </span>
        </p>
        <p className="mt-1.5 text-[15px] leading-snug">
          {left === 0 ? (
            <>
              Premium is {REGULAR_MONTHLY}/month or {REGULAR_YEARLY}/year.
            </>
          ) : (
            <>
              <strong>{FOUNDING_PRICE}/year</strong> instead of {REGULAR_YEARLY}
              , for as long as you stay. Pick it inside the app when you&apos;re
              ready to go further.
            </>
          )}
        </p>
      </div>
      <p className="text-muted-foreground mt-3 text-center text-sm">
        <Link
          href="/pricing"
          className="focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-2 underline-offset-4 outline-none hover:underline focus-visible:ring-[3px]"
        >
          See all plans
        </Link>
      </p>
    </div>
  );
}
