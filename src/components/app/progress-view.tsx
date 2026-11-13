"use client";

import { Award, Check, Compass, Flag, Hammer, Lock } from "lucide-react";
import Link from "next/link";

import { ProgressBar } from "@/components/learn/progress";
import { routeLevel } from "@/lib/learn/dashboard";
import { outlineSlugs, percentDone } from "@/lib/learn/route-math";
import { builderProfile, lessonsDoneIn } from "@/lib/learn/profile";
import type { Badge } from "@/lib/learn/rewards";
import type { PackData, RouteOutline } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

import { useJourney } from "./journey";
import { useProgress } from "./progress";
import { Shark } from "./shark";
import { Toolkit } from "./toolkit";
import { useRewards } from "./use-rewards";

/**
 * Progress: everything the learner has done, in one place and in the same
 * words as the rest of the app (lessons, actions, phases, packs, badges).
 * Home only shows the next step and this week.
 */
export function ProgressView({
  routes,
  setup,
  packs,
}: {
  routes: RouteOutline[];
  setup: RouteOutline | null;
  packs: PackData[];
}) {
  const r = useRewards(routes, setup);
  const progress = useProgress();
  const journey = useJourney();
  if (!r || !progress)
    return <div className="bg-muted mt-6 h-48 animate-pulse rounded-3xl" />;

  const done = progress.done;
  // Most active route first.
  const started = routes
    .filter((x) => progress.routes[x.slug])
    .sort((a, b) => lessonsDoneIn(b, done) - lessonsDoneIn(a, done));
  const profile = builderProfile({
    done,
    built: progress.built,
    open: progress.open ?? {},
    checks: progress.checks ?? {},
    routes,
    today: new Date().toISOString().slice(0, 10),
  });
  const allBadges = [...r.badges, ...r.routeBadges.flatMap((g) => g.badges)];
  const earned = allBadges.filter((b) => b.earned).length;
  const built = Object.entries(progress.built)
    .sort((a, b) => b[1].day.localeCompare(a[1].day))
    .slice(0, 5);

  if (!started.length && r.record.lessons === 0)
    return (
      <div className="mt-6 rounded-3xl border border-dashed p-6 text-center">
        <Shark moment="empty" size="md" layout="stack" />
        <p className="font-display mt-4 text-lg font-bold">Nothing here yet</p>
        <p className="text-muted-foreground mt-1 text-base">
          Finish your first lesson and your progress, tools and badges show up
          here.
        </p>
        <Link
          href="/learn/routes"
          className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-5 inline-flex h-12 items-center gap-2 rounded-full px-5 font-semibold outline-none focus-visible:ring-[3px]"
        >
          <Compass className="size-5" aria-hidden="true" />
          Choose a route
        </Link>
      </div>
    );

  return (
    <>
      <section aria-labelledby="built" className="mt-6">
        <h2 id="built" className="font-display text-lg font-bold">
          What you&apos;ve built
        </h2>
        <dl className="mt-3 grid grid-cols-2 gap-3">
          <Stat label="Actions done" value={r.record.actions} Icon={Hammer} />
          <Stat label="Lessons done" value={r.record.lessons} Icon={Check} />
          <Stat label="Phases done" value={r.record.milestones} Icon={Flag} />
          <Stat
            label="Badges"
            value={`${earned} of ${allBadges.length}`}
            Icon={Award}
          />
        </dl>
        {built.length > 0 && (
          <ul className="mt-4 space-y-2">
            {built.map(([slug, b]) => (
              <li key={slug} className="flex items-start gap-2 text-base">
                <Check
                  className="text-success-ink mt-1 size-4 shrink-0"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                <span>{b.outcome}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {profile.length > 0 && (
        <section aria-labelledby="how-you-build" className="mt-8">
          <h2 id="how-you-build" className="font-display text-lg font-bold">
            How you build
          </h2>
          <dl className="bg-card mt-3 divide-y rounded-2xl border">
            {profile.map((f) => (
              <div key={f.id} className="px-4 py-3">
                <dt className="text-muted-foreground text-sm">{f.label}</dt>
                <dd className="mt-0.5 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {started.length > 0 && (
        <section aria-labelledby="routes" className="mt-8">
          <h2 id="routes" className="font-display text-lg font-bold">
            Your route{started.length === 1 ? "" : "s"}
          </h2>
          <ul className="mt-3 space-y-3">
            {started.map((route) => {
              const percent = percentDone(outlineSlugs(route), done);
              const level = routeLevel(route, done);
              const phasesDone = route.phases.filter((p) =>
                p.lessons.every((l) => done[l.slug]),
              ).length;
              return (
                <li key={route.slug}>
                  <Link
                    href={`/learn/routes/${route.slug}`}
                    className="bg-card focus-visible:ring-ring/50 block rounded-2xl border p-4 outline-none focus-visible:ring-[3px]"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold">{route.name}</span>
                      <span className="text-reward-ink text-sm font-semibold">
                        {level.name}
                      </span>
                    </span>
                    <ProgressBar
                      className="mt-2"
                      value={percent}
                      label={`${route.name} progress`}
                    />
                    <span className="text-muted-foreground mt-2 block text-sm">
                      {phasesDone} of {route.phases.length} phases done ·{" "}
                      {percent}%
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <Toolkit
        done={done}
        packs={packs}
        built={r.built}
        route={journey?.chosen}
        routes={routes}
      />

      <section aria-labelledby="badges" className="mt-8">
        <h2 id="badges" className="font-display text-lg font-bold">
          Badges
        </h2>
        <BadgeGrid badges={r.badges} />
        {r.routeBadges.map((g) => (
          <div key={g.route} className="mt-6">
            <h3 className="flex items-baseline justify-between gap-3 font-semibold">
              {g.name}
              <span className="text-muted-foreground text-sm font-normal tabular-nums">
                {g.badges.filter((b) => b.earned).length} of {g.badges.length}
              </span>
            </h3>
            <BadgeGrid badges={g.badges} />
          </div>
        ))}
      </section>
    </>
  );
}

function BadgeGrid({ badges }: { badges: Badge[] }) {
  return (
    <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {badges.map((b) => (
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
  );
}

function Stat({
  label,
  value,
  Icon,
}: {
  label: string;
  value: string | number;
  Icon: typeof Award;
}) {
  return (
    <div className="bg-card rounded-2xl border p-4">
      <dt className="text-muted-foreground flex items-center gap-1.5 text-sm font-medium">
        <Icon className="size-4" aria-hidden="true" />
        {label}
      </dt>
      <dd className="font-display mt-1 text-3xl font-bold tabular-nums">
        {value}
      </dd>
    </div>
  );
}
