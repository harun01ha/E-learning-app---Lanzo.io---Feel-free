"use client";

import {
  ArrowRight,
  Check,
  ChevronDown,
  Lock,
  Play,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";

import { ProgressBar } from "@/components/learn/progress";
import { type Access, canOpen, openAccess } from "@/lib/learn/access";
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
import { Medal } from "./medal";
import { useProgress } from "./progress";
import { useT } from "@/components/app/i18n";
import { plural } from "@/lib/i18n/translate";

type State = "done" | "current" | "upcoming";
type PhaseView = RouteOutline["phases"][number] & {
  modules: { title: string; lessons: string[] }[];
  n: number;
  state: State;
  /** Premium phase and this account is on the free plan. */
  locked: boolean;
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
  access = openAccess,
}: {
  /** Route name and summary: on a laptop they stay in the left column. */
  header: ReactNode;
  route: RouteOutline;
  /** The one-time setup lessons, done before the first route lesson. */
  setup: RouteOutline | null;
  /** Module titles per phase, with the lesson slugs under each. */
  modules: { title: string; lessons: string[] }[][];
  /** What this account can open: premium phases show a lock otherwise. */
  access?: Access;
}) {
  const t = useT();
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
    locked: !canOpen(access, p.free !== false),
    state: p.lessons.every((l) => done[l.slug])
      ? "done"
      : p.lessons.some((l) => l.slug === next)
        ? "current"
        : "upcoming",
  }));
  const currentPhase = phases.find((p) => p.state === "current");

  // Coming back to the map: bring the next lesson into view, like a game
  // map that opens on your level.
  const started = doneCount > 0;
  useEffect(() => {
    if (!started) return;
    document
      .querySelector('[data-phases] [aria-current="step"]')
      ?.scrollIntoView({ block: "center" });
  }, [started]);

  // Setup comes first, once, before any route.
  const setupLessons = setup ? setup.phases.flatMap((p) => p.lessons) : [];
  const setupNext = setupLessons.find((l) => !done[l.slug]);
  const setupDone = setupLessons.filter((l) => done[l.slug]).length;
  const button =
    progress && setup && setupNext
      ? {
          href: lessonHref(setup.slug, setupNext.slug),
          eyebrow: t("First, the setup · {n} of {total}", {
            n: setupDone + 1,
            total: setupLessons.length,
          }),
          title: setupNext.title,
          minutes: setupNext.minutes,
        }
      : nextLesson && currentPhase?.locked
        ? {
            href: `/learn/premium?route=${route.slug}`,
            eyebrow: t("Next phase is Premium"),
            title: t("Unlock the rest of your route"),
            minutes: 0,
          }
        : nextLesson && {
            href: lessonHref(route.slug, nextLesson.slug),
            eyebrow: doneCount ? t("Continue") : t("Start"),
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
            {button.eyebrow}
            {button.minutes > 0 &&
              ` · ${t("about {n} min", { n: button.minutes })}`}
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
      <div
        className={cn(
          "lg:sticky lg:top-8",
          // Once you're on the route, the map comes first: the long summary
          // moves behind "About this route".
          doneCount > 0 &&
            "[&_[data-summary]]:hidden lg:[&_[data-summary]]:block",
        )}
      >
        {header}
        <div className="mt-5 space-y-2">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-semibold">
              {currentPhase
                ? t("Phase {n} of {total}", {
                    n: currentPhase.n,
                    total: phases.length,
                  })
                : t("Route complete")}
            </span>
            <span className="text-muted-foreground tabular-nums">
              {progress
                ? t("{n} of {total} lessons", {
                    n: doneCount,
                    total: slugs.length,
                  })
                : ""}
            </span>
          </div>
          <ProgressBar value={percent} label={t("Route progress")} />
        </div>

        {progress && setup && setupNext && (
          <section className="bg-primary-soft mt-6 flex gap-3 rounded-2xl p-4">
            <ShieldCheck
              className="text-primary-ink mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2 className="font-semibold">{t("Before you begin")}</h2>
              <p className="mt-0.5 text-base leading-snug">
                {setupDone
                  ? t("{n} of {total} setup lessons done.", {
                      n: setupDone,
                      total: setupLessons.length,
                    })
                  : t("{n} short setup lessons first.", {
                      n: setupLessons.length,
                    })}{" "}
                {t(
                  "Your money limit, your weekly time and the rules. You do them once, for every route.",
                )}
              </p>
            </div>
          </section>
        )}

        {startButton("mt-6 hidden lg:flex")}
      </div>

      <ol
        data-phases
        className="mt-6 space-y-3 lg:mt-1"
        aria-label={t("Phases")}
      >
        {phases.map((p) => (
          <Phase
            key={p.n}
            phase={p}
            done={done}
            next={next}
            routeSlug={route.slug}
          />
        ))}
      </ol>

      {button && (
        <div className="bg-background/95 fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-10 border-t px-4 py-2.5 backdrop-blur lg:hidden">
          {startButton("mx-auto max-w-xl")}
        </div>
      )}
    </div>
  );
}

/** How far each lesson dot sits from the left, so the path winds. */
const BEND = [6, 34, 54, 34];
const ROW = 76;
const DOT = 52;

/** A smooth line through the lesson dots (from dot `from` to dot `to`). */
function pathThrough(from: number, to: number) {
  const point = (i: number) => ({
    x: BEND[i % BEND.length] + DOT / 2,
    y: i * ROW + ROW / 2,
  });
  let d = "";
  for (let i = from; i <= to; i++) {
    const p = point(i);
    if (i === from) d += `M${p.x} ${p.y}`;
    else {
      const q = point(i - 1);
      const mid = (q.y + p.y) / 2;
      d += ` C${q.x} ${mid} ${p.x} ${mid} ${p.x} ${p.y}`;
    }
  }
  return d;
}

/**
 * The lessons of one phase as a winding path of dots: green for done, a
 * big pulsing one for the next lesson, hollow for the ones ahead. The
 * phase's milestone waits at the end of the path.
 */
function LessonPath({
  phase,
  done,
  next,
  routeSlug,
  listId,
}: {
  phase: PhaseView;
  done: Record<string, unknown>;
  next: string | null;
  routeSlug: string;
  listId: string;
}) {
  const t = useT();
  const lessons = phase.lessons;
  const doneUpTo = lessons.findLastIndex((l) => done[l.slug]);
  const end = lessons.length;
  return (
    <div id={listId} className="relative mt-2">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0"
        width={120}
        height={(end + 1) * ROW}
        fill="none"
      >
        <path
          d={pathThrough(0, end)}
          stroke="var(--border)"
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray="1 12"
        />
        {doneUpTo >= 0 && (
          <path
            d={pathThrough(0, Math.min(doneUpTo + 1, end))}
            stroke="var(--success)"
            strokeWidth={6}
            strokeLinecap="round"
          />
        )}
      </svg>
      <ol className="relative">
        {lessons.map((l, i) => {
          const isDone = Boolean(done[l.slug]);
          const isNext = l.slug === next;
          return (
            <li key={l.slug}>
              <Link
                href={lessonHref(routeSlug, l.slug)}
                aria-current={isNext ? "step" : undefined}
                className="group focus-visible:ring-ring/50 flex items-center gap-3 rounded-2xl outline-none focus-visible:ring-[3px]"
                style={{
                  height: ROW,
                  paddingLeft: BEND[i % BEND.length],
                }}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "tap-box font-display relative flex shrink-0 items-center justify-center rounded-full text-base font-bold group-active:translate-y-1 group-active:shadow-none",
                    isDone &&
                      "bg-success text-success-foreground [--tap-shade:color-mix(in_oklch,var(--success)_70%,black)]",
                    isNext &&
                      "bg-primary text-primary-foreground animate-pulse-ring [--tap-shade:color-mix(in_oklch,var(--primary)_65%,black)]",
                    !isDone &&
                      !isNext &&
                      "bg-card text-muted-foreground border-2",
                  )}
                  style={{ width: DOT, height: DOT }}
                >
                  {isDone ? (
                    <Check className="size-6" strokeWidth={3} />
                  ) : isNext ? (
                    <Play className="size-5 fill-current" />
                  ) : phase.locked ? (
                    <Lock className="size-5" />
                  ) : (
                    i + 1
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "line-clamp-2 text-base leading-snug",
                      isDone && "text-muted-foreground",
                      isNext && "font-semibold",
                    )}
                  >
                    {l.title}
                    {isDone && <span className="sr-only"> {t("(done)")}</span>}
                  </span>
                  <span
                    className={cn(
                      "block text-xs",
                      isNext
                        ? "text-primary-ink font-bold tracking-wide uppercase"
                        : "text-muted-foreground tabular-nums",
                    )}
                  >
                    {isNext
                      ? t("Next · {n} min", { n: l.minutes })
                      : t("{n} min", { n: l.minutes })}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
        <li
          className="flex items-center gap-3"
          style={{ height: ROW, paddingLeft: BEND[end % BEND.length] - 2 }}
        >
          <Medal
            id={`${routeSlug}:phase-${phase.n}`}
            earned={phase.state === "done"}
            preview
            size={DOT + 4}
          />
          <span className="min-w-0 flex-1">
            <span className="text-reward-ink block text-xs font-bold tracking-wide uppercase">
              {phase.state === "done" ? t("Milestone reached") : t("Milestone")}
            </span>
            <span className="line-clamp-2 text-sm leading-snug font-medium">
              {phase.milestone || phase.outcome || phase.title}
            </span>
          </span>
        </li>
      </ol>
    </div>
  );
}

function Phase({
  phase,
  done,
  next,
  routeSlug,
}: {
  phase: PhaseView;
  done: Record<string, unknown>;
  next: string | null;
  routeSlug: string;
}) {
  const t = useT();
  const [open, setOpen] = useState<boolean | null>(null);
  const isOpen = open ?? phase.state === "current";
  const count = phase.lessons.filter((l) => done[l.slug]).length;
  const listId = `phase-${phase.n}-lessons`;
  const current = phase.state === "current";
  const left = phase.lessons.length - count;

  return (
    <li
      className={cn(
        "bg-card rounded-3xl border",
        current && "border-primary border-2",
      )}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setOpen(!isOpen)}
        className="focus-visible:ring-ring/50 flex w-full items-center gap-3 rounded-3xl p-3.5 text-left outline-none focus-visible:ring-[3px]"
      >
        <Medal
          id={`${routeSlug}:phase-${phase.n}`}
          earned={phase.state === "done"}
          preview
          size={52}
        />
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              "flex flex-wrap items-center gap-x-2 text-xs font-bold tracking-wide uppercase",
              current ? "text-primary-ink" : "text-muted-foreground",
            )}
          >
            {t("Phase {n}", { n: phase.n })}
            {phase.state === "done" && t(" · Done")}
            {current && t(" · You're here")}
            {phase.locked && (
              <span className="bg-reward-soft text-reward-ink inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] tracking-normal normal-case">
                <Lock className="size-3" aria-hidden="true" />
                {t("Premium")}
              </span>
            )}
          </span>
          <span className="font-display block text-lg leading-tight font-bold">
            {phase.title}
          </span>
          <span className="text-muted-foreground mt-0.5 block text-sm">
            {phase.state === "done"
              ? t("{n} lessons done", { n: phase.lessons.length })
              : current
                ? plural(
                    t,
                    left,
                    "{n} lesson to the milestone",
                    "{n} lessons to the milestone",
                  )
                : `${t("{n} lessons", { n: phase.lessons.length })} · ${formatDuration(totalMinutes(phase.lessons), t)}`}
          </span>
          {phase.state !== "upcoming" && (
            <span
              className="bg-muted mt-2 block h-1.5 overflow-hidden rounded-full"
              aria-hidden="true"
            >
              <span
                className="bg-success block h-full rounded-full"
                style={{
                  width: `${(100 * count) / Math.max(1, phase.lessons.length)}%`,
                }}
              />
            </span>
          )}
        </span>
        <ChevronDown
          className={cn(
            "text-muted-foreground size-5 shrink-0 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div className="animate-rise-in px-3.5 pb-3">
          {(phase.outcome || phase.milestone) && (
            <p className="text-muted-foreground text-base leading-snug">
              {phase.outcome || phase.milestone}
            </p>
          )}
          <LessonPath
            phase={phase}
            done={done}
            next={next}
            routeSlug={routeSlug}
            listId={listId}
          />
        </div>
      )}
    </li>
  );
}
