"use client";

import { Award, CalendarCheck, Check, Flag } from "lucide-react";
import { useState } from "react";

import {
  LEVELS,
  type RouteLevel,
  type WeekStats,
  weekMessage,
} from "@/lib/learn/dashboard";
import { type Quest, XP } from "@/lib/learn/rewards";
import { cn } from "@/lib/utils";

import { setWeeklyGoal } from "./journey";

const GOALS = [2, 3, 5, 7];
const fullDay = (i: number) =>
  [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ][i];

/** A ring with "2/3" in the middle. */
function GoalRing({ count, goal }: { count: number; goal: number }) {
  const size = 72;
  const stroke = 7;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.min(1, count / goal);
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className="stroke-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.max(v, count ? 0.04 : 0))}
          className={cn(
            "transition-[stroke-dashoffset] duration-500 ease-out",
            v >= 1 ? "stroke-success" : "stroke-primary",
          )}
        />
      </svg>
      <span
        aria-hidden="true"
        className="font-display absolute inset-0 flex items-center justify-center text-lg font-bold tabular-nums"
      >
        {count}/{goal}
      </span>
    </div>
  );
}

/**
 * This week's plan: lessons done against the learner's own goal, which
 * days they worked, and one kind line. No streak to lose.
 */
export function WeekCard({
  week,
  quests,
}: {
  week: WeekStats;
  quests?: Quest[];
}) {
  const [editing, setEditing] = useState(false);
  return (
    <section
      aria-labelledby="week"
      className="bg-card mt-4 rounded-2xl border p-4"
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          id="week"
          className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase"
        >
          <CalendarCheck className="size-4" aria-hidden="true" />
          This week
        </h2>
        <button
          type="button"
          aria-expanded={editing}
          onClick={() => setEditing(!editing)}
          className="text-primary-ink focus-visible:ring-ring/50 -mr-2 inline-flex h-11 items-center rounded-full px-2 text-sm font-semibold outline-none focus-visible:ring-[3px]"
        >
          {editing ? "Done" : "Change goal"}
        </button>
      </div>

      <div className="mt-1 flex items-center gap-4">
        <GoalRing count={week.count} goal={week.goal} />
        <div className="min-w-0">
          <p className="font-semibold">
            {week.count} of {week.goal} lessons
            <span className="sr-only"> done this week</span>
          </p>
          <p className="text-muted-foreground text-base leading-snug">
            {weekMessage(week)}
          </p>
        </div>
      </div>

      <ol className="mt-4 grid grid-cols-7 gap-1" aria-label="Days this week">
        {week.days.map((d, i) => (
          <li key={d.date} className="flex flex-col items-center gap-1">
            <span
              className={cn(
                "flex size-8 items-center justify-center rounded-full text-xs font-semibold",
                d.lessons > 0 && "bg-primary text-primary-foreground",
                d.lessons === 0 &&
                  !d.future &&
                  "bg-muted text-muted-foreground",
                d.future && "text-muted-foreground border border-dashed",
                d.today && "ring-primary ring-offset-card ring-2 ring-offset-2",
              )}
            >
              {d.lessons > 0 ? (
                <Check className="size-4" strokeWidth={3} aria-hidden="true" />
              ) : (
                <span aria-hidden="true">{d.label}</span>
              )}
              <span className="sr-only">
                {fullDay(i)}
                {d.today ? " (today)" : ""}:{" "}
                {d.lessons
                  ? `${d.lessons} lesson${d.lessons === 1 ? "" : "s"}`
                  : d.future
                    ? "not yet"
                    : "no lessons"}
              </span>
            </span>
          </li>
        ))}
      </ol>

      {quests && <QuestList quests={quests} className="mt-4 border-t pt-4" />}

      {editing && (
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">Lessons per week</legend>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {GOALS.map((g) => (
              <label
                key={g}
                className={cn(
                  "has-[:focus-visible]:ring-ring/50 flex h-11 cursor-pointer items-center justify-center rounded-xl border-2 text-base font-semibold has-[:focus-visible]:ring-[3px]",
                  g === week.goal
                    ? "border-primary bg-primary-soft text-primary-ink"
                    : "border-border",
                )}
              >
                <input
                  type="radio"
                  name="weekly-goal"
                  value={g}
                  checked={g === week.goal}
                  onChange={() => setWeeklyGoal(g)}
                  className="sr-only"
                />
                {g}
              </label>
            ))}
          </div>
          <p className="text-muted-foreground mt-2 text-sm">
            Pick what fits your week. You can change it any time.
          </p>
        </fieldset>
      )}
    </section>
  );
}

/**
 * This week's three quests, each for real work. They reset on Monday and
 * each one done is worth a small, fixed amount of XP.
 */
export function QuestList({
  quests,
  className,
}: {
  quests: Quest[];
  className?: string;
}) {
  const done = quests.filter((q) => q.done).length;
  return (
    <div className={className}>
      <p className="text-muted-foreground flex items-center justify-between gap-2 text-xs font-bold tracking-wide uppercase">
        <span className="flex items-center gap-1.5">
          <Flag className="size-4" aria-hidden="true" />
          Weekly quests
        </span>
        <span className="tabular-nums">
          {done} of {quests.length} done
        </span>
      </p>
      <ul className="mt-2 space-y-2">
        {quests.map((q) => (
          <li key={q.id} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full",
                q.done
                  ? "bg-success text-success-foreground"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {q.done ? (
                <Check className="size-4" strokeWidth={3} />
              ) : (
                <span className="text-xs font-semibold tabular-nums">
                  {q.count}/{q.target}
                </span>
              )}
            </span>
            <span
              className={cn(
                "min-w-0 flex-1 text-base leading-snug",
                q.done && "text-muted-foreground line-through",
              )}
            >
              {q.title}
              <span className="sr-only">
                {q.done ? " (done)" : ` (${q.count} of ${q.target})`}
              </span>
            </span>
            <span className="text-reward-ink text-sm font-semibold tabular-nums">
              +{XP.quest}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The learner's level in their main route, and what unlocks the next. */
export function LevelCard({
  level,
  routeName,
}: {
  level: RouteLevel;
  routeName: string;
}) {
  return (
    <section
      aria-labelledby="level"
      className="bg-card mt-4 rounded-2xl border p-4"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="bg-reward-soft text-reward-ink flex size-12 shrink-0 items-center justify-center rounded-full"
        >
          <Award className="size-6" />
        </span>
        <div className="min-w-0">
          <p className="text-muted-foreground text-xs font-bold tracking-wide uppercase">
            Level {level.level + 1} of {LEVELS.length} · {routeName}
          </p>
          <h2
            id="level"
            className="font-display text-xl leading-tight font-bold"
          >
            {level.name}
          </h2>
        </div>
      </div>
      <div
        className="mt-3 grid grid-cols-4 gap-1.5"
        role="img"
        aria-label={`Level ${level.level + 1} of ${LEVELS.length}`}
      >
        {LEVELS.map((l, i) => (
          <span
            key={l.name}
            className={cn(
              "h-2 rounded-full",
              i <= level.level ? "bg-reward" : "bg-muted",
            )}
          />
        ))}
      </div>
      <p className="text-muted-foreground mt-3 text-base leading-snug">
        {level.next ? (
          <>
            {level.phasesDone} of {level.phases} phases done.{" "}
            <span className="text-foreground font-medium">
              Next: {level.next.name}
            </span>{" "}
            after {level.next.phasesNeeded} more phase
            {level.next.phasesNeeded === 1 ? "" : "s"}
            {level.next.phaseTitle &&
              `, starting with "${level.next.phaseTitle}"`}
            .
          </>
        ) : (
          level.about
        )}
      </p>
    </section>
  );
}
