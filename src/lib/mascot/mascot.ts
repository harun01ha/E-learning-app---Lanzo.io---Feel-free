/**
 * Lanzo the shark: the app's mascot (same name as the app, 2026-11-13). It is a guide, not a game character: it shows
 * up at a few real moments (a win, a stuck moment, a welcome back) with one
 * short line, then gets out of the way. No points, no outfits.
 *
 * Voice: a confident coach who has done it before. Short, direct, kind.
 * Never money, income or "get rich" talk, never guilt, never shouting.
 */

export const POSES = [
  "main",
  "hello",
  "go",
  "win",
  "pack",
  "new-order",
  "encouraging",
  "oops",
  "thinking",
  "welcome-back",
  "rest",
] as const;

export type Pose = (typeof POSES)[number];

/** Sounds the app can play. Files live in /public/sounds/<cue>.mp3. */
export const CUES = [
  "select",
  "tick",
  "correct",
  "wrong",
  "complete",
  "unlock",
  "milestone",
  "shark",
] as const;

export type Cue = (typeof CUES)[number];

export type Moment =
  | "welcome"
  | "match"
  | "action"
  | "action-open"
  | "wrong"
  | "lesson-done"
  | "pack"
  | "milestone"
  | "route-done"
  | "welcome-back"
  | "empty"
  | "no-results"
  | "error";

type MomentSpec = { pose: Pose; lines: string[]; cue?: Cue };

/** Where the shark appears, which pose, what it says and which sound plays. */
export const MOMENTS: Record<Moment, MomentSpec> = {
  welcome: {
    pose: "hello",
    lines: [
      "Hey, I'm Lanzo. Take 2 min to find your business, or scroll down and pick a route.",
      "Stop scrolling. Take the 2-minute quiz, or pick a route below.",
      "No courses to binge here. Find your business, or pick a route below.",
    ],
  },
  match: {
    pose: "go",
    cue: "complete",
    lines: [
      "That's your route. Stop thinking, start step one.",
      "Plan's ready. The next move is yours.",
    ],
  },
  action: {
    pose: "go",
    lines: [
      "Do it today. Not tomorrow.",
      "Reading is done. Now we build.",
      "Small and real beats big and someday.",
      "Ten focused minutes. Go.",
      "Done is better than perfect. Ship it.",
    ],
  },
  "action-open": {
    pose: "go",
    lines: [
      "Lesson read. The action is what counts. Go do it, then tick it.",
      "Good. Now the real part: do the action.",
    ],
  },
  wrong: {
    pose: "encouraging",
    cue: "wrong",
    lines: [
      "Not quite. Read why, then go again.",
      "Every builder gets this wrong once. Next try.",
      "Close. Have another go.",
    ],
  },
  "lesson-done": {
    pose: "win",
    cue: "complete",
    lines: [
      "Action done. That's how it's built.",
      "One more real step. Keep moving.",
      "That's a hustler move. Next one?",
      "Done. No overthinking. Love it.",
    ],
  },
  pack: {
    pose: "pack",
    cue: "unlock",
    lines: [
      "You did the work, so here are the tools.",
      "Earned, not given. Your pack is in the toolkit.",
    ],
  },
  milestone: {
    pose: "new-order",
    cue: "milestone",
    lines: [
      "Phase done. Real progress, not just reading.",
      "Milestone hit. This is how businesses get built.",
    ],
  },
  "route-done": {
    pose: "win",
    cue: "milestone",
    lines: ["Whole route done. You built this. Respect."],
  },
  "welcome-back": {
    pose: "welcome-back",
    lines: [
      "Good to see you. Your next step is waiting.",
      "Back in the water. Let's pick up where you stopped.",
      "No guilt, no catching up. Just the next step.",
    ],
  },
  empty: {
    pose: "rest",
    lines: ["Nothing here yet. Finish one lesson and this fills up."],
  },
  "no-results": {
    pose: "thinking",
    lines: ["Hmm, nothing for that. Try a shorter word."],
  },
  error: {
    pose: "oops",
    lines: ["Oops, that one's on us. Let's try again."],
  },
};

/**
 * A line for a moment. The same seed always gives the same line (so a page
 * doesn't change on reload), and `turn` steps through the others when the
 * learner taps the shark.
 */
export function pickLine(moment: Moment, seed = "", turn = 0): string {
  const lines = MOMENTS[moment].lines;
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return lines[(h + turn) % lines.length];
}

/** The image for a pose. */
export function poseSrc(pose: Pose) {
  return `/mascot/shark-${pose}.webp`;
}

/** Days between two YYYY-MM-DD dates. */
function daysBetween(from: string, to: string) {
  return Math.round(
    (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) /
      86_400_000,
  );
}

/** Back after a quiet week or more (and only if they'd started before). */
export function isWelcomeBack(
  lastSeen: string | null,
  today: string,
  quietDays = 7,
) {
  if (!lastSeen) return false;
  return daysBetween(lastSeen, today) >= quietDays;
}

/** Vibration patterns (Android web now; native haptics in the app later). */
export const HAPTICS: Record<Cue, number | number[]> = {
  select: 6,
  tick: 8,
  correct: [10, 40, 10],
  wrong: 20,
  complete: [12, 60, 24],
  unlock: [10, 50, 10, 50, 30],
  milestone: [20, 80, 30, 80, 40],
  shark: 10,
};

/** Which moment the lesson finish screen shows (the biggest one wins). */
export function completionMoment(o: {
  actionOpen: boolean;
  milestone: boolean;
  routeEnd: boolean;
  pack: boolean;
}): Moment {
  if (o.actionOpen) return "action-open";
  if (o.milestone && o.routeEnd) return "route-done";
  if (o.milestone) return "milestone";
  if (o.pack) return "pack";
  return "lesson-done";
}

/** The sound for a lesson finish: a quiet tick while the action is open. */
export function completionCue(moment: Moment): Cue {
  return MOMENTS[moment].cue ?? "tick";
}
