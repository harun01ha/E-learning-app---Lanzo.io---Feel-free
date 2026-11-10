"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Flag,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import {
  chime,
  haptic,
  setSoundOn,
  soundOn,
} from "@/components/learn/celebrate";
import { Checklist } from "@/components/learn/checklist";
import { Confetti } from "@/components/learn/confetti";
import { NoteBox } from "@/components/learn/note-box";
import { cn } from "@/lib/utils";

import {
  type LessonWork,
  markDone,
  readWork,
  saveWork,
  setLast,
  useProgress,
} from "./progress";
import { updateSettings, useSettings } from "./settings";

export type PlayerStep = {
  kind: "intro" | "content" | "checklist" | "task";
  title: string;
  minutes: number;
  body?: ReactNode;
  items?: string[];
  proof?: "none" | "note" | "link";
};

export type NextLesson = {
  slug: string;
  href: string;
  title: string;
  minutes: number;
  summary: string;
};

type Props = {
  route: { slug: string; name: string };
  lesson: { slug: string; title: string; n: number; total: number };
  phaseLabel: string;
  backHref: string;
  steps: PlayerStep[];
  next: NextLesson | null;
  /** The phase's milestone, when this lesson is the last of its phase. */
  milestone: string | null;
};

const emptyWork: LessonWork = { checked: {}, notes: {}, step: 0 };

/**
 * A lesson in short steps: one step per screen, one main button, a progress
 * bar with the time left, and a calm celebration at the end. Ticks, notes
 * and the current step save as the learner goes, so they can stop any time
 * and pick up where they left off.
 */
export function LessonPlayer(p: Props) {
  const [step, setStep] = useState(0);
  const [work, setWork] = useState<LessonWork>(emptyWork);
  const [loaded, setLoaded] = useState(false);
  const [finished, setFinished] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const settings = useSettings();
  const focus = settings?.focus ?? false;
  const progress = useProgress();
  const doneOn = progress?.done[p.lesson.slug];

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
    setWork(saved);
    setStep(start);
    setLoaded(true);
    remember(start);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per lesson
  }, [p.lesson.slug]);

  const store = (next: LessonWork) => {
    setWork(next);
    return saveWork(p.lesson.slug, next);
  };

  const go = (to: number) => {
    setStep(to);
    store({ ...work, step: to });
    remember(to);
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => heading.current?.focus());
  };

  const finish = () => {
    markDone(p.lesson.slug);
    store({ ...work, step: 0 });
    if (p.next)
      setLast({
        route: p.route.slug,
        routeName: p.route.name,
        lesson: p.next.slug,
        title: p.next.title,
        step: 0,
        steps: 0,
        minutesLeft: p.next.minutes,
      });
    else setLast(null);
    setFinished(true);
    haptic([20, 80, 30]);
    chime();
    window.scrollTo({ top: 0 });
  };

  if (finished) return <Completion {...p} />;

  const s = p.steps[step];
  const last = step === p.steps.length - 1;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pb-36">
      <header className="bg-background/95 sticky top-0 z-10 -mx-4 px-4 pt-2 pb-3 backdrop-blur">
        <div className="flex items-center gap-1">
          <Link
            href={p.backHref}
            className="focus-visible:ring-ring/50 -ml-2 flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-[3px]"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
            <span className="sr-only">Back to the roadmap</span>
          </Link>
          <p
            className={cn(
              "text-muted-foreground min-w-0 flex-1 truncate text-sm",
              focus && "invisible",
            )}
          >
            {p.phaseLabel}
          </p>
          <p
            className="shrink-0 px-1 text-sm font-semibold tabular-nums"
            aria-live="polite"
          >
            {minutesFrom(step)} min left
          </p>
          <button
            type="button"
            aria-pressed={focus}
            onClick={() => updateSettings({ focus: !focus })}
            className="focus-visible:ring-ring/50 -mr-2 inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
          >
            {focus ? (
              <EyeOff className="size-4" aria-hidden="true" />
            ) : (
              <Eye className="size-4" aria-hidden="true" />
            )}
            Focus
          </button>
        </div>
        <div
          className="mt-1 flex gap-1"
          role="img"
          aria-label={`Step ${step + 1} of ${p.steps.length}`}
        >
          {p.steps.map((x, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-300 ease-out",
                i <= step ? "bg-primary" : "bg-muted",
              )}
            />
          ))}
        </div>
      </header>

      {step === 0 && !focus && (
        <div className="mt-3 space-y-1">
          <p className="text-muted-foreground text-sm">
            Lesson {p.lesson.n} of {p.lesson.total} · {p.route.name}
          </p>
          <h1 className="font-display text-3xl leading-tight font-bold">
            {p.lesson.title}
          </h1>
          {doneOn && (
            <p className="bg-success-soft text-success-ink inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold">
              <Check className="size-4" aria-hidden="true" />
              You finished this lesson
            </p>
          )}
        </div>
      )}

      <section
        key={step}
        className="animate-rise-in mt-5 space-y-5"
        aria-labelledby="step-title"
      >
        <div className="flex items-center gap-3">
          <span className="bg-primary-soft font-display text-primary-ink flex size-9 shrink-0 items-center justify-center rounded-full font-bold">
            {step + 1}
          </span>
          <div className="min-w-0">
            <p className="text-muted-foreground text-xs font-semibold">
              Step {step + 1} of {p.steps.length} · about {s.minutes} min
            </p>
            <h2
              id="step-title"
              ref={heading}
              tabIndex={-1}
              className="font-display text-xl leading-tight font-bold outline-none"
            >
              {step === 0 && focus ? p.lesson.title : s.title}
            </h2>
          </div>
        </div>

        {s.body}

        {s.kind === "checklist" && loaded && s.items && (
          <Checklist
            title="Tick each one when it's true"
            items={s.items}
            checked={s.items.map((_, i) => work.checked[step]?.[i] ?? false)}
            onChange={(checked) =>
              store({ ...work, checked: { ...work.checked, [step]: checked } })
            }
          />
        )}

        {s.kind === "task" && loaded && s.proof === "note" && (
          <NoteBox
            label="Your note"
            hint="A few lines is plenty. Only you can see it."
            placeholder="Write what you did or found…"
            value={work.notes[step] ?? ""}
            onSave={(note) =>
              store({ ...work, notes: { ...work.notes, [step]: note } })
            }
          />
        )}
        {s.kind === "task" && loaded && s.proof === "link" && (
          <LinkBox
            value={work.notes[step] ?? ""}
            onSave={(link) =>
              store({ ...work, notes: { ...work.notes, [step]: link } })
            }
          />
        )}
      </section>

      <div className="bg-background/95 fixed inset-x-0 bottom-0 z-10 border-t px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur">
        <div className="mx-auto flex max-w-xl gap-3">
          {step > 0 && (
            <button
              type="button"
              onClick={() => go(step - 1)}
              className="focus-visible:ring-ring/50 h-13 flex-1 rounded-full border font-semibold outline-none focus-visible:ring-[3px]"
            >
              Back
            </button>
          )}
          <button
            type="button"
            onClick={() => (last ? finish() : go(step + 1))}
            className="bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex h-13 flex-[2] items-center justify-center gap-2 rounded-full font-semibold outline-none focus-visible:ring-[3px]"
          >
            {last ? "Mark as done" : step === 0 ? "Start" : "Next step"}
            {last ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <ArrowRight className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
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
        Paste your link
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

function Completion({ lesson, route, backHref, next, milestone }: Props) {
  const [sound, setSound] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- read the saved sound choice after hydration
  useEffect(() => setSound(soundOn()), []);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pt-8 pb-10">
      <Confetti fire />
      <div className="animate-rise-in text-center">
        <span className="animate-check-pop bg-success text-success-foreground mx-auto flex size-20 items-center justify-center rounded-full">
          <Sparkles className="size-10" aria-hidden="true" />
        </span>
        <p className="text-success-ink mt-4 text-sm font-semibold">
          Lesson {lesson.n} of {lesson.total} done
        </p>
        <h1 className="font-display mt-1 text-3xl leading-tight font-bold">
          {lesson.title}
        </h1>
        <p className="text-muted-foreground mt-2">
          Nice work. One more step on your {route.name} route.
        </p>
      </div>

      {milestone && (
        <section className="bg-reward-soft mt-6 rounded-3xl p-4">
          <p className="text-reward-ink flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase">
            <Flag className="size-4" aria-hidden="true" />
            Phase complete
          </p>
          <p className="font-display mt-1 text-lg font-bold">{milestone}</p>
        </section>
      )}

      {next ? (
        <section className="border-primary/40 mt-6 rounded-3xl border-2 border-dashed p-4">
          <p className="text-primary-ink text-xs font-semibold">
            Up next · about {next.minutes} min
          </p>
          <h2 className="font-display mt-1 text-lg font-bold">{next.title}</h2>
          {next.summary && (
            <p className="text-muted-foreground mt-1 text-base">
              {next.summary}
            </p>
          )}
        </section>
      ) : (
        <section className="bg-success-soft mt-6 rounded-3xl p-4">
          <h2 className="font-display text-lg font-bold">
            You reached the end of this route
          </h2>
          <p className="mt-1 text-base">
            Every lesson is done. Look back at your roadmap any time.
          </p>
        </section>
      )}

      <div className="flex-1" />
      <Link
        href={next ? next.href : backHref}
        className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-6 inline-flex h-14 items-center justify-center gap-2 rounded-full text-base font-semibold outline-none focus-visible:ring-[3px]"
      >
        {next ? "Next lesson" : "Back to the roadmap"}
        <ArrowRight className="size-5" aria-hidden="true" />
      </Link>
      {next && (
        <Link
          href={backHref}
          className="text-muted-foreground focus-visible:ring-ring/50 mt-2 inline-flex h-11 items-center justify-center rounded-full text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          Take a break: back to the roadmap
        </Link>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={sound}
        onClick={() => {
          setSoundOn(!sound);
          setSound(!sound);
        }}
        className="text-muted-foreground focus-visible:ring-ring/50 mx-auto mt-1 inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm outline-none focus-visible:ring-[3px]"
      >
        {sound ? (
          <Volume2 className="size-4" aria-hidden="true" />
        ) : (
          <VolumeX className="size-4" aria-hidden="true" />
        )}
        Celebration sound: {sound ? "on" : "off"}
      </button>
    </div>
  );
}
