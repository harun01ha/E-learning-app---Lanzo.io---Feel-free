"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheck,
  Flag,
  Gift,
  ListChecks,
  MousePointerClick,
  BookOpen,
  CircleHelp,
  Hammer,
  Volume2,
  VolumeX,
} from "lucide-react";
import Link from "next/link";
import {
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { Confetti } from "@/components/learn/confetti";
import { NoteBox } from "@/components/learn/note-box";
import { CHECK_SCORE } from "@/lib/learn/rewards";
import { completionCue, completionMoment } from "@/lib/mascot/mascot";
import type { LessonLink } from "@/lib/learn/platform-links";
import { cn } from "@/lib/utils";

import { feedback, preloadSounds, setSoundOn, soundOn } from "./feedback";
import { useJourney } from "./journey";
import { type CheckOption, KnowledgeCheck } from "./knowledge-check";
import { LessonChecklist } from "./lesson-checklist";
import {
  ChecklistPanel,
  LinksPanel,
  NotesPanel,
  SideSheet,
} from "./lesson-side";
import { ShareButton } from "./share-button";
import {
  type LessonWork,
  markDone,
  readProgress,
  readWork,
  saveWork,
  setBuilt,
  setOpenAction,
  setCheckResult,
  setLast,
  SUMMARY_NOTE,
  useProgress,
} from "./progress";
import { Shark, SharkPose } from "./shark";
import { localDay } from "@/lib/learn/local-day";
import { formatDuration } from "@/lib/learn/route-math";
import { track } from "@/lib/analytics";

export type PlayerStep = {
  kind: "intro" | "content" | "checklist" | "task" | "check";
  title: string;
  minutes: number;
  body?: ReactNode;
  /** A click-by-click instruction step (drawn as a "Do this" card). */
  how?: boolean;
  items?: string[];
  proof?: "none" | "note" | "link";
  /** Knowledge checks only. */
  check?: { question: string; hint: string | null; options: CheckOption[] };
};

/** What this finish added to the Builder record (first finish only). */
type Earned = { action: boolean; checks: number; milestone: boolean };

export type NextLesson = {
  slug: string;
  href: string;
  title: string;
  minutes: number;
  summary: string;
};

/** The first lesson of a route, for "what comes after the setup". */
export type RouteStart = NextLesson & { route: string; routeName: string };

export type LessonPlaceInfo = {
  phaseN: number;
  phaseTotal: number;
  phaseTitle: string;
  phaseOutcome: string;
  phaseMinutes: number;
  /** This lesson's number inside its phase, and how many the phase has. */
  lessonN: number;
  lessonTotal: number;
  /** The phase that starts after this lesson, when this one ends its phase. */
  nextPhase: { n: number; title: string; outcome: string } | null;
};

type Props = {
  route: { slug: string; name: string };
  lesson: {
    slug: string;
    title: string;
    n: number;
    total: number;
    /** What the learner has at the end: the "done when" of the action. */
    outcome: string;
  };
  phaseLabel: string;
  /** Where this lesson sits in its route. Null for the setup lessons. */
  place: LessonPlaceInfo | null;
  /** The roadmap the back link opens. Setup lessons switch to the route the learner chose. */
  backHref: string;
  steps: PlayerStep[];
  next: NextLesson | null;
  /**
   * This lesson's phase: its milestone and all its lessons. The milestone
   * is celebrated when finishing this lesson completes the whole phase,
   * whatever order the lessons were done in.
   */
  phase: { milestone: string | null; lessons: string[] };
  /**
   * Only for the setup lessons: the first lesson of every route, so the
   * last setup lesson can lead into the route the learner chose.
   */
  routeStarts?: Record<string, RouteStart>;
  /** The reward pack this lesson's action unlocks, if any. */
  unlocks?: { title: string; files: number } | null;
  /** Official websites of the platforms the lesson names, and its links. */
  links?: LessonLink[];
};

const emptyWork: LessonWork = {
  checked: {},
  notes: {},
  actions: {},
  step: 0,
  maxStep: 0,
};

const primaryButton =
  "bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 font-semibold outline-none focus-visible:ring-[3px]";
const secondaryButton =
  "bg-card focus-visible:ring-ring/50 inline-flex h-12 items-center justify-center gap-2 rounded-full border px-5 font-semibold outline-none focus-visible:ring-[3px]";

/**
 * A lesson in short steps: one step per screen and the same Back / Next
 * buttons in the same place every time. Ticks, notes, confirmed actions and
 * the current step save as the learner goes, so they can stop any time and
 * pick up where they left off.
 */
export function LessonPlayer(p: Props) {
  const [step, setStep] = useState(0);
  const [work, setWork] = useState<LessonWork>(emptyWork);
  const [loaded, setLoaded] = useState(false);
  const [finished, setFinished] = useState(false);
  const [earned, setEarned] = useState<Earned | null>(null);
  // The phase milestone this finish reached, if it completed the phase.
  const [reached, setReached] = useState<string | null>(null);
  // The "new phase" screen, before the first lesson of a phase.
  const [phaseIntro, setPhaseIntro] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const progress = useProgress();
  const journey = useJourney();
  // After the last setup lesson, go on to the route the learner chose.
  const after =
    !p.next && p.routeStarts && journey?.chosen
      ? (p.routeStarts[journey.chosen] ?? null)
      : null;
  const next: NextLesson | null = p.next ?? after;
  // Setup lessons are shared by every route: once a route is chosen, "back"
  // means that route's roadmap.
  const backHref =
    p.routeStarts && journey?.chosen
      ? `/learn/routes/${journey.chosen}`
      : p.backHref;
  const doneBefore = Boolean(progress?.done[p.lesson.slug]);
  const lastTask = p.steps.findLastIndex((s) => s.kind === "task");

  const minutesFrom = (i: number) =>
    p.steps.slice(i).reduce((t, x) => t + x.minutes, 0);

  const remember = (at: number) =>
    setLast({
      route: p.route.slug,
      routeName: p.route.name,
      lesson: p.lesson.slug,
      title: p.lesson.title,
      step: at,
      steps: p.steps.length,
      minutesLeft: minutesFrom(at),
    });

  useEffect(() => {
    const saved = readWork(p.lesson.slug);
    const start = Math.min(saved.step ?? 0, p.steps.length - 1);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser storage once after hydration
    setWork({ ...saved, maxStep: Math.max(saved.maxStep ?? 0, start) });
    setStep(start);
    setPhaseIntro(
      Boolean(p.place) &&
        p.place!.lessonN === 1 &&
        start === 0 &&
        !saved.maxStep &&
        !readProgress().done[p.lesson.slug] &&
        !phaseSeen(p.route.slug, p.place!.phaseN),
    );
    setLoaded(true);
    remember(start);
    preloadSounds(["tick", "correct", "wrong", "complete"]);
    track("lesson_started", {
      lesson: p.lesson.slug,
      route: p.route.slug,
      step: start + 1,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per lesson
  }, [p.lesson.slug]);

  const store = (next: LessonWork) => {
    setWork(next);
    return saveWork(p.lesson.slug, next);
  };

  // The learner's summary saves a moment after typing stops, so it reads
  // the latest saved work instead of the one from when typing started.
  const summary = work.notes[SUMMARY_NOTE] ?? "";
  const saveSummary = (text: string) => {
    const saved = readWork(p.lesson.slug);
    const notes = { ...saved.notes, [SUMMARY_NOTE]: text };
    const ok = saveWork(p.lesson.slug, { ...saved, notes });
    setWork((w) => ({ ...w, notes: { ...w.notes, [SUMMARY_NOTE]: text } }));
    return ok;
  };

  const go = (to: number) => {
    setStep(to);
    store({ ...work, step: to, maxStep: Math.max(work.maxStep, to) });
    remember(to);
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => heading.current?.focus());
  };

  const confirmAction = (at: number, on: boolean) => {
    store({ ...work, actions: { ...work.actions, [at]: on } });
    if (at === lastTask)
      setBuilt(
        p.lesson.slug,
        on
          ? {
              route: p.route.slug,
              title: p.lesson.title,
              outcome: p.lesson.outcome || p.lesson.title,
              day: localDay(),
            }
          : null,
      );
    if (on) {
      feedback("correct");
      track("action_confirmed", { lesson: p.lesson.slug, route: p.route.slug });
    }
  };

  const finish = () => {
    // What this finish adds to the record, worked out before the lesson
    // is marked done.
    const firstTime = !readProgress().done[p.lesson.slug];
    const checks = Object.keys(readProgress().checks ?? {}).filter((k) =>
      k.startsWith(`${p.lesson.slug}#`),
    ).length;
    const action = lastTask >= 0 && Boolean(work.actions[lastTask]);
    const doneBefore = readProgress().done;
    const phaseComplete =
      p.phase.lessons.length > 0 &&
      p.phase.lessons.every((s) => s === p.lesson.slug || doneBefore[s]);
    const milestone =
      firstTime && phaseComplete && p.phase.milestone
        ? p.phase.milestone
        : null;
    setReached(milestone);
    setEarned(
      firstTime ? { action, checks, milestone: Boolean(milestone) } : null,
    );
    markDone(p.lesson.slug);
    track("lesson_finished", {
      lesson: p.lesson.slug,
      route: p.route.slug,
      firstTime,
      actionDone: action,
    });
    if (lastTask >= 0 && !work.actions[lastTask])
      setOpenAction(p.lesson.slug, {
        route: p.route.slug,
        title: p.lesson.title,
        action: p.steps[lastTask].title,
        outcome: p.lesson.outcome || p.lesson.title,
        step: lastTask,
        day: localDay(),
      });
    store({ ...work, step: 0 });
    setLast(
      next
        ? {
            route: after ? after.route : p.route.slug,
            routeName: after ? after.routeName : p.route.name,
            lesson: next.slug,
            title: next.title,
            step: 0,
            steps: 0,
            minutesLeft: next.minutes,
          }
        : null,
    );
    setFinished(true);
    // Played here, inside the tap, so phones allow the sound.
    feedback(
      completionCue(
        completionMoment({
          actionOpen: lastTask >= 0 && !work.actions[lastTask],
          milestone: Boolean(milestone),
          routeEnd: !next && !p.routeStarts,
          pack: Boolean(p.unlocks),
        }),
      ),
    );
    window.scrollTo({ top: 0 });
  };

  // Laptop: the left and right arrow keys move between steps. Never while
  // typing, and never past the last step (finishing stays a click).
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (finished || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const t = e.target as HTMLElement | null;
    if (t?.closest("input, textarea, select, [contenteditable]")) return;
    if (document.querySelector("dialog[open]")) return;
    if (e.key === "ArrowRight" && step < p.steps.length - 1) {
      e.preventDefault();
      go(step + 1);
    } else if (e.key === "ArrowLeft" && step > 0) {
      e.preventDefault();
      go(step - 1);
    }
  });
  useEffect(() => {
    const handler = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  if (finished)
    return (
      <Completion
        {...p}
        milestone={reached}
        backHref={backHref}
        next={next}
        after={after}
        quizDone={Boolean(journey?.quizDone)}
        actionOpen={lastTask >= 0 && !work.actions[lastTask]}
        earned={earned}
        notes={
          loaded ? (
            <NoteBox
              label="Before you go: what did you learn?"
              hint="Optional. Kept on this device in My notes."
              placeholder="In my own words…"
              value={summary}
              onSave={saveSummary}
              max={3000}
              rows={3}
              savedText="Saved to My notes"
            />
          ) : null
        }
      />
    );

  if (phaseIntro && p.place)
    return (
      <PhaseIntro
        route={p.route.name}
        place={p.place}
        milestone={p.phase.milestone}
        backHref={backHref}
        onStart={() => {
          markPhaseSeen(p.route.slug, p.place!.phaseN);
          feedback("select");
          setPhaseIntro(false);
          window.scrollTo({ top: 0 });
        }}
      />
    );

  const s = p.steps[step];
  const last = step === p.steps.length - 1;
  const kind = stepKind(s);

  const links = p.links ?? [];
  const sideSteps = p.steps.map((x) => ({ title: x.title, kind: x.kind }));
  const action =
    lastTask >= 0
      ? {
          title: p.steps[lastTask].title,
          done: Boolean(work.actions[lastTask]),
          onToggle: (on: boolean) => confirmAction(lastTask, on),
        }
      : null;
  const notesPanel = (rows?: number) =>
    loaded ? (
      <NotesPanel value={summary} onSave={saveSummary} rows={rows} />
    ) : (
      <div className="bg-muted h-48 animate-pulse rounded-2xl" />
    );

  return (
    <div className={LAYOUT}>
      <div className="mx-auto flex w-full max-w-xl flex-col lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-2xl xl:col-start-2">
        <header className="bg-background/95 sticky top-[env(safe-area-inset-top)] z-10 -mx-4 px-4 pt-1 pb-3 backdrop-blur lg:pt-4">
          <div className="flex items-center gap-1">
            <Link
              href={backHref}
              aria-label="Back to the roadmap"
              className="focus-visible:ring-ring/50 -ml-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-[3px]"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </Link>
            <Link
              href={backHref}
              className="focus-visible:ring-ring/50 min-w-0 flex-1 rounded-lg py-1 outline-none focus-visible:ring-[3px]"
            >
              <span className="text-muted-foreground block truncate text-xs font-medium">
                {p.place
                  ? `Phase ${p.place.phaseN} of ${p.place.phaseTotal} · ${p.route.name}`
                  : "Setup"}
              </span>
              <span className="block truncate text-sm font-semibold">
                {p.place ? p.place.phaseTitle : "Done once, for every route"}
              </span>
            </Link>
            <span className="bg-primary-soft text-primary-ink shrink-0 rounded-full px-2.5 py-1 text-xs font-bold tabular-nums">
              Lesson {p.place ? p.place.lessonN : p.lesson.n} of{" "}
              {p.place ? p.place.lessonTotal : p.lesson.total}
            </span>
            <SideSheet>
              {notesPanel(6)}
              <ChecklistPanel
                steps={sideSteps}
                current={step}
                reached={work.maxStep}
                onGo={go}
                action={action}
                lesson={p.lesson.slug}
              />
              <LinksPanel links={links} />
            </SideSheet>
          </div>
          <StepBar
            steps={p.steps}
            current={step}
            reached={work.maxStep}
            onGo={go}
          />
        </header>

        <section
          key={step}
          className="animate-rise-in mt-4 space-y-5"
          aria-labelledby="step-title"
        >
          <div className="space-y-1.5">
            {step > 0 && (
              <p className="text-muted-foreground truncate text-sm">
                {p.lesson.title}
              </p>
            )}
            <p
              className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm"
              aria-live="polite"
            >
              {step > 0 && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wide uppercase",
                    kind.tone,
                  )}
                >
                  <kind.icon className="size-3.5" aria-hidden="true" />
                  {kind.label}
                </span>
              )}
              <span className="text-primary-ink font-semibold">
                Step {step + 1} of {p.steps.length}
              </span>
              <span className="text-muted-foreground">
                about {minutesFrom(step)} min left
              </span>
            </p>
            {step === 0 ? (
              <h1
                id="step-title"
                ref={heading}
                tabIndex={-1}
                className="font-display text-3xl leading-tight font-bold outline-none"
              >
                {p.lesson.title}
              </h1>
            ) : (
              <h2
                id="step-title"
                ref={heading}
                tabIndex={-1}
                className="font-display text-2xl leading-tight font-bold outline-none"
              >
                {s.title}
              </h2>
            )}
            {step === 0 && doneBefore && (
              <p className="text-success-ink inline-flex items-center gap-1.5 pt-1 text-sm font-semibold">
                <CircleCheck className="size-4" aria-hidden="true" />
                You finished this lesson before
              </p>
            )}
          </div>

          {s.kind === "task" ? (
            <ActionCard
              shark={<Shark moment="action" seed={p.lesson.slug} size="sm" />}
              doneWhen={step === lastTask ? p.lesson.outcome : ""}
              confirmed={work.actions[step] ?? false}
              onConfirm={(on) => confirmAction(step, on)}
              loaded={loaded}
              proof={
                loaded && s.proof === "note" ? (
                  <NoteBox
                    label="Your note (optional)"
                    hint="A few lines is plenty. Only you can see it."
                    placeholder="Write what you did or found…"
                    value={work.notes[step] ?? ""}
                    onSave={(note) =>
                      store({ ...work, notes: { ...work.notes, [step]: note } })
                    }
                  />
                ) : loaded && s.proof === "link" ? (
                  <LinkBox
                    value={work.notes[step] ?? ""}
                    onSave={(link) =>
                      store({ ...work, notes: { ...work.notes, [step]: link } })
                    }
                  />
                ) : null
              }
            >
              {s.body}
            </ActionCard>
          ) : s.how ? (
            <div className="bg-card rounded-3xl border p-4 shadow-sm">
              {s.body}
            </div>
          ) : (
            s.body
          )}

          {s.kind === "check" && loaded && s.check && (
            <KnowledgeCheck
              key={step}
              {...s.check}
              picks={work.answers?.[step] ?? []}
              onPick={(i) => {
                const before = work.answers?.[step] ?? [];
                track("check_answered", {
                  lesson: p.lesson.slug,
                  right: Boolean(s.check!.options[i]?.correct),
                  firstTry: before.length === 0,
                });
                if (s.check!.options[i]?.correct)
                  setCheckResult(
                    `${p.lesson.slug}#${step}`,
                    before.length === 0
                      ? CHECK_SCORE.firstTry
                      : CHECK_SCORE.later,
                  );
                store({
                  ...work,
                  answers: { ...work.answers, [step]: [...before, i] },
                });
              }}
            />
          )}

          {s.kind === "checklist" && loaded && s.items && (
            <LessonChecklist
              items={s.items}
              checked={s.items.map((_, i) => work.checked[step]?.[i] ?? false)}
              onChange={(checked) =>
                store({
                  ...work,
                  checked: { ...work.checked, [step]: checked },
                })
              }
            />
          )}
        </section>
      </div>

      <aside
        aria-label="Lesson checklist"
        className="hidden lg:col-start-2 lg:row-start-1 lg:block xl:col-start-1 xl:row-span-2"
      >
        <div className="bg-card rounded-3xl border p-4 lg:mt-4 lg:max-h-[38dvh] lg:overflow-y-auto xl:sticky xl:top-4 xl:max-h-[calc(100dvh-8rem)]">
          <ChecklistPanel
            steps={sideSteps}
            current={step}
            reached={work.maxStep}
            onGo={go}
            action={action}
            lesson={p.lesson.slug}
          />
        </div>
      </aside>
      <aside
        aria-label="My notes"
        className="hidden lg:col-start-2 lg:row-start-2 lg:block xl:col-start-3 xl:row-span-2 xl:row-start-1"
      >
        <div className="mt-4 space-y-6 lg:sticky lg:top-4 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
          <div className="bg-card rounded-3xl border p-4">{notesPanel(7)}</div>
          {links.length > 0 && (
            <div className="bg-card rounded-3xl border p-4">
              <LinksPanel links={links} />
            </div>
          )}
        </div>
      </aside>

      <nav
        aria-label="Lesson steps"
        className="bg-background/95 fixed inset-x-0 bottom-0 z-10 border-t pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur"
      >
        <div className={cn(LAYOUT, "pb-0")}>
          <div className="mx-auto flex w-full max-w-xl gap-3 lg:col-start-1 lg:max-w-2xl xl:col-start-2">
            {step > 0 && (
              <button
                type="button"
                onClick={() => go(step - 1)}
                className={cn(secondaryButton, "flex-1")}
              >
                Back
              </button>
            )}
            <button
              type="button"
              onClick={() => (last ? finish() : go(step + 1))}
              className={cn(primaryButton, "flex-[2]")}
            >
              {last ? "Finish lesson" : "Next"}
              {last ? (
                <Check className="size-4" aria-hidden="true" />
              ) : (
                <ArrowRight className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <p className="text-muted-foreground mt-1.5 hidden text-center text-xs lg:block">
          Tip: the ← and → keys move between steps.
        </p>
      </nav>
    </div>
  );
}

/**
 * Phone: one column. Laptop: the step, with the lesson checklist and My
 * notes on the right. Wide screen: checklist on the left, notes on the
 * right. The bottom buttons line up with the step in every case.
 */
const LAYOUT =
  "mx-auto w-full flex-1 px-4 pb-32 lg:grid lg:max-w-6xl lg:grid-cols-[minmax(0,1fr)_19rem] lg:content-start lg:gap-x-10 xl:max-w-[88rem] xl:grid-cols-[17rem_minmax(0,1fr)_20rem]";

const KINDS = {
  how: {
    label: "Do this",
    icon: MousePointerClick,
    tone: "bg-primary-soft text-primary-ink",
  },
  read: {
    label: "Read",
    icon: BookOpen,
    tone: "bg-muted text-muted-foreground",
  },
  checklist: {
    label: "Checklist",
    icon: ListChecks,
    tone: "bg-success-soft text-success-ink",
  },
  task: {
    label: "Your action",
    icon: Hammer,
    tone: "bg-reward-soft text-reward-ink",
  },
  check: {
    label: "Quick check",
    icon: CircleHelp,
    tone: "bg-primary-soft text-primary-ink",
  },
};

/** What kind of step this is, in two words, so the learner knows what's asked. */
function stepKind(s: PlayerStep) {
  if (s.kind === "task") return KINDS.task;
  if (s.kind === "check") return KINDS.check;
  if (s.kind === "checklist") return KINDS.checklist;
  return s.how ? KINDS.how : KINDS.read;
}

const PHASE_SEEN_KEY = "obapp:phase-intro";

function phaseSeen(route: string, n: number) {
  try {
    const seen = JSON.parse(localStorage.getItem(PHASE_SEEN_KEY) ?? "[]");
    return Array.isArray(seen) && seen.includes(`${route}:${n}`);
  } catch {
    return false;
  }
}

function markPhaseSeen(route: string, n: number) {
  try {
    const seen = JSON.parse(localStorage.getItem(PHASE_SEEN_KEY) ?? "[]");
    const list = Array.isArray(seen) ? seen : [];
    localStorage.setItem(
      PHASE_SEEN_KEY,
      JSON.stringify([...new Set([...list, `${route}:${n}`])]),
    );
  } catch {
    // Private mode: the screen shows again next time, which is harmless.
  }
}

/** One dot per phase: done, this one, still to come. */
function PhaseDots({ n, total }: { n: number; total: number }) {
  return (
    <ol
      className="flex flex-wrap justify-center gap-1.5"
      aria-label={`Phase ${n} of ${total}`}
    >
      {Array.from({ length: total }, (_, i) => (
        <li
          key={i}
          aria-hidden="true"
          className={cn(
            "h-2 rounded-full",
            i + 1 < n && "bg-primary/60 w-2",
            i + 1 === n && "bg-primary w-6",
            i + 1 > n && "bg-muted w-2",
          )}
        />
      ))}
    </ol>
  );
}

/**
 * The first lesson of a phase opens on this: which phase starts, what the
 * learner will have at the end of it, and how big it is. Shown once.
 */
function PhaseIntro({
  route,
  place,
  milestone,
  backHref,
  onStart,
}: {
  route: string;
  place: LessonPlaceInfo;
  milestone: string | null;
  backHref: string;
  onStart: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pt-8 pb-8 text-center">
      <div className="animate-rise-in flex flex-1 flex-col items-center">
        <PhaseDots n={place.phaseN} total={place.phaseTotal} />
        <SharkPose pose="go" size={128} className="mt-8" />
        <p className="text-primary-ink mt-6 text-sm font-bold tracking-wide uppercase">
          {place.phaseN === 1 ? "Your first phase" : "New phase"} ·{" "}
          {place.phaseN} of {place.phaseTotal}
        </p>
        <h1
          ref={heading}
          tabIndex={-1}
          className="font-display mt-1 text-3xl leading-tight font-bold outline-none"
        >
          {place.phaseTitle}
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">{route}</p>
        {place.phaseOutcome && (
          <p className="mt-4 text-lg leading-relaxed">{place.phaseOutcome}</p>
        )}
        <dl className="mt-6 grid w-full grid-cols-2 gap-3 text-left">
          <div className="bg-card rounded-2xl border p-4">
            <dt className="text-muted-foreground text-xs font-bold tracking-wide uppercase">
              Lessons
            </dt>
            <dd className="font-display mt-1 text-2xl font-bold tabular-nums">
              {place.lessonTotal}
            </dd>
          </div>
          <div className="bg-card rounded-2xl border p-4">
            <dt className="text-muted-foreground text-xs font-bold tracking-wide uppercase">
              Time
            </dt>
            <dd className="font-display mt-1 text-2xl font-bold">
              {formatDuration(place.phaseMinutes)}
            </dd>
          </div>
        </dl>
        {milestone && (
          <div className="bg-reward-soft mt-3 w-full rounded-2xl p-4 text-left">
            <p className="text-reward-ink flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase">
              <Flag className="size-4" aria-hidden="true" />
              At the end of this phase
            </p>
            <p className="mt-1 text-lg font-semibold">{milestone}</p>
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={onStart}
        className={cn(primaryButton, "mt-8 h-14 text-base")}
      >
        Start phase {place.phaseN}
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
      <Link href={backHref} className={cn(secondaryButton, "mt-3")}>
        Back to the roadmap
      </Link>
    </div>
  );
}

/**
 * Segmented progress: done steps filled, the current one filled and taller,
 * upcoming ones empty. Steps already reached can be tapped to go back.
 */
function StepBar({
  steps,
  current,
  reached,
  onGo,
}: {
  steps: PlayerStep[];
  current: number;
  reached: number;
  onGo: (i: number) => void;
}) {
  return (
    <ol className="mt-1 flex items-center gap-1" aria-label="Lesson steps">
      {steps.map((x, i) => {
        const state = i < current ? "done" : i === current ? "current" : "next";
        const canGo = i !== current && i <= reached;
        const bar = (
          <span
            aria-hidden="true"
            className={cn(
              "block w-full rounded-full transition-colors duration-200",
              state === "current" ? "bg-primary h-2" : "h-1.5",
              state === "done" && "bg-primary/60",
              state === "next" && "bg-muted",
            )}
          />
        );
        const label = `Step ${i + 1}: ${i === 0 ? "What you'll do" : x.title}${
          state === "done" ? " (done)" : state === "current" ? " (current)" : ""
        }`;
        return (
          <li key={i} className="flex-1">
            {canGo ? (
              <button
                type="button"
                onClick={() => onGo(i)}
                aria-label={`Go to ${label}`}
                className="focus-visible:ring-ring/50 flex h-6 w-full items-center rounded-full outline-none focus-visible:ring-[3px]"
              >
                {bar}
              </button>
            ) : (
              <span
                className="flex h-6 items-center"
                aria-current={state === "current" ? "step" : undefined}
              >
                {bar}
                <span className="sr-only">{label}</span>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/**
 * The practical part of a lesson: what to do, when it counts as done, and
 * an explicit "I've done this" box. Reading the lesson never ticks it.
 */
function ActionCard({
  shark,
  doneWhen,
  confirmed,
  onConfirm,
  loaded,
  proof,
  children,
}: {
  shark: ReactNode;
  doneWhen: string;
  confirmed: boolean;
  onConfirm: (on: boolean) => void;
  loaded: boolean;
  proof: ReactNode;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div className="space-y-4">
      {shark}
      <div className="border-primary/50 bg-card space-y-4 rounded-2xl border-2 p-4">
        <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
          Your action
        </p>
        <div className="-mt-2">{children}</div>
        {doneWhen && (
          <div className="border-t pt-3">
            <p className="text-muted-foreground text-xs font-bold tracking-wide uppercase">
              Done when
            </p>
            <p className="mt-1 text-base leading-relaxed">{doneWhen}</p>
          </div>
        )}
      </div>
      {proof}
      {loaded && (
        <label
          htmlFor={id}
          className={cn(
            "tap-box flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3",
            confirmed
              ? "border-success bg-success-soft [--tap-shade:var(--success)]"
              : "bg-card",
          )}
        >
          <input
            id={id}
            type="checkbox"
            checked={confirmed}
            onChange={() => onConfirm(!confirmed)}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className={cn(
              "peer-focus-visible:ring-ring/50 flex size-7 shrink-0 items-center justify-center rounded-lg border-2 peer-focus-visible:ring-[3px]",
              confirmed
                ? "border-success bg-success text-success-foreground"
                : "border-muted-foreground/50 bg-background",
            )}
          >
            {confirmed && <Check className="size-4" strokeWidth={3} />}
          </span>
          <span className="font-semibold">
            {confirmed ? "Done. Nice work." : "I've completed this action"}
          </span>
        </label>
      )}
      {loaded && !confirmed && (
        <p className="text-muted-foreground text-sm">
          Not ready yet? That&apos;s fine. You can finish the lesson now and
          tick this later.
        </p>
      )}
    </div>
  );
}

function LinkBox({
  value,
  onSave,
}: {
  value: string;
  onSave: (link: string) => boolean;
}) {
  const id = useId();
  const [text, setText] = useState(value);
  const [saved, setSaved] = useState(Boolean(value));
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-semibold">
        Paste your link (optional)
      </label>
      <input
        id={id}
        type="url"
        inputMode="url"
        value={text}
        placeholder="https://"
        onChange={(e) => {
          setText(e.target.value);
          setSaved(false);
        }}
        onBlur={() => setSaved(onSave(text.trim()))}
        className="bg-background placeholder:text-muted-foreground focus-visible:ring-ring/50 h-12 w-full rounded-xl border px-3 text-base outline-none focus-visible:ring-[3px]"
      />
      <p className="text-muted-foreground text-xs" aria-live="polite">
        {saved && text
          ? "Saved. Only you can see it."
          : "Saved when you leave the box."}
      </p>
    </div>
  );
}

function Completion({
  lesson,
  route,
  backHref,
  next,
  milestone,
  actionOpen,
  routeStarts,
  after,
  quizDone,
  earned,
  unlocks,
  place,
  notes,
}: Props & {
  milestone: string | null;
  actionOpen: boolean;
  after: RouteStart | null;
  quizDone: boolean;
  earned: Earned | null;
  notes: ReactNode;
}) {
  const isSetup = Boolean(routeStarts);
  const moment = completionMoment({
    actionOpen,
    milestone: Boolean(milestone),
    routeEnd: !next && !isSetup,
    pack: Boolean(unlocks),
  });
  const backText = "Back to the roadmap";
  const [sound, setSound] = useState(false);
  // A quick double tap on "Finish lesson" must not also press the button
  // that appears under the finger: buttons wake up after a short moment.
  const [armed, setArmed] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const t = window.setTimeout(() => setArmed(true), 700);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the saved sound choice after hydration
    setSound(soundOn());
    heading.current?.focus();
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pt-10 pb-10 lg:pt-16">
      {/* A small burst only when a whole phase is done; never with reduced motion. */}
      {milestone && <Confetti fire />}
      <div className="animate-rise-in">
        <Shark
          moment={moment}
          seed={lesson.slug}
          size="lg"
          fallback={
            <span className="bg-success-soft text-success-ink flex size-14 items-center justify-center rounded-full">
              <Check className="size-7" strokeWidth={3} aria-hidden="true" />
            </span>
          }
        />
        <p className="text-success-ink mt-5 text-sm font-semibold">
          {place
            ? `${route.name} · Phase ${place.phaseN} · Lesson ${place.lessonN} of ${place.lessonTotal}`
            : `Lesson ${lesson.n} of ${lesson.total} · ${route.name}`}
        </p>
        <h1
          ref={heading}
          tabIndex={-1}
          className="font-display mt-1 text-3xl leading-tight font-bold outline-none"
        >
          {actionOpen || !lesson.outcome ? lesson.title : lesson.outcome}
        </h1>
        {actionOpen ? (
          <p className="text-muted-foreground mt-2 text-base leading-relaxed">
            Lesson read. Your action is now on your To-do list: split it into
            small steps there, and tick it when it&apos;s done.
          </p>
        ) : (
          lesson.outcome && (
            <p className="text-muted-foreground mt-2 text-base">
              {lesson.title}
            </p>
          )
        )}
      </div>

      {unlocks && !actionOpen ? (
        <section
          aria-label="Pack unlocked"
          className="bg-reward-soft animate-rise-in mt-6 flex items-center gap-4 rounded-2xl p-4"
        >
          <span
            aria-hidden="true"
            className="bg-reward text-reward-foreground flex size-12 shrink-0 items-center justify-center rounded-xl"
          >
            <Gift className="size-6" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-reward-ink text-xs font-bold tracking-wide uppercase">
              Pack unlocked
            </p>
            <p className="leading-snug font-semibold">{unlocks.title}</p>
            <p className="text-muted-foreground text-sm">
              {unlocks.files} file{unlocks.files === 1 ? "" : "s"} in your
              toolkit
            </p>
          </div>
          <Link
            href="/learn/progress#toolkit"
            className="text-reward-ink focus-visible:ring-ring/50 inline-flex h-11 shrink-0 items-center rounded-full px-2 text-sm font-semibold outline-none focus-visible:ring-[3px]"
          >
            Open
          </Link>
        </section>
      ) : unlocks ? (
        <p className="bg-reward-soft mt-6 flex items-start gap-2 rounded-2xl p-4 text-base leading-snug">
          <Gift
            className="text-reward-ink mt-0.5 size-5 shrink-0"
            aria-hidden="true"
          />
          <span>
            Tick the action as done to unlock{" "}
            <span className="font-semibold">{unlocks.title}</span> (
            {unlocks.files} file{unlocks.files === 1 ? "" : "s"}).
          </span>
        </p>
      ) : (
        earned && (
          <section
            aria-labelledby="record-added"
            className="animate-rise-in mt-6 rounded-2xl border p-4"
          >
            <h2
              id="record-added"
              className="text-muted-foreground text-xs font-bold tracking-wide uppercase"
            >
              Added to your progress
            </h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {[
                "Lesson finished",
                earned.action && "Action done",
                earned.checks > 0 &&
                  `${earned.checks} quick check${earned.checks === 1 ? "" : "s"} right`,
                earned.milestone && "Phase done",
              ]
                .filter(Boolean)
                .map((x) => (
                  <li
                    key={String(x)}
                    className="bg-success-soft text-success-ink flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold"
                  >
                    <Check
                      className="size-3.5"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    {x}
                  </li>
                ))}
            </ul>
          </section>
        )
      )}

      {milestone && (
        <section className="bg-reward-soft mt-6 rounded-2xl p-4">
          <p className="text-reward-ink flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase">
            <Flag className="size-4" aria-hidden="true" />
            Phase done
          </p>
          <p className="mt-1 text-lg font-semibold">{milestone}</p>
        </section>
      )}

      {notes && <div className="mt-6">{notes}</div>}

      {isSetup && !next && (
        <section className="bg-success-soft mt-6 rounded-2xl p-4">
          <h2 className="font-display text-lg font-bold">Setup done</h2>
          <p className="mt-1 text-base">
            You did this once, and it counts for every route. Now choose the
            business you&apos;ll build.
          </p>
        </section>
      )}
      {next ? (
        <section className="mt-6 rounded-2xl border p-4">
          {place?.nextPhase && (
            <p className="text-primary-ink mb-2 text-sm font-bold">
              Next: Phase {place.nextPhase.n} of {place.phaseTotal} ·{" "}
              {place.nextPhase.title}
            </p>
          )}
          <p className="text-muted-foreground text-xs font-bold tracking-wide uppercase">
            {after
              ? `Setup done · now ${after.routeName}`
              : place?.nextPhase
                ? "First lesson"
                : "Up next"}{" "}
            · about {next.minutes} min
          </p>
          <h2 className="font-display mt-1 text-lg font-bold">{next.title}</h2>
          {next.summary && (
            <p className="text-muted-foreground mt-1 text-base leading-relaxed">
              {next.summary}
            </p>
          )}
        </section>
      ) : isSetup ? null : (
        <section className="bg-success-soft mt-6 rounded-2xl p-4">
          <h2 className="font-display text-lg font-bold">
            You reached the end of this route
          </h2>
          <p className="mt-1 text-base">
            Every lesson is done. Your roadmap stays here whenever you need it.
          </p>
        </section>
      )}

      <div className="flex-1" />
      <div className={cn("flex flex-col", !armed && "pointer-events-none")}>
        <Link
          href={
            next
              ? next.href
              : isSetup
                ? quizDone
                  ? "/learn/routes"
                  : "/learn"
                : backHref
          }
          className={cn(primaryButton, "mt-8 h-14 text-base")}
        >
          {after
            ? `Start ${after.routeName}`
            : next
              ? place?.nextPhase
                ? `Start phase ${place.nextPhase.n}`
                : "Continue to next lesson"
              : isSetup
                ? "Choose your route"
                : backText}
          <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
        {next && (
          <Link href={backHref} className={cn(secondaryButton, "mt-3")}>
            {backText}
          </Link>
        )}
      </div>
      <ShareButton
        text={`I just finished "${lesson.title}" on my way to starting my first online business.`}
        className="text-primary-ink mx-auto mt-3"
      />
      <button
        type="button"
        role="switch"
        aria-checked={sound}
        onClick={() => {
          setSoundOn(!sound);
          setSound(!sound);
        }}
        className="text-muted-foreground focus-visible:ring-ring/50 mx-auto mt-3 inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm outline-none focus-visible:ring-[3px]"
      >
        {sound ? (
          <Volume2 className="size-4" aria-hidden="true" />
        ) : (
          <VolumeX className="size-4" aria-hidden="true" />
        )}
        Sounds: {sound ? "on" : "off"}
      </button>
    </div>
  );
}
