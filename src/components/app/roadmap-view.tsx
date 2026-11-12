"use client";

import { ArrowRight, Check, ChevronDown, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useState } from "react";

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

import { chooseRoute } from "./journey";
import { useProgress } from "./progress";

type State = "done" | "current" | "upcoming";
type PhaseView = RouteOutline["phases"][number] & {
  modules: { title: string; lessons: string[] }[];
  n: number;
  state: State;
};

/**
 * The route as a compact timeline of phases. The phase you're in is open
 * and shows its lessons, with the next one marked; the others stay folded
 * but can be opened. One button at the bottom always goes to the next
 * lesson.
 */
export function RoadmapView({
  header,
  route,
  setup,
  modules,
}: {
  /** Route name and summary: on a laptop they stay in the left column. */
  header: ReactNode;
  route: RouteOutline;
  /** The one-time setup lessons, done before the first route lesson. */
  setup: RouteOutline | null;
  /** Module titles per phase, with the lesson slugs under each. */
  modules: { title: string; lessons: string[] }[][];
}) {
  const progress = useProgress();
  const done = progress?.done ?? {};
  const slugs = outlineSlugs(route);
  const next = nextLessonSlug(slugs, done);
  const percent = percentDone(slugs, done);
  const doneCount = slugs.filter((s) => done[s]).length;
  const lessons = route.phases.flatMap((p) => p.lessons);
  const nextLesson = lessons.find((l) => l.slug === next);

  const phases: PhaseView[] = route.phases.map((p, i) => ({
    ...p,
    modules: modules[i] ?? [],
    n: i + 1,
    state: p.lessons.every((l) => done[l.slug])
      ? "done"
      : p.lessons.some((l) => l.slug === next)
        ? "current"
        : "upcoming",
  }));
  const currentPhase = phases.find((p) => p.state === "current");

  // Setup comes first, once, before any route.
  const setupLessons = setup ? setup.phases.flatMap((p) => p.lessons) : [];
  const setupNext = setupLessons.find((l) => !done[l.slug]);
  const setupDone = setupLessons.filter((l) => done[l.slug]).length;
  const button =
    progress && setup && setupNext
      ? {
          href: lessonHref(setup.slug, setupNext.slug),
          eyebrow: `First, the setup · ${setupDone + 1} of ${setupLessons.length}`,
          title: setupNext.title,
          minutes: setupNext.minutes,
        }
      : nextLesson && {
          href: lessonHref(route.slug, nextLesson.slug),
          eyebrow: doneCount ? "Continue" : "Start",
          title: nextLesson.title,
          minutes: nextLesson.minutes,
        };

  const startButton = (className: string) =>
    button && (
      <Link
        href={button.href}
        onClick={() => {
          if (setup) chooseRoute(route.slug);
        }}
        className={cn(
          "group bg-primary text-primary-foreground focus-visible:ring-ring/50 flex h-14 items-center justify-between gap-3 rounded-full px-5 outline-none focus-visible:ring-[3px]",
          className,
        )}
      >
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="text-xs opacity-85">
            {button.eyebrow} · about {button.minutes} min
          </span>
          <span className="truncate font-semibold">{button.title}</span>
        </span>
        <ArrowRight
          className="size-5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
    );

  return (
    <div className="lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[22rem_minmax(0,1fr)] xl:gap-12">
      {/* Laptop: the route, its progress and the start button stay in view. */}
      <div className="lg:sticky lg:top-8">
        {header}
        <div className="mt-5 space-y-2">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-semibold">
              {currentPhase
                ? `Phase ${currentPhase.n} of ${phases.length}`
                : "Route complete"}
            </span>
            <span className="text-muted-foreground tabular-nums">
              {progress ? `${doneCount} of ${slugs.length} lessons` : ""}
            </span>
          </div>
          <ProgressBar value={percent} label="Route progress" />
        </div>

        {progress && setup && setupNext && (
          <section className="bg-primary-soft mt-6 flex gap-3 rounded-2xl p-4">
            <ShieldCheck
              className="text-primary-ink mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2 className="font-semibold">Before you begin</h2>
              <p className="mt-0.5 text-base leading-snug">
                {setupDone
                  ? `${setupDone} of ${setupLessons.length} setup lessons done.`
                  : `${setupLessons.length} short setup lessons first.`}{" "}
                Your money limit, your weekly time and the rules. You do them
                once, for every route.
              </p>
            </div>
          </section>
        )}

        {startButton("mt-6 hidden lg:flex")}
      </div>

      <ol className="mt-6 lg:mt-1" aria-label="Phases">
        {phases.map((p, i) => (
          <Phase
            key={p.n}
            phase={p}
            last={i === phases.length - 1}
            done={done}
            next={next}
            routeSlug={route.slug}
          />
        ))}
      </ol>

      {button && (
        <div className="bg-background/95 fixed inset-x-0 bottom-16 z-10 border-t px-4 py-2.5 backdrop-blur lg:hidden">
          {startButton("mx-auto max-w-xl")}
        </div>
      )}
    </div>
  );
}

function Marker({ state, n }: { state: State; n: number }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "font-display relative z-[1] flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold",
        state === "done" && "bg-success text-success-foreground",
        state === "current" && "bg-primary text-primary-foreground",
        state === "upcoming" &&
          "bg-background text-muted-foreground border-2 border-dashed",
      )}
    >
      {state === "done" ? <Check className="size-4" strokeWidth={3} /> : n}
    </span>
  );
}

function Phase({
  phase,
  last,
  done,
  next,
  routeSlug,
}: {
  phase: PhaseView;
  last: boolean;
  done: Record<string, unknown>;
  next: string | null;
  routeSlug: string;
}) {
  const [open, setOpen] = useState<boolean | null>(null);
  const isOpen = open ?? phase.state === "current";
  const count = phase.lessons.filter((l) => done[l.slug]).length;
  const bySlug = new Map(phase.lessons.map((l) => [l.slug, l]));
  const listId = `phase-${phase.n}-lessons`;
  const current = phase.state === "current";

  return (
    <li className="relative flex gap-3 pb-6">
      {!last && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-9 bottom-0 left-[17px] border-l-2",
            phase.state === "done" ? "border-success/60" : "border-border",
          )}
        />
      )}
      <Marker state={phase.state} n={phase.n} />
      <div
        className={cn(
          "min-w-0 flex-1",
          current && "border-primary bg-card -mt-1 rounded-2xl border-2 p-4",
        )}
      >
        <p
          className={cn(
            "text-xs font-bold tracking-wide uppercase",
            current ? "text-primary-ink" : "text-muted-foreground",
          )}
        >
          Phase {phase.n}
          {phase.state === "done" && " · Done"}
          {current && " · You're here"}
          {phase.free && phase.state !== "done" && (
            <span className="bg-success-soft text-success-ink ml-2 rounded-full px-2 py-0.5 align-middle text-[0.7rem] tracking-normal normal-case">
              Free
            </span>
          )}
        </p>
        <h2
          className={cn(
            "font-display mt-0.5 leading-tight font-bold",
            current ? "text-xl" : "text-lg",
          )}
        >
          {phase.title}
        </h2>
        {(phase.outcome || phase.milestone) && (
          <p className="text-muted-foreground mt-1 text-base leading-snug">
            {phase.outcome || phase.milestone}
          </p>
        )}
        <p className="text-muted-foreground mt-1.5 text-sm">
          {count} of {phase.lessons.length} lessons done ·{" "}
          {formatDuration(totalMinutes(phase.lessons))}
        </p>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={listId}
          onClick={() => setOpen(!isOpen)}
          className="focus-visible:ring-ring/50 text-primary-ink -ml-1 inline-flex h-11 items-center gap-1 rounded-full px-1 text-sm font-semibold outline-none focus-visible:ring-[3px]"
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
          <div id={listId} className="space-y-3">
            {phase.modules.map((m) => (
              <div key={m.title}>
                {phase.modules.length > 1 && (
                  <h3 className="text-muted-foreground pt-1 text-xs font-semibold">
                    {m.title}
                  </h3>
                )}
                <ul>
                  {m.lessons.map((slug) => {
                    const l = bySlug.get(slug);
                    if (!l) return null;
                    const isDone = Boolean(done[slug]);
                    const isNext = slug === next;
                    return (
                      <li key={slug}>
                        <Link
                          href={lessonHref(routeSlug, slug)}
                          aria-current={isNext ? "step" : undefined}
                          className={cn(
                            "focus-visible:ring-ring/50 -mx-2 flex min-h-12 items-center gap-3 rounded-xl px-2 py-1.5 outline-none focus-visible:ring-[3px]",
                            isNext && "bg-primary-soft",
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "flex size-6 shrink-0 items-center justify-center rounded-full border-2",
                              isDone &&
                                "border-success bg-success text-success-foreground",
                              isNext && "border-primary",
                              !isDone && !isNext && "border-border",
                            )}
                          >
                            {isDone && (
                              <Check className="size-3.5" strokeWidth={3} />
                            )}
                          </span>
                          <span
                            className={cn(
                              "min-w-0 flex-1 text-base leading-snug",
                              isDone && "text-muted-foreground",
                              isNext && "text-primary-ink font-semibold",
                            )}
                          >
                            {l.title}
                            {isDone && <span className="sr-only"> (done)</span>}
                          </span>
                          {isNext ? (
                            <span className="bg-primary text-primary-foreground shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold">
                              Next
                            </span>
                          ) : (
                            <span className="text-muted-foreground shrink-0 text-xs tabular-nums">
                              {l.minutes} min
                            </span>
                          )}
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
    </li>
  );
}
