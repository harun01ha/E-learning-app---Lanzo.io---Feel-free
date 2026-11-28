"use client";

import {
  ArrowLeft,
  ArrowRight,
  Flame,
  LockOpen,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import {
  chime,
  haptic,
  loadSaved,
  save,
  setSoundOn,
  soundOn,
} from "./celebrate";
import { Checklist } from "./checklist";
import { Confetti } from "./confetti";
import { NoteBox } from "./note-box";
import type { SavedLessonWork } from "./plan-so-far";
import { useT } from "@/components/app/i18n";

export type LessonStep =
  | { kind: "content"; title: string; minutes: number; body: ReactNode }
  | {
      kind: "checklist";
      title: string;
      minutes: number;
      listTitle: string;
      items: string[];
    }
  | {
      kind: "task";
      title: string;
      minutes: number;
      body: ReactNode;
      placeholder: string;
    };

type Props = {
  storageKey: string;
  backHref: string;
  phaseLabel: string;
  title: string;
  /** Outcome-led headline for the completion screen. */
  doneHeadline: string;
  steps: LessonStep[];
  xp: number;
  streakDays: number;
  next: { title: string; minutes: number; teaser: string };
  continueHref: string;
  /** Step to resume at (0-based), for "Continue where you left off". */
  startStep?: number;
};

/**
 * A lesson in short steps: one step per screen, a progress bar with time
 * left, and a celebration when it's done. The learner's ticks and note are
 * saved as they go.
 */
export function LessonPlayer(p: Props) {
  const [step, setStep] = useState(p.startStep ?? 0);
  const [finished, setFinished] = useState(false);
  const [work, setWork] = useState<SavedLessonWork>({ checked: [], note: "" });
  const [loaded, setLoaded] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  const checklistItems =
    p.steps.find(
      (x): x is Extract<LessonStep, { kind: "checklist" }> =>
        x.kind === "checklist",
    )?.items ?? [];

  useEffect(() => {
    const saved = loadSaved<SavedLessonWork>(p.storageKey, {
      checked: [],
      note: "",
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser storage once after hydration
    setWork({
      note: saved.note,
      checked: checklistItems.map((_, i) => saved.checked[i] ?? false),
    });
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on mount
  }, []);

  const store = (next: SavedLessonWork) => {
    setWork(next);
    return save(p.storageKey, next);
  };

  const go = (to: number) => {
    setStep(to);
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => heading.current?.focus());
  };

  const finish = () => {
    setFinished(true);
    haptic([20, 80, 30]);
    chime();
    window.scrollTo({ top: 0 });
  };

  if (finished)
    return (
      <Completion
        {...p}
        note={work.note}
        ticks={work.checked.filter(Boolean).length}
        total={checklistItems.length}
      />
    );

  const s = p.steps[step];
  const minutesLeft = p.steps.slice(step).reduce((t, x) => t + x.minutes, 0);
  const last = step === p.steps.length - 1;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pb-32">
      <header className="bg-background/95 sticky top-0 z-10 -mx-4 px-4 pt-2 pb-3 backdrop-blur">
        <div className="flex items-center gap-1">
          <Link
            href={p.backHref}
            aria-label="Back to the roadmap"
            className="focus-visible:ring-ring/50 -ml-2 flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px]"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
          </Link>
          <p className="text-muted-foreground min-w-0 flex-1 truncate text-sm">
            {p.phaseLabel}
          </p>
          <p className="text-sm font-semibold tabular-nums" aria-live="polite">
            {minutesLeft} min left
          </p>
        </div>
        <div
          className="mt-1 flex gap-1.5"
          aria-label={`Step ${step + 1} of ${p.steps.length}`}
          role="img"
        >
          {p.steps.map((x, i) => (
            <span
              key={x.title}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-300 ease-out",
                i <= step ? "bg-primary" : "bg-muted",
              )}
            />
          ))}
        </div>
      </header>

      {step === 0 && (
        <div className="animate-rise-in mt-3">
          <h1 className="font-display text-3xl leading-tight font-bold">
            {p.title}
          </h1>
        </div>
      )}

      <section
        key={step}
        className="animate-rise-in mt-5 space-y-4"
        aria-labelledby="step-title"
      >
        <div className="flex items-center gap-3">
          <span className="bg-primary-soft font-display text-primary-ink flex size-9 shrink-0 items-center justify-center rounded-full font-bold">
            {step + 1}
          </span>
          <div>
            <p className="text-muted-foreground text-xs font-semibold">
              Step {step + 1} of {p.steps.length} · {s.minutes} min
            </p>
            <h2
              id="step-title"
              ref={heading}
              tabIndex={-1}
              className="font-display text-xl leading-tight font-bold outline-none"
            >
              {s.title}
            </h2>
          </div>
        </div>

        {s.kind === "content" && (
          <div className="space-y-4 text-[16px] leading-relaxed">{s.body}</div>
        )}

        {s.kind === "checklist" && loaded && (
          <Checklist
            title={s.listTitle}
            items={s.items}
            checked={work.checked}
            onChange={(checked) => store({ ...work, checked })}
          />
        )}

        {s.kind === "task" && (
          <div className="border-primary/40 bg-card space-y-4 rounded-3xl border-2 p-4">
            <div className="text-[15px] leading-relaxed">{s.body}</div>
            {loaded && (
              <NoteBox
                label="Your note"
                hint="A few lines is plenty. Only you can see it."
                placeholder={s.placeholder}
                value={work.note}
                onSave={(note) => store({ ...work, note })}
              />
            )}
          </div>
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
            {last ? "Mark as done" : "Next step"}
            {!last && <ArrowRight className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}

function Completion({
  title,
  doneHeadline,
  xp,
  streakDays,
  next,
  continueHref,
  note,
  ticks,
  total,
}: Props & { note: string; ticks: number; total: number }) {
  const t = useT();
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
          {t("Lesson complete")}
        </p>
        <h1 className="font-display mt-1 text-3xl leading-tight font-bold">
          {doneHeadline}
        </h1>
        <p className="text-muted-foreground mt-2">{title}</p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3">
        <div className="bg-primary-soft rounded-3xl p-4 text-center">
          <dt className="text-primary-ink text-xs font-semibold">
            {t("XP earned")}
          </dt>
          <dd className="font-display text-primary-ink mt-1 text-3xl font-bold">
            +{xp}
          </dd>
        </div>
        <div className="bg-reward-soft rounded-3xl p-4 text-center">
          <dt className="text-reward-ink text-xs font-semibold">
            {t("Streak")}
          </dt>
          <dd className="font-display text-reward-ink mt-1 inline-flex items-center gap-1 text-3xl font-bold">
            <Flame className="size-7" aria-hidden="true" />
            {streakDays + 1} days
          </dd>
        </div>
      </dl>

      <section className="bg-card mt-4 rounded-3xl border p-4">
        <h2 className="text-sm font-semibold">{t("Saved to your plan")}</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Checklist {ticks}/{total} done
          {note ? t(" · your note is saved") : t(" · add your note any time")}
        </p>
        {note && (
          <p className="bg-muted mt-2 line-clamp-3 rounded-2xl p-3 text-[15px] whitespace-pre-line">
            {note}
          </p>
        )}
      </section>

      <section className="border-primary/40 mt-4 rounded-3xl border-2 border-dashed p-4">
        <p className="text-primary-ink flex items-center gap-1.5 text-xs font-semibold">
          <LockOpen className="size-4" aria-hidden="true" />
          Unlocked · {next.minutes} min
        </p>
        <h2 className="font-display mt-1 text-lg font-bold">{next.title}</h2>
        <p className="text-muted-foreground mt-1 text-[15px]">{next.teaser}</p>
      </section>

      <div className="flex-1" />
      <Link
        href={continueHref}
        className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-6 inline-flex h-14 items-center justify-center gap-2 rounded-full text-base font-semibold outline-none focus-visible:ring-[3px]"
      >
        {t("Continue")}
        <ArrowRight className="size-5" aria-hidden="true" />
      </Link>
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
        Celebration sound: {sound ? "on" : "off"}
      </button>
    </div>
  );
}
