"use client";

import { ArrowRight, Check, ChevronDown, Clock, Flag } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ProgressBar } from "@/components/learn/progress";
import {
  formatDuration,
  lessonHref,
  nextLessonSlug,
  outlineSlugs,
  percentDone,
  totalMinutes,
} from "@/lib/learn/route-math";
import type { RouteOutline } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

import { useProgress } from "./progress";

type PhaseView = RouteOutline["phases"][number] & {
  modules: { title: string; lessons: string[] }[];
};

type State = "done" | "current" | "upcoming";

/**
 * The route as a path of phases. The phase you're in is open and shows its
 * lessons; the others stay folded so the screen stays calm. One button at
 * the bottom always takes you to the next lesson.
 */
export function RoadmapView({
  route,
  modules,
}: {
  route: RouteOutline;
  /** Module titles per phase, with the lesson slugs under each. */
  modules: { title: string; lessons: string[] }[][];
}) {
  const progress = useProgress();
  const done = progress?.done ?? {};
  const slugs = outlineSlugs(route);
  const next = nextLessonSlug(slugs, done);
  const percent = percentDone(slugs, done);
  const lessonsLeft = route.phases
    .flatMap((p) => p.lessons)
    .filter((l) => !done[l.slug]);

  const phases: (PhaseView & { state: State; n: number })[] = route.phases.map(
    (p, i) => {
      const all = p.lessons.every((l) => done[l.slug]);
      const hasNext = p.lessons.some((l) => l.slug === next);
      return {
        ...p,
        modules: modules[i] ?? [],
        n: i + 1,
        state: all ? "done" : hasNext ? "current" : "upcoming",
      };
    },
  );
  const nextLesson = route.phases
    .flatMap((p) => p.lessons)
    .find((l) => l.slug === next);

  return (
    <>
      <div className="bg-card mt-4 space-y-2 rounded-3xl border p-4">
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-semibold">Your progress</span>
          <span className="text-primary-ink font-semibold tabular-nums">
            {progress ? `${percent}%` : ""}
          </span>
        </div>
        <ProgressBar value={percent} label="Route progress" />
        <p className="text-muted-foreground text-sm">
          {slugs.length - lessonsLeft.length} of {slugs.length} lessons done ·
          about {formatDuration(totalMinutes(lessonsLeft))} of lessons left
        </p>
      </div>

      <ol className="mt-8 flex flex-col" aria-label="Phases">
        {phases.map((p, i) => (
          <li key={p.title + i} className="flex flex-col items-center">
            {i > 0 && (
              <span
                aria-hidden="true"
                className={cn(
                  "h-6 border-l-[3px] border-dotted",
                  p.state === "upcoming"
                    ? "border-border"
                    : "border-primary/50",
                )}
              />
            )}
            <Phase phase={p} done={done} next={next} routeSlug={route.slug} />
          </li>
        ))}
      </ol>

      {nextLesson && (
        <div className="bg-background/95 fixed inset-x-0 bottom-16 z-10 border-t px-4 pt-3 pb-3 backdrop-blur">
          <Link
            href={lessonHref(route.slug, nextLesson.slug)}
            className="group bg-primary text-primary-foreground focus-visible:ring-ring/50 mx-auto flex h-14 max-w-xl items-center justify-between gap-3 rounded-full px-5 outline-none focus-visible:ring-[3px]"
          >
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="text-xs opacity-85">
                {percent ? "Next lesson" : "Start with"} · about{" "}
                {nextLesson.minutes} min
              </span>
              <span className="truncate font-semibold">{nextLesson.title}</span>
            </span>
            <ArrowRight
              className="size-5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </>
  );
}

function Node({ state, n }: { state: State; n: number }) {
  const base =
    "font-display flex shrink-0 items-center justify-center rounded-full font-bold";
  if (state === "done")
    return (
      <span className={cn(base, "bg-success text-success-foreground size-12")}>
        <Check className="size-6" strokeWidth={3} aria-hidden="true" />
      </span>
    );
  if (state === "current")
    return (
      <span
        className={cn(
          base,
          "bg-primary text-primary-foreground size-14 text-xl shadow-md",
        )}
      >
        {n}
      </span>
    );
  return (
    <span
      className={cn(
        base,
        "bg-muted text-muted-foreground size-12 border-2 border-dashed",
      )}
    >
      {n}
    </span>
  );
}

const stateLabel = { done: "Done", current: "You're here", upcoming: "" };

function Phase({
  phase,
  done,
  next,
  routeSlug,
}: {
  phase: PhaseView & { state: State; n: number };
  done: Record<string, unknown>;
  next: string | null;
  routeSlug: string;
}) {
  const [open, setOpen] = useState<boolean | null>(null);
  const isOpen = open ?? phase.state === "current";
  const count = phase.lessons.filter((l) => done[l.slug]).length;
  const titleOf = new Map(phase.lessons.map((l) => [l.slug, l]));
  const listId = `phase-${phase.n}-lessons`;

  return (
    <div className="flex w-full flex-col items-center">
      <Node state={phase.state} n={phase.n} />
      <div
        className={cn(
          "mt-3 w-full rounded-3xl p-4",
          phase.state === "current"
            ? "border-primary bg-card border-2 shadow-sm"
            : "bg-card border",
        )}
      >
        <p
          className={cn(
            "text-xs font-semibold",
            phase.state === "current"
              ? "text-primary-ink"
              : "text-muted-foreground",
          )}
        >
          Phase {phase.n}
          {stateLabel[phase.state] && ` · ${stateLabel[phase.state]}`}
        </p>
        <h2
          className={cn(
            "font-display mt-1 leading-tight font-bold",
            phase.state === "current" ? "text-2xl" : "text-lg",
          )}
        >
          {phase.title}
        </h2>
        {phase.milestone && (
          <p className="mt-1.5 flex items-start gap-1.5 text-base leading-snug">
            <Flag
              className="text-primary-ink mt-1 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>
              <span className="sr-only">Milestone: </span>
              {phase.milestone}
            </span>
          </p>
        )}
        <p className="text-muted-foreground mt-2 flex items-center gap-1.5 text-sm">
          <Clock className="size-4" aria-hidden="true" />
          {phase.lessons.length} lessons ·{" "}
          {formatDuration(totalMinutes(phase.lessons))}
          {count > 0 && ` · ${count} done`}
        </p>
        {phase.state === "current" && (
          <ProgressBar
            className="mt-3"
            value={(100 * count) / phase.lessons.length}
            label="Phase progress"
          />
        )}

        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={listId}
          onClick={() => setOpen(!isOpen)}
          className="focus-visible:ring-ring/50 text-primary-ink mt-2 -ml-1 inline-flex h-11 items-center gap-1 rounded-full px-1 text-sm font-semibold outline-none focus-visible:ring-[3px]"
        >
          {isOpen ? "Hide lessons" : "Show lessons"}
          <ChevronDown
            className={cn(
              "size-4 transition-transform duration-200",
              isOpen && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <div id={listId} className="mt-1 space-y-4">
            {phase.modules.map((m) => (
              <div key={m.title}>
                {phase.modules.length > 1 && (
                  <h3 className="text-muted-foreground mb-1 text-xs font-semibold tracking-wide uppercase">
                    {m.title}
                  </h3>
                )}
                <ul className="divide-y">
                  {m.lessons.map((slug) => {
                    const l = titleOf.get(slug);
                    if (!l) return null;
                    const isDone = Boolean(done[slug]);
                    const isNext = slug === next;
                    return (
                      <li key={slug}>
                        <Link
                          href={lessonHref(routeSlug, slug)}
                          className={cn(
                            "focus-visible:ring-ring/50 flex min-h-14 items-center gap-3 py-2 outline-none focus-visible:ring-[3px]",
                            isNext && "text-primary-ink font-semibold",
                          )}
                        >
                          <span
                            className={cn(
                              "flex size-7 shrink-0 items-center justify-center rounded-full border-2",
                              isDone
                                ? "border-success bg-success text-success-foreground"
                                : isNext
                                  ? "border-primary"
                                  : "border-border",
                            )}
                          >
                            {isDone && (
                              <Check
                                className="size-4"
                                strokeWidth={3}
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <span className="min-w-0 flex-1 text-base leading-snug">
                            {l.title}
                            {isDone && <span className="sr-only"> (done)</span>}
                            {isNext && (
                              <span className="sr-only"> (next lesson)</span>
                            )}
                          </span>
                          <span className="text-muted-foreground shrink-0 text-xs font-normal tabular-nums">
                            {l.minutes} min
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
