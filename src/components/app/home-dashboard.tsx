"use client";

import { ArrowRight, CircleCheck, Compass } from "lucide-react";
import Link from "next/link";

import { ProgressBar } from "@/components/learn/progress";
import {
  lessonHref,
  nextLessonSlug,
  outlineSlugs,
  percentDone,
} from "@/lib/learn/route-math";
import type { RouteOutline } from "@/lib/learn/types";

import { type Progress, useProgress } from "./progress";

/** Where the learner is in one route: next lesson, phase, counts. */
function routeState(r: RouteOutline, progress: Progress) {
  const slugs = outlineSlugs(r);
  const next = nextLessonSlug(slugs, progress.done);
  return {
    next: r.phases.flatMap((p) => p.lessons).find((l) => l.slug === next),
    done: slugs.filter((s) => progress.done[s]).length,
    total: slugs.length,
    percent: percentDone(slugs, progress.done),
  };
}

/**
 * Home answers one question: what should I work on next? One big button,
 * then a short "where you are" and the real things you've confirmed.
 */
export function HomeDashboard({ routes }: { routes: RouteOutline[] }) {
  const progress = useProgress();
  if (!progress)
    return <div className="bg-muted mt-6 h-48 animate-pulse rounded-3xl" />;

  const followed = routes
    .filter((r) => progress.routes[r.slug])
    .sort((a, b) =>
      (progress.routes[b.slug] ?? "").localeCompare(
        progress.routes[a.slug] ?? "",
      ),
    );
  const last = progress.last;
  const main =
    followed.find((r) => r.slug === last?.route) ?? followed[0] ?? null;

  if (!main)
    return (
      <section aria-labelledby="start" className="mt-6">
        <div className="bg-primary text-primary-foreground rounded-3xl p-5">
          <h2
            id="start"
            className="text-xs font-bold tracking-wide uppercase opacity-85"
          >
            Start here
          </h2>
          <p className="font-display mt-1 text-2xl leading-tight font-bold">
            Choose the business you want to build
          </p>
          <p className="mt-1 text-base opacity-90">
            {routes.length} routes. Each one is a step-by-step plan from zero to
            your first launch.
          </p>
          <Link
            href="/learn/routes"
            className="bg-card text-foreground focus-visible:ring-ring/50 mt-4 flex h-12 items-center justify-center gap-2 rounded-full text-base font-semibold outline-none focus-visible:ring-[3px]"
          >
            <Compass className="size-5" aria-hidden="true" />
            See the routes
          </Link>
        </div>
      </section>
    );

  const state = routeState(main, progress);
  const resume = last && last.route === main.slug ? last : null;
  const target = resume
    ? { slug: resume.lesson, title: resume.title, minutes: resume.minutesLeft }
    : state.next;
  // The phase of the lesson in the big button, so both always agree.
  const targetPhase = target
    ? main.phases.findIndex((p) =>
        p.lessons.some((l) => l.slug === target.slug),
      )
    : -1;
  const built = Object.values(progress.built)
    .sort((a, b) => b.day.localeCompare(a.day))
    .slice(0, 3);
  const others = followed.filter((r) => r.slug !== main.slug);

  return (
    <>
      <section aria-labelledby="continue" className="mt-6">
        <div className="bg-primary text-primary-foreground rounded-3xl p-5">
          <h2
            id="continue"
            className="text-xs font-bold tracking-wide uppercase opacity-85"
          >
            Continue building
          </h2>
          {target ? (
            <>
              <p className="mt-1 text-sm opacity-90">{main.name}</p>
              <p className="font-display mt-0.5 text-2xl leading-tight font-bold">
                {target.title}
              </p>
              <p className="mt-1 text-sm opacity-90">
                About {target.minutes} min
                {resume && resume.step > 0 && resume.steps
                  ? ` · you stopped at step ${resume.step + 1} of ${resume.steps}`
                  : ""}
              </p>
              <Link
                href={lessonHref(main.slug, target.slug)}
                className="bg-card text-foreground focus-visible:ring-ring/50 mt-4 flex h-12 items-center justify-center gap-2 rounded-full text-base font-semibold outline-none focus-visible:ring-[3px]"
              >
                {resume && resume.step > 0 ? "Continue" : "Start lesson"}
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </>
          ) : (
            <p className="font-display mt-1 text-2xl leading-tight font-bold">
              You finished every lesson in {main.name}
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="where" className="mt-8">
        <h2 id="where" className="font-display text-lg font-bold">
          Your progress
        </h2>
        <Link
          href={`/learn/routes/${main.slug}`}
          className="focus-visible:ring-ring/50 bg-card mt-3 block space-y-2 rounded-2xl border p-4 outline-none focus-visible:ring-[3px]"
        >
          <span className="flex items-baseline justify-between gap-3">
            <span className="font-semibold">{main.name}</span>
            <span className="text-muted-foreground text-sm tabular-nums">
              {state.done} of {state.total} lessons
            </span>
          </span>
          <ProgressBar value={state.percent} label={`${main.name} progress`} />
          {targetPhase >= 0 && (
            <span className="text-muted-foreground flex items-center gap-1 text-sm">
              Phase {targetPhase + 1}: {main.phases[targetPhase].title}
              <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
            </span>
          )}
        </Link>
        {others.length > 0 && (
          <ul className="mt-2 space-y-2">
            {others.map((r) => {
              const o = routeState(r, progress);
              return (
                <li key={r.slug}>
                  <Link
                    href={`/learn/routes/${r.slug}`}
                    className="focus-visible:ring-ring/50 flex min-h-12 items-center justify-between gap-3 rounded-2xl border px-4 py-2 text-sm outline-none focus-visible:ring-[3px]"
                  >
                    <span className="font-medium">{r.name}</span>
                    <span className="text-muted-foreground tabular-nums">
                      {o.done} of {o.total}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {built.length > 0 && (
        <section aria-labelledby="built" className="mt-8">
          <h2 id="built" className="font-display text-lg font-bold">
            What you&apos;ve built
          </h2>
          <ul className="mt-3 space-y-3">
            {built.map((b) => (
              <li key={b.title} className="flex items-start gap-2.5">
                <CircleCheck
                  className="text-success-ink mt-0.5 size-5 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-base leading-snug">{b.outcome}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
