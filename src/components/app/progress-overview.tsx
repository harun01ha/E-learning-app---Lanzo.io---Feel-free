"use client";

import { Check, Compass, Flag } from "lucide-react";
import Link from "next/link";

import { ProgressBar } from "@/components/learn/progress";
import { outlineSlugs, percentDone } from "@/lib/learn/route-math";
import type { RouteOutline } from "@/lib/learn/types";

import { useProgress } from "./progress";
import { SharkPose } from "./shark";

/** What the learner has done so far, route by route. */
export function ProgressOverview({ routes }: { routes: RouteOutline[] }) {
  const progress = useProgress();
  if (!progress)
    return <div className="bg-muted mt-6 h-40 animate-pulse rounded-3xl" />;

  const done = progress.done;
  // Routes the learner is following. Lessons shared between routes count
  // towards each of them, but only followed routes are listed.
  const started = routes.filter((r) => progress.routes[r.slug]);
  const lessonsDone = Object.keys(done).length;
  // A shared phase finished once counts once.
  const milestones = new Set(
    started.flatMap((r) =>
      r.phases
        .filter((p) => p.lessons.every((l) => done[l.slug]))
        .map((p) => p.lessons[0]?.slug),
    ),
  ).size;

  if (!started.length)
    return (
      <div className="mt-6 rounded-3xl border border-dashed p-6 text-center">
        <SharkPose pose="rest" size={120} className="mx-auto mb-2" />
        <p className="font-display text-lg font-bold">Nothing here yet</p>
        <p className="text-muted-foreground mt-1 text-base">
          Finish your first lesson and your progress shows up here.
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
      <dl className="mt-6 grid grid-cols-2 gap-3">
        <div className="bg-primary-soft rounded-3xl p-4">
          <dt className="text-primary-ink text-xs font-semibold">
            Lessons done
          </dt>
          <dd className="font-display text-primary-ink mt-1 text-3xl font-bold">
            {lessonsDone}
          </dd>
        </div>
        <div className="bg-reward-soft rounded-3xl p-4">
          <dt className="text-reward-ink text-xs font-semibold">
            Phases complete
          </dt>
          <dd className="font-display text-reward-ink mt-1 text-3xl font-bold">
            {milestones}
          </dd>
        </div>
      </dl>

      <ul className="mt-6 space-y-4">
        {started.map((r) => {
          const percent = percentDone(outlineSlugs(r), done);
          return (
            <li key={r.slug} className="bg-card rounded-3xl border p-4">
              <div className="flex items-baseline justify-between gap-3">
                <Link
                  href={`/learn/routes/${r.slug}`}
                  className="focus-visible:ring-ring/50 font-display text-lg font-bold underline-offset-4 outline-none hover:underline focus-visible:ring-[3px]"
                >
                  {r.name}
                </Link>
                <span className="text-primary-ink text-sm font-semibold tabular-nums">
                  {percent}%
                </span>
              </div>
              <ProgressBar
                className="mt-2"
                value={percent}
                label={`${r.name} progress`}
              />
              <ol className="mt-3 space-y-2">
                {r.phases.map((p, i) => {
                  const n = p.lessons.filter((l) => done[l.slug]).length;
                  const complete = n === p.lessons.length;
                  if (!n) return null;
                  return (
                    <li key={p.title + i} className="flex items-start gap-2">
                      {complete ? (
                        <Check
                          className="text-success-ink mt-0.5 size-4 shrink-0"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                      ) : (
                        <Flag
                          className="text-muted-foreground mt-0.5 size-4 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span className="text-sm leading-snug">
                        <span className="font-semibold">
                          Phase {i + 1}: {p.title}
                        </span>
                        <span className="text-muted-foreground">
                          {" "}
                          · {n} of {p.lessons.length} lessons
                        </span>
                        {complete && p.milestone && (
                          <span className="text-success-ink block">
                            {p.milestone}
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </li>
          );
        })}
      </ul>
    </>
  );
}
