/**
 * The shark coach: one line on Home that follows what this learner actually
 * does, not a random tip. The first rule that matches wins, so the line is
 * always about the most useful next move. No guilt, no money talk.
 */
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

const plural = (n: number, one: string, many = `${one}s`) =>
  `${n} ${n === 1 ? one : many}`;

export function coachLine(
  input: CoachInput,
  outlines: RouteOutline[],
): CoachLine | null {
  const { today, week } = input;

  // Reading without doing: the app is about building.
  if (input.openActions >= 2)
    return {
      id: "open-actions",
      pose: "go",
      line: `You finished ${plural(input.openActions, "lesson")} with the action still to do. Pick one and do it today.`,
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
        line: `You haven't opened ${quiet.name} in ${days} days. 10 minutes on it today?`,
      };
  }

  // Close to the weekly goal near the end of the week.
  const left = week.goal - week.count;
  if (!week.met && left > 0 && week.daysLeft <= 3)
    return {
      id: "week-goal",
      pose: "encouraging",
      line: `${plural(left, "lesson")} to reach this week's goal, with ${plural(week.daysLeft, "day")} left. You've got this.`,
    };

  // One lesson from a badge.
  if (input.reward?.kind === "badge" && input.reward.left.startsWith("1 "))
    return {
      id: "badge-close",
      pose: "win",
      line: `One lesson to your “${input.reward.title}” badge.`,
    };

  // Quick checks going wrong a lot: slow down on the key ideas.
  const recent = Object.values(input.checks);
  if (recent.length >= 6) {
    const firstTry = recent.filter((s) => s >= CHECK_SCORE.firstTry).length;
    if (firstTry / recent.length < 0.5)
      return {
        id: "checks",
        pose: "thinking",
        line: "Quick checks are tricky lately. Read the key idea box twice before you answer.",
      };
  }

  // Goal already done this week.
  if (week.met && week.count > 0)
    return {
      id: "week-done",
      pose: "win",
      line:
        week.count > week.goal
          ? `${plural(week.count, "lesson")} this week, past your goal. Keep the actions coming.`
          : "Weekly goal done. Anything more this week is a bonus.",
    };

  return null;
}

function daysBetween(from: string, to: string) {
  let n = 0;
  for (let d = from; d < to && n < 400; d = addDays(d, 1)) n++;
  return n;
}
