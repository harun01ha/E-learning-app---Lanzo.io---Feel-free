"use client";

import { ArrowRight, Compass, PlayCircle } from "lucide-react";
import Link from "next/link";

import { ProgressBar } from "@/components/learn/progress";
import {
  lessonHref,
  nextLessonSlug,
  outlineSlugs,
  percentDone,
} from "@/lib/learn/route-math";
import type { RouteOutline } from "@/lib/learn/types";

import { useProgress } from "./progress";

/**
 * Home: one big "what to do next" button, then the routes the learner has
 * started. Nothing else competes for attention.
 */
export function HomeDashboard({ routes }: { routes: RouteOutline[] }) {
  const progress = useProgress();
  if (!progress)
    return <div className="bg-muted mt-6 h-44 animate-pulse rounded-3xl" />;

  const started = routes
    .map((r) => {
      const slugs = outlineSlugs(r);
      const next = nextLessonSlug(slugs, progress.done);
      const lesson = r.phases
        .flatMap((p) => p.lessons)
        .find((l) => l.slug === next);
      return { r, percent: percentDone(slugs, progress.done), lesson };
    })
    // Only routes the learner is following, even though lessons shared
    // between routes count towards every route that has them.
    .filter((x) => progress.routes[x.r.slug]);

  const last = progress.last;
  const lastRoute = last && routes.find((r) => r.slug === last.route);

  return (
    <>
      {last && lastRoute ? (
        <section aria-labelledby="continue" className="mt-6">
          <Link
            href={lessonHref(last.route, last.lesson)}
            className="group bg-primary text-primary-foreground focus-visible:ring-ring/50 block rounded-3xl p-5 outline-none focus-visible:ring-[3px]"
          >
            <h2
              id="continue"
              className="text-xs font-semibold tracking-wide uppercase opacity-85"
            >
              {last.step > 0
                ? "Continue where you left off"
                : "Your next lesson"}
            </h2>
            <p className="font-display mt-1 text-2xl leading-tight font-bold">
              {last.title}
            </p>
            <p className="mt-1 text-sm opacity-85">
              {last.routeName} · about {last.minutesLeft} min
              {last.step > 0 && last.steps
                ? ` · step ${last.step + 1} of ${last.steps}`
                : ""}
            </p>
            <span className="bg-card text-foreground mt-4 flex h-12 items-center justify-center gap-2 rounded-full text-base font-semibold">
              <PlayCircle className="size-5" aria-hidden="true" />
              {last.step > 0 ? "Resume" : "Start lesson"}
            </span>
          </Link>
        </section>
      ) : (
        <section aria-labelledby="start" className="mt-6">
          <Link
            href="/learn/routes"
            className="group bg-primary text-primary-foreground focus-visible:ring-ring/50 block rounded-3xl p-5 outline-none focus-visible:ring-[3px]"
          >
            <h2
              id="start"
              className="text-xs font-semibold tracking-wide uppercase opacity-85"
            >
              Start here
            </h2>
            <p className="font-display mt-1 text-2xl leading-tight font-bold">
              Choose the business you want to build
            </p>
            <p className="mt-1 text-sm opacity-85">
              {routes.length} routes, each a step-by-step plan from zero to a
              first launch.
            </p>
            <span className="bg-card text-foreground mt-4 flex h-12 items-center justify-center gap-2 rounded-full text-base font-semibold">
              <Compass className="size-5" aria-hidden="true" />
              See the routes
            </span>
          </Link>
        </section>
      )}

      {started.length > 0 && (
        <section aria-labelledby="your-routes" className="mt-8 space-y-3">
          <h2 id="your-routes" className="font-display text-lg font-bold">
            Your routes
          </h2>
          <ul className="space-y-3">
            {started.map(({ r, percent, lesson }) => (
              <li key={r.slug}>
                <Link
                  href={`/learn/routes/${r.slug}`}
                  className="bg-card focus-visible:ring-ring/50 block space-y-2 rounded-3xl border p-4 outline-none focus-visible:ring-[3px]"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold">{r.name}</span>
                    <span className="text-primary-ink text-sm font-semibold tabular-nums">
                      {percent}%
                    </span>
                  </div>
                  <ProgressBar value={percent} label={`${r.name} progress`} />
                  <p className="text-muted-foreground flex items-center gap-1 text-sm">
                    {lesson ? (
                      <>
                        Next: {lesson.title}
                        <ArrowRight
                          className="size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      "All lessons done"
                    )}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
