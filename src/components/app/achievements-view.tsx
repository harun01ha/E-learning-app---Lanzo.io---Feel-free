"use client";

import { Award, CalendarCheck, Flag, Hammer, Lock } from "lucide-react";
import Link from "next/link";

import type { PackData, RouteOutline } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

import { QuestList } from "./dashboard-cards";
import { useJourney } from "./journey";
import { Toolkit } from "./toolkit";
import { useRewards } from "./use-rewards";

/**
 * Rewards: the Builder record (a plain count of real work), the toolkit of
 * packs unlocked by real steps, weekly quests and badges. Secondary to
 * learning, so everything locked says exactly what opens it, and the page
 * always points back to the next lesson.
 */
export function AchievementsView({
  routes,
  setup,
  packs,
}: {
  routes: RouteOutline[];
  setup: RouteOutline | null;
  packs: PackData[];
}) {
  const r = useRewards(routes, setup);
  const journey = useJourney();
  if (!r)
    return <div className="bg-muted mt-6 h-48 animate-pulse rounded-3xl" />;
  const earned = r.badges.filter((b) => b.earned).length;

  return (
    <>
      <section aria-labelledby="record" className="mt-6">
        <h2 id="record" className="font-display text-lg font-bold">
          Your builder record
        </h2>
        <p className="text-muted-foreground mt-1 text-base">
          Real work only. Opening the app counts for nothing.
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-3">
          <Stat
            label="Real actions done"
            value={r.record.actions}
            tone="reward"
            Icon={Hammer}
          />
          <Stat
            label="Milestones reached"
            value={r.record.milestones}
            tone="success"
            Icon={Flag}
          />
          <Stat
            label="Lessons finished"
            value={r.record.lessons}
            tone="primary"
            Icon={CalendarCheck}
          />
          <Stat
            label="Badges"
            value={`${earned}/${r.badges.length}`}
            tone="neutral"
            Icon={Award}
          />
        </dl>
        <p className="text-muted-foreground mt-3 text-sm">
          Also: {r.record.checks} quick check{r.record.checks === 1 ? "" : "s"}{" "}
          right and {r.record.quests} weekly quest
          {r.record.quests === 1 ? "" : "s"} done.
        </p>
      </section>

      <Toolkit packs={packs} built={r.built} route={journey?.chosen} />

      <section
        aria-labelledby="streak"
        className="bg-card mt-8 rounded-2xl border p-4"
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
  neutral: "bg-card border",
};

function Stat({
  label,
  value,
  tone,
  Icon,
}: {
  label: string;
  value: string | number;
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
