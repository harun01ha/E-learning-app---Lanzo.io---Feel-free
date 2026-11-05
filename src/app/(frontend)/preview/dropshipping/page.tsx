import { ArrowLeft, ArrowRight, Check, Clock, Flag, Lock } from "lucide-react";
import Link from "next/link";

import { BadgeUnlock } from "@/components/learn/badge-unlock";
import { PhaseBadge } from "@/components/learn/badges";
import { PlanSoFar } from "@/components/learn/plan-so-far";
import {
  currentLesson,
  dropshippingPhases,
  learner,
  routeProgress,
  weeksToTestPhase,
  type PreviewPhase,
} from "@/components/learn/preview-data";
import { ProgressBar } from "@/components/learn/progress";
import { cn } from "@/lib/utils";

export const metadata = { title: "Shopify dropshipping roadmap" };

// Winding path: each node shifts left or right of the centre line.
const OFFSETS = [0, 52, 0, -52];

function hours(minutes: number) {
  return minutes < 60 ? `${minutes} min` : `${Math.round(minutes / 6) / 10} h`;
}

function Node({ phase }: { phase: PreviewPhase }) {
  const base =
    "flex items-center justify-center rounded-full font-display font-bold";
  if (phase.state === "done")
    return (
      <span
        className={cn(
          base,
          "bg-reward text-reward-foreground size-16 shadow-sm",
        )}
      >
        <Check className="size-7" strokeWidth={3} aria-hidden="true" />
      </span>
    );
  if (phase.state === "current")
    return (
      <span
        className={cn(
          base,
          "animate-pulse-ring bg-primary text-primary-foreground size-20 text-2xl shadow-md",
        )}
      >
        {phase.n}
      </span>
    );
  return (
    <span
      className={cn(
        base,
        "bg-muted text-muted-foreground size-16 border-2 border-dashed",
      )}
    >
      <Lock className="size-6" aria-hidden="true" />
    </span>
  );
}

const stateLabel = { done: "Done", current: "You're here", locked: "Locked" };

export default function RoadmapPreview() {
  const progress = routeProgress(dropshippingPhases);
  const current = dropshippingPhases.find((p) => p.state === "current")!;
  const weeks = weeksToTestPhase(dropshippingPhases, learner.lessonsPerWeek);
  const firstLocked = dropshippingPhases.find((p) => p.state === "locked")?.n;

  return (
    <>
      <main className="mx-auto w-full max-w-xl px-4 pt-3 pb-32">
        <Link
          href="/preview"
          className="text-muted-foreground focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm outline-none focus-visible:ring-[3px]"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
          All routes
        </Link>

        <header className="mt-2 space-y-3">
          <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
            Phase {current.n} of {dropshippingPhases.length}
          </p>
          <h1 className="font-display text-3xl leading-tight font-bold">
            From zero to your first test campaign
          </h1>
          <div className="bg-card space-y-2 rounded-3xl border p-4">
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-semibold">Shopify dropshipping</span>
              <span className="text-primary-ink font-semibold tabular-nums">
                {progress.percent}%
              </span>
            </div>
            <ProgressBar value={progress.percent} label="Route progress" />
            <p className="text-muted-foreground text-sm">
              <Flag
                className="text-primary-ink mr-1 inline size-4 align-[-3px]"
                aria-hidden="true"
              />
              Your first test campaign in about{" "}
              <strong className="text-foreground">{weeks} weeks</strong> at{" "}
              {learner.lessonsPerWeek} lessons a week.
            </p>
            <p className="text-muted-foreground text-xs">
              Counts lesson time only. Waiting for samples and your 2-week free
              video test adds time.
            </p>
          </div>
        </header>

        <ol
          className="mt-8 flex flex-col items-stretch"
          aria-label="Roadmap phases"
        >
          {dropshippingPhases.map((p, i) => (
            <li key={p.n} className="flex flex-col items-center">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-8 border-l-[3px] border-dotted",
                    p.state === "locked"
                      ? "border-border"
                      : "border-primary/50",
                  )}
                />
              )}
              <span
                style={{
                  transform: `translateX(${OFFSETS[i % OFFSETS.length]}px)`,
                }}
              >
                <Node phase={p} />
              </span>
              <div
                className={cn(
                  "mt-3 w-full rounded-3xl p-4",
                  p.state === "current"
                    ? "border-primary bg-card border-2 shadow-sm"
                    : p.state === "done"
                      ? "bg-card border"
                      : "border border-dashed",
                )}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span
                    className={cn(
                      p.state === "current"
                        ? "text-primary-ink"
                        : "text-muted-foreground",
                    )}
                  >
                    Phase {p.n} · {stateLabel[p.state]}
                  </span>
                  {p.free ? (
                    <span className="bg-success-soft text-success-ink rounded-full px-2 py-0.5">
                      Free
                    </span>
                  ) : (
                    <span className="text-muted-foreground">Premium</span>
                  )}
                </div>
                <h2
                  className={cn(
                    "font-display mt-1 font-bold",
                    p.state === "current" ? "text-2xl" : "text-lg",
                    p.state === "locked" && "text-muted-foreground",
                  )}
                >
                  {p.title}
                </h2>
                <p className="mt-1 flex items-start gap-1.5 text-[15px] leading-snug">
                  <Flag
                    className="text-primary-ink mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  {p.milestone}
                </p>
                <p className="text-muted-foreground mt-2 flex items-center gap-1.5 text-sm">
                  <Clock className="size-4" aria-hidden="true" />
                  {p.lessons} lessons · {hours(p.minutes)}
                  {p.state === "current" &&
                    ` · ${p.lessonsDone} of ${p.lessons} done`}
                </p>

                {p.state === "current" && (
                  <div className="mt-3 space-y-3">
                    <ProgressBar
                      value={(100 * p.lessonsDone) / p.lessons}
                      label="Phase progress"
                    />
                    <PhaseBadge name={p.badge} earned={false} />
                  </div>
                )}
                {p.state === "done" && (
                  <div className="mt-3">
                    <BadgeUnlock
                      badge={p.badge}
                      phase={p.n}
                      milestone={p.milestone}
                    />
                  </div>
                )}
                {p.state === "locked" && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <PhaseBadge name={p.badge} earned={false} />
                    {p.n === firstLocked && (
                      <a
                        href="#"
                        className="border-primary text-primary-ink focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full border-2 px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]"
                      >
                        Unlock Phase {p.n} · [PRICE]
                      </a>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8">
          <PlanSoFar />
        </div>
      </main>

      <div className="bg-background/95 fixed inset-x-0 bottom-0 z-10 border-t px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur">
        <Link
          href={currentLesson.href}
          className="group bg-primary text-primary-foreground focus-visible:ring-ring/50 mx-auto flex h-14 max-w-xl items-center justify-between gap-3 rounded-full px-5 outline-none focus-visible:ring-[3px]"
        >
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="text-xs opacity-85">
              Next step · {currentLesson.minutesLeft} min left
            </span>
            <span className="truncate font-semibold">
              {currentLesson.title}
            </span>
          </span>
          <ArrowRight
            className="size-5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </>
  );
}
