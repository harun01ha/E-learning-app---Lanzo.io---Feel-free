"use client";

import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Confetti } from "@/components/learn/confetti";
import { GOAL_OPTIONS } from "@/lib/learn/profile";
import { poseSrc } from "@/lib/mascot/mascot";
import { cn } from "@/lib/utils";

import { feedback } from "./feedback";
import { setWeeklyGoal, setWhy } from "./journey";
import { useT } from "@/components/app/i18n";

/** Reasons to pick from, in the learner's own kind of words. */
export const WHYS = [
  "Earn extra money on the side",
  "Build something that's mine",
  "Leave my job one day",
  "Learn a skill that pays",
] as const;

const GOAL_TEXT: Record<number, string> = {
  2: "Easy. About 30 min a week.",
  3: "Steady. About 45 min a week.",
  5: "Serious. About 15 min most days.",
  7: "All in. A lesson every day.",
};

const primaryButton =
  "bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-5 text-base font-semibold outline-none focus-visible:ring-[3px] disabled:opacity-50";
const choice =
  "tap-box focus-visible:ring-ring/50 flex min-h-14 w-full items-center gap-3 rounded-2xl px-4 py-2 text-left text-base font-semibold outline-none focus-visible:ring-[3px]";

/**
 * "Make it yours": two taps right after the plan (why you're building, and
 * how many lessons a week), then a small celebration. The learner's first
 * win in the app, under a minute after the quiz. Their reason comes back
 * later, when they return after a break.
 */
export function PlanCommit({
  open,
  routeName,
  firstLesson,
  onStart,
  onLater,
}: {
  open: boolean;
  routeName: string;
  /** What the main button says it starts, e.g. "the setup". */
  firstLesson: string;
  onStart: () => void;
  onLater: () => void;
}) {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [why, setWhyState] = useState<string | null>(null);
  const [own, setOwn] = useState("");
  const [goal, setGoal] = useState<number>(3);

  // Closing it ourselves must not count as "Later" (which goes Home).
  const quietClose = useRef(false);
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const shut = () => {
      if (!d.open) return;
      quietClose.current = true;
      d.close();
    };
    if (open && !d.open) d.showModal();
    if (!open) shut();
    // "Start my first lesson" moves to the lesson while this screen stays
    // hidden behind it (so Back returns here). A hidden modal still blocks
    // every tap on the lesson, so it closes when its screen is hidden.
    return shut;
  }, [open]);

  useEffect(() => {
    if (open) heading.current?.focus();
  }, [step, open]);

  const reason = own.trim() || why;

  const next = () => {
    if (step === 0) {
      setWhy(reason);
      feedback("select");
      setStep(1);
    } else {
      setWeeklyGoal(goal);
      feedback("complete");
      setStep(2);
    }
  };

  return (
    <dialog
      ref={dialog}
      onClose={() => {
        if (quietClose.current) quietClose.current = false;
        else onLater();
      }}
      aria-labelledby="commit-title"
      className="bg-background text-foreground m-0 h-dvh max-h-none w-full max-w-none p-0 backdrop:bg-transparent"
    >
      <div className="mx-auto flex h-full max-w-md flex-col overflow-y-auto px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <ol className="flex gap-1.5" aria-label={`Step ${step + 1} of 3`}>
          {[0, 1, 2].map((k) => (
            <li
              key={k}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-200",
                k <= step ? "bg-primary" : "bg-muted",
              )}
            />
          ))}
        </ol>

        {step === 0 && (
          <div key="why" className="animate-rise-in flex flex-1 flex-col pt-8">
            <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
              {t("Make it yours · 1 of 2")}
            </p>
            <h2
              id="commit-title"
              ref={heading}
              tabIndex={-1}
              className="font-display mt-1 text-3xl leading-tight font-bold outline-none"
            >
              {t("Why are you building this?")}
            </h2>
            <p className="text-muted-foreground mt-2 text-base">
              {t("Lanzo reminds you of it on the hard days.")}
            </p>
            <ul className="mt-5 space-y-2.5" aria-label={t("Reasons")}>
              {WHYS.map((w) => {
                const on = !own.trim() && why === w;
                return (
                  <li key={w}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setOwn("");
                        setWhyState(w);
                        feedback("select");
                      }}
                      className={cn(
                        choice,
                        on
                          ? "bg-primary-soft text-primary-ink [--tap-shade:var(--primary)]"
                          : "bg-card",
                      )}
                    >
                      <span className="min-w-0 flex-1">{t(w)}</span>
                      {on && (
                        <Check
                          className="size-5 shrink-0"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            <label className="mt-4 block">
              <span className="text-sm font-semibold">
                {t("Or in your own words")}
              </span>
              <input
                type="text"
                value={own}
                maxLength={120}
                onChange={(e) => setOwn(e.target.value)}
                placeholder={t("I want to…")}
                className="bg-card focus-visible:ring-ring/50 mt-1.5 h-12 w-full rounded-2xl border px-4 text-base outline-none focus-visible:ring-[3px]"
              />
            </label>
            <div className="mt-auto pt-6">
              <button
                type="button"
                disabled={!reason}
                onClick={next}
                className={primaryButton}
              >
                {t("Next")}
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div key="goal" className="animate-rise-in flex flex-1 flex-col pt-8">
            <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
              {t("Make it yours · 2 of 2")}
            </p>
            <h2
              id="commit-title"
              ref={heading}
              tabIndex={-1}
              className="font-display mt-1 text-3xl leading-tight font-bold outline-none"
            >
              {t("How many lessons a week?")}
            </h2>
            <p className="text-muted-foreground mt-2 text-base">
              {t("Small and steady wins. You can change it any time.")}
            </p>
            <ul className="mt-5 space-y-2.5" aria-label={t("Weekly goal")}>
              {GOAL_OPTIONS.map((g) => {
                const on = goal === g;
                return (
                  <li key={g}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setGoal(g);
                        feedback("select");
                      }}
                      className={cn(
                        choice,
                        on
                          ? "bg-primary-soft text-primary-ink [--tap-shade:var(--primary)]"
                          : "bg-card",
                      )}
                    >
                      <span
                        className={cn(
                          "font-display flex size-10 shrink-0 items-center justify-center rounded-full text-lg font-bold",
                          on
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted",
                        )}
                      >
                        {g}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block">
                          {t("{n} lessons a week", { n: g })}
                        </span>
                        <span className="text-muted-foreground block text-sm font-normal">
                          {t(GOAL_TEXT[g])}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-auto pt-6">
              <button type="button" onClick={next} className={primaryButton}>
                {t("Set my plan")}
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div
            key="done"
            className="animate-rise-in flex flex-1 flex-col items-center pt-6 text-center"
          >
            <Confetti fire />
            <Image
              src={poseSrc("win")}
              alt=""
              width={176}
              height={176}
              unoptimized
              className="animate-shark-pop size-44 select-none"
            />
            <p className="text-success-ink mt-2 text-xs font-bold tracking-wide uppercase">
              {t("First win")}
            </p>
            <h2
              id="commit-title"
              ref={heading}
              tabIndex={-1}
              className="font-display mt-1 text-3xl leading-tight font-bold outline-none"
            >
              {t("Your plan is set")}
            </h2>
            <dl className="bg-card mt-5 w-full space-y-3 rounded-3xl border p-5 text-left">
              {[
                [t("Your business"), routeName],
                [t("Your reason"), t(reason ?? "")],
                [t("Your pace"), t("{n} lessons a week", { n: goal })],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start gap-3">
                  <span className="bg-success text-success-foreground mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full">
                    <Check
                      className="size-3.5"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-muted-foreground text-xs font-bold tracking-wide uppercase">
                      {k}
                    </dt>
                    <dd className="text-base leading-snug font-semibold">
                      {v}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-auto w-full pt-6">
              <button type="button" onClick={onStart} className={primaryButton}>
                {t("Start {lesson}", { lesson: firstLesson })}
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onLater}
                className="text-muted-foreground focus-visible:ring-ring/50 mt-2 inline-flex h-12 w-full items-center justify-center rounded-full text-sm font-semibold outline-none focus-visible:ring-[3px]"
              >
                {t("Later, take me Home")}
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
