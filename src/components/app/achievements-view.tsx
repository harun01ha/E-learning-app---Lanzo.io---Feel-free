"use client";

import { Award, CalendarCheck, Lock, Sparkles } from "lucide-react";
import Link from "next/link";

import { XP } from "@/lib/learn/rewards";
import type { RouteOutline } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

import { QuestList } from "./dashboard-cards";
import { useRewards } from "./use-rewards";

/**
 * Achievements: XP, the weekly streak and badges. Secondary to learning,
 * so every locked badge says exactly what earns it, and the page always
 * points back to the next lesson.
 */
export function AchievementsView({
  routes,
  setup,
}: {
  routes: RouteOutline[];
  setup: RouteOutline | null;
}) {
  const r = useRewards(routes, setup);
  if (!r)
    return <div className="bg-muted mt-6 h-48 animate-pulse rounded-3xl" />;
  const earned = r.badges.filter((b) => b.earned).length;

  return (
    <>
      <dl className="mt-6 grid grid-cols-3 gap-3">
        <Stat
          label="XP"
          value={r.xp.total.toLocaleString("en-US")}
          tone="reward"
          Icon={Sparkles}
        />
        <Stat
          label="Streak"
          value={`${r.streak.weeks} wk`}
          tone="primary"
          Icon={CalendarCheck}
        />
        <Stat
          label="Badges"
          value={`${earned}/${r.badges.length}`}
          tone="success"
          Icon={Award}
        />
      </dl>

      <section
        aria-labelledby="streak"
        className="bg-card mt-4 rounded-2xl border p-4"
      >
        <h2 id="streak" className="font-semibold">
          Your weekly streak
        </h2>
        <p className="text-muted-foreground mt-1 text-base leading-relaxed">
          {r.streak.weeks === 0
            ? `Meet your goal of ${r.goal} lessons this week to start a streak.`
            : r.streak.thisWeekMet
              ? `This week counts. ${r.streak.weeks} week${r.streak.weeks === 1 ? "" : "s"} in a row on plan.`
              : `${r.streak.weeks} week${r.streak.weeks === 1 ? "" : "s"} in a row. Meet this week's goal to add one more.`}{" "}
          {r.streak.restAvailable
            ? "Miss a week and a rest week keeps it going (one every four weeks)."
            : "You used your rest week recently, so this week counts."}
        </p>
      </section>

      <section
        aria-label="Weekly quests"
        className="bg-card mt-4 rounded-2xl border p-4"
      >
        <QuestList quests={r.quests} />
        <p className="text-muted-foreground mt-3 text-sm">
          New quests every Monday.
        </p>
      </section>

      <section aria-labelledby="badges" className="mt-8">
        <h2 id="badges" className="font-display text-lg font-bold">
          Badges
        </h2>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {r.badges.map((b) => (
            <li
              key={b.id}
              className={cn(
                "rounded-2xl border p-4",
                b.earned ? "bg-reward-soft border-transparent" : "bg-card",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-10 items-center justify-center rounded-full",
                  b.earned
                    ? "bg-reward text-reward-foreground"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {b.earned ? (
                  <Award className="size-5" />
                ) : (
                  <Lock className="size-4" />
                )}
              </span>
              <p className="mt-3 font-semibold">
                {b.title}
                <span className="sr-only">
                  {b.earned ? " (earned)" : " (not yet)"}
                </span>
              </p>
              <p className="text-muted-foreground mt-0.5 text-sm leading-snug">
                {b.how}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-xp" className="mt-8">
        <h2 id="how-xp" className="font-display text-lg font-bold">
          How you earn XP
        </h2>
        <p className="text-muted-foreground mt-1 text-base">
          Only for real learning. Opening the app earns nothing.
        </p>
        <ul className="mt-3 divide-y rounded-2xl border">
          {[
            ["Finish a lesson", XP.lesson],
            ["Confirm a lesson's action", XP.action],
            ["Quick check right first try", XP.checkFirstTry],
            ["Quick check right after another go", XP.checkLater],
            ["Finish a whole phase", XP.phase],
            ["Finish a weekly quest", XP.quest],
          ].map(([label, xp]) => (
            <li
              key={label}
              className="flex items-center justify-between gap-3 px-4 py-3 text-base"
            >
              <span>{label}</span>
              <span className="text-reward-ink font-semibold tabular-nums">
                +{xp}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Link
        href="/learn"
        className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-8 flex h-12 items-center justify-center rounded-full px-5 font-semibold outline-none focus-visible:ring-[3px] lg:inline-flex"
      >
        Keep building
      </Link>
    </>
  );
}

const tones = {
  reward: "bg-reward-soft text-reward-ink",
  primary: "bg-primary-soft text-primary-ink",
  success: "bg-success-soft text-success-ink",
};

function Stat({
  label,
  value,
  tone,
  Icon,
}: {
  label: string;
  value: string;
  tone: keyof typeof tones;
  Icon: typeof Award;
}) {
  return (
    <div className={cn("rounded-3xl p-4", tones[tone])}>
      <dt className="flex items-center gap-1 text-xs font-semibold">
        <Icon className="size-3.5" aria-hidden="true" />
        {label}
      </dt>
      <dd className="font-display mt-1 text-2xl font-bold tabular-nums sm:text-3xl">
        {value}
      </dd>
    </div>
  );
}
