"use client";

import { Award, CalendarCheck, Sparkles } from "lucide-react";
import Link from "next/link";

import type { RouteOutline } from "@/lib/learn/types";

import { useRewards } from "./use-rewards";

/** XP, weekly streak and badges in one small row that opens Achievements. */
export function MomentumRow({
  routes,
  setup,
  className,
}: {
  routes: RouteOutline[];
  setup: RouteOutline | null;
  className?: string;
}) {
  const r = useRewards(routes, setup);
  if (!r) return null;
  const earned = r.badges.filter((b) => b.earned).length;
  const items = [
    {
      Icon: Sparkles,
      value: r.xp.total.toLocaleString("en-US"),
      label: "XP",
      ink: "text-reward-ink",
    },
    {
      Icon: CalendarCheck,
      value: String(r.streak.weeks),
      label: r.streak.weeks === 1 ? "week streak" : "weeks streak",
      ink: "text-primary-ink",
    },
    {
      Icon: Award,
      value: `${earned}/${r.badges.length}`,
      label: "badges",
      ink: "text-success-ink",
    },
  ];
  return (
    <Link
      href="/learn/achievements"
      aria-label={`Achievements: ${items.map((i) => `${i.value} ${i.label}`).join(", ")}`}
      className={`bg-card focus-visible:ring-ring/50 grid grid-cols-3 divide-x rounded-2xl border py-3 transition-shadow duration-200 outline-none hover:shadow-md focus-visible:ring-[3px] ${className ?? ""}`}
    >
      {items.map(({ Icon, value, label, ink }) => (
        <span
          key={label}
          className="flex flex-col items-center gap-0.5 px-2 text-center"
        >
          <span
            className={`font-display flex items-center gap-1 text-lg font-bold tabular-nums ${ink}`}
          >
            <Icon className="size-4" aria-hidden="true" />
            {value}
          </span>
          <span className="text-muted-foreground text-xs">{label}</span>
        </span>
      ))}
    </Link>
  );
}
