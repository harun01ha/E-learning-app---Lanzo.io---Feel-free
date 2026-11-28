"use client";

import { CalendarCheck, Check, Flag } from "lucide-react";
import { useState } from "react";

import { type WeekStats, weekMessage } from "@/lib/learn/dashboard";
import { GOAL_OPTIONS, type GoalSuggestion } from "@/lib/learn/profile";
import type { Quest } from "@/lib/learn/rewards";
import { cn } from "@/lib/utils";

import { setWeeklyGoal } from "./journey";
import { useT } from "@/components/app/i18n";
import { plural } from "@/lib/i18n/translate";

const GOALS = GOAL_OPTIONS;
const HINT_KEY = "obapp:goal-hint";

/** The goal suggestion shows at most once a week once answered. */
function goalHintDismissed(week: string) {
  try {
    return localStorage.getItem(HINT_KEY) === week;
  } catch {
    return false;
  }
}
function dismissGoalHint(week: string) {
  try {
    localStorage.setItem(HINT_KEY, week);
  } catch {
    // Storage blocked: it may show again, which is fine.
  }
}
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
        {count > goal ? count : `${count}/${goal}`}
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
  streak = 0,
  suggestion = null,
}: {
  week: WeekStats;
  quests?: Quest[];
  /** Weeks in a row on plan. */
  streak?: number;
  /** A goal that fits the learner's real pace, if theirs doesn't. */
  suggestion?: GoalSuggestion | null;
}) {
  const t = useT();
  const [editing, setEditing] = useState(false);
  const weekKey = week.days[0]?.date ?? "";
  const [hidden, setHidden] = useState(false);
  const showHint =
    suggestion !== null && !hidden && !goalHintDismissed(weekKey);
  return (
    <section
      aria-labelledby="week"
      className="bg-card mt-4 rounded-3xl border p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <h2
          id="week"
          className="text-muted-foreground flex items-center gap-2 text-xs font-bold tracking-wide uppercase"
        >
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded-lg bg-sky-500 text-white"
          >
            <CalendarCheck className="size-4" />
          </span>
          {t("This week")}
        </h2>
        <button
          type="button"
          aria-expanded={editing}
          onClick={() => setEditing(!editing)}
          className="text-primary-ink focus-visible:ring-ring/50 -mr-2 inline-flex h-11 items-center rounded-full px-2 text-sm font-semibold outline-none focus-visible:ring-[3px]"
        >
          {editing ? t("Done") : t("Change goal")}
        </button>
      </div>

      <div className="mt-1 flex items-center gap-4">
        <GoalRing count={week.count} goal={week.goal} />
        <div className="min-w-0">
          <p className="font-semibold">
            {week.count > week.goal
              ? t("{n} lessons this week", { n: week.count })
              : t("{n} of {goal} lessons", { n: week.count, goal: week.goal })}
            <span className="sr-only"> {t("done this week")}</span>
          </p>
          <p className="text-muted-foreground text-base leading-snug">
            {weekMessage(week, t)}
          </p>
          {streak > 0 && (
            <p className="text-reward-ink mt-0.5 text-sm font-semibold">
              {plural(
                t,
                streak,
                "{n} week in a row on plan",
                "{n} weeks in a row on plan",
              )}
            </p>
          )}
        </div>
      </div>

      <ol
        className="mt-4 grid grid-cols-7 gap-1"
        aria-label={t("Days this week")}
      >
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
                <span aria-hidden="true">{t("MTWTFSS")[i] ?? d.label}</span>
              )}
              <span className="sr-only">
                {t(fullDay(i))}
                {d.today ? t(" (today)") : ""}:{" "}
                {d.lessons
                  ? plural(t, d.lessons, "{n} lesson", "{n} lessons")
                  : d.future
                    ? t("not yet")
                    : t("no lessons")}
              </span>
            </span>
          </li>
        ))}
      </ol>

      {showHint && suggestion && (
        <div className="bg-primary-soft mt-4 rounded-xl p-3">
          <p className="text-base leading-snug">
            {t("The last 2 weeks you did about {n} lessons a week.", {
              n: suggestion.average,
            })}{" "}
            {suggestion.direction === "up"
              ? t("Raise your goal to {n}?", { n: suggestion.goal })
              : t("A goal of {n} may fit your weeks better.", {
                  n: suggestion.goal,
                })}
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setWeeklyGoal(suggestion.goal);
                dismissGoalHint(weekKey);
                setHidden(true);
              }}
              className="bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]"
            >
              {t("Set {n} a week", { n: suggestion.goal })}
            </button>
            <button
              type="button"
              onClick={() => {
                dismissGoalHint(weekKey);
                setHidden(true);
              }}
              className="text-primary-ink focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-3 text-sm font-semibold outline-none focus-visible:ring-[3px]"
            >
              {t("Keep {n}", { n: week.goal })}
            </button>
          </div>
        </div>
      )}

      {quests && <QuestList quests={quests} className="mt-4 border-t pt-4" />}

      {editing && (
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">
            {t("Lessons per week")}
          </legend>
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
            {t("Pick what fits your week. You can change it any time.")}
          </p>
        </fieldset>
      )}
    </section>
  );
}

/**
 * This week's three quests, each for real work. They reset on Monday.
 */
export function QuestList({
  quests,
  className,
}: {
  quests: Quest[];
  className?: string;
}) {
  const t = useT();
  const done = quests.filter((q) => q.done).length;
  return (
    <div className={className}>
      <p className="text-muted-foreground flex items-center justify-between gap-2 text-xs font-bold tracking-wide uppercase">
        <span className="flex items-center gap-1.5">
          <Flag className="size-4" aria-hidden="true" />
          {t("Weekly quests")}
        </span>
        <span className="tabular-nums">
          {t("{n} of {total} done", { n: done, total: quests.length })}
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
              {t(q.title)}
              <span className="sr-only">
                {q.done
                  ? t(" (done)")
                  : ` (${t("{n} of {total}", { n: q.count, total: q.target })})`}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
