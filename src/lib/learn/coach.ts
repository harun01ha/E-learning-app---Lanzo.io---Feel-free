/**
 * The shark coach: one line on Home that follows what this learner actually
 * does, not a random tip. The first rule that matches wins, so the line is
 * always about the most useful next move. No guilt, no money talk.
 */
import { english, plural, type T } from "@/lib/i18n/translate";
import type { Pose } from "@/lib/mascot/mascot";

import { addDays, type NextReward, type WeekStats } from "./dashboard";
import { CHECK_SCORE } from "./rewards";
import type { RouteOutline } from "./types";

export type CoachInput = {
  today: string;
  /** Lesson slug → day finished. */
  done: Record<string, string>;
  /** Lessons finished whose action is still to do. */
  openActions: number;
  /** Routes the learner follows → the day they last opened one. */
  routes: Record<string, string>;
  /** Quick checks answered right: key → CHECK_SCORE value. */
  checks: Record<string, number>;
  week: WeekStats;
  reward: NextReward | null;
};

export type CoachLine = { id: string; pose: Pose; line: string };

export function coachLine(
  input: CoachInput,
  outlines: RouteOutline[],
  t: T = english,
): CoachLine | null {
  const { today, week } = input;

  // Reading without doing: the app is about building.
  if (input.openActions >= 2)
    return {
      id: "open-actions",
      pose: "go",
      line: plural(
        t,
        input.openActions,
        "You finished {n} lesson with the action still to do. Pick one and do it today.",
        "You finished {n} lessons with the action still to do. Pick one and do it today.",
      ),
    };

  // A followed route that went quiet while another one is active.
  const followed = outlines.filter((r) => input.routes[r.slug]);
  if (followed.length > 1) {
    const byLast = [...followed].sort((a, b) =>
      input.routes[a.slug].localeCompare(input.routes[b.slug]),
    );
    const quiet = byLast[0];
    const days = daysBetween(input.routes[quiet.slug], today);
    const unfinished = quiet.phases
      .flatMap((p) => p.lessons)
      .some((l) => !input.done[l.slug]);
    if (days >= 5 && unfinished)
      return {
        id: "quiet-route",
        pose: "welcome-back",
        line: t(
          "You haven't opened {route} in {n} days. 10 minutes on it today?",
          { route: quiet.name, n: days },
        ),
      };
  }

  // Close to the weekly goal near the end of the week.
  const left = week.goal - week.count;
  if (!week.met && left > 0 && week.daysLeft <= 3)
    return {
      id: "week-goal",
      pose: "encouraging",
      line: t(
        "{lessons} to reach this week's goal, with {days} left. You've got this.",
        {
          lessons: plural(t, left, "{n} lesson", "{n} lessons"),
          days: plural(t, week.daysLeft, "{n} day", "{n} days"),
        },
      ),
    };

  // One lesson from a badge.
  if (input.reward?.kind === "milestone" && input.reward.lessonsLeft === 1)
    return {
      id: "badge-close",
      pose: "win",
      line: t("One lesson to finish “{title}”.", {
        title: input.reward.title,
      }),
    };

  // Quick checks going wrong a lot: slow down on the key ideas.
  const recent = Object.values(input.checks);
  if (recent.length >= 6) {
    const firstTry = recent.filter((s) => s >= CHECK_SCORE.firstTry).length;
    if (firstTry / recent.length < 0.5)
      return {
        id: "checks",
        pose: "thinking",
        line: t(
          "Quick checks are tricky lately. Read the key idea box twice before you answer.",
        ),
      };
  }

  // Goal already done this week.
  if (week.met && week.count > 0)
    return {
      id: "week-done",
      pose: "win",
      line:
        week.count > week.goal
          ? plural(
              t,
              week.count,
              "{n} lesson this week, past your goal. Keep the actions coming.",
              "{n} lessons this week, past your goal. Keep the actions coming.",
            )
          : t("Weekly goal done. Anything more this week is a bonus."),
    };

  return null;
}

function daysBetween(from: string, to: string) {
  let n = 0;
  for (let d = from; d < to && n < 400; d = addDays(d, 1)) n++;
  return n;
}
