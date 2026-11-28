"use client";

import { Check, Lightbulb, X } from "lucide-react";
import { useState } from "react";

import { pickLine } from "@/lib/mascot/mascot";
import { cn } from "@/lib/utils";

import { feedback } from "./feedback";
import { SharkPose } from "./shark";
import { useT } from "@/components/app/i18n";

export type CheckOption = {
  text: string;
  correct: boolean;
  feedback: string | null;
};

/**
 * One quick question. Tap an answer and see straight away why it is right
 * or not. A wrong answer is never a dead end: the learner reads why, then
 * tries another. A hint is there only for those who ask.
 */
export function KnowledgeCheck({
  question,
  hint,
  options,
  picks,
  onPick,
}: {
  question: string;
  hint: string | null;
  options: CheckOption[];
  /** Answers tapped so far, in order. */
  picks: number[];
  onPick: (index: number) => void;
}) {
  const t = useT();
  const [showHint, setShowHint] = useState(false);
  const right = options.findIndex((o) => o.correct);
  const solved = picks.includes(right);
  const firstTry = solved && picks[0] === right;
  const last = picks.at(-1);

  return (
    <div className="space-y-5">
      <p className="text-xl leading-snug font-semibold">{question}</p>

      <ul className="space-y-3" aria-label={t("Answers")}>
        {options.map((o, i) => {
          const tried = picks.includes(i);
          const isRight = tried && o.correct;
          const isWrong = tried && !o.correct;
          return (
            <li key={o.text}>
              <button
                type="button"
                disabled={solved || isWrong}
                aria-pressed={tried}
                onClick={() => {
                  feedback(o.correct ? "correct" : "wrong");
                  onPick(i);
                }}
                className={cn(
                  "tap-box bg-card focus-visible:ring-ring/50 flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-base font-medium outline-none focus-visible:ring-[3px] disabled:cursor-default",
                  isRight &&
                    "border-success bg-success-soft [--tap-shade:var(--success)]",
                  isWrong &&
                    "border-mistake-ink/40 bg-mistake-soft [--tap-shade:color-mix(in_oklch,var(--mistake-ink)_40%,transparent)]",
                  !tried && !solved && "hover:border-primary/50",
                  !tried && solved && "opacity-60",
                )}
              >
                <span className="min-w-0 flex-1 leading-snug">{o.text}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full border-2",
                    isRight &&
                      "border-success bg-success text-success-foreground animate-check-pop",
                    isWrong && "border-mistake-ink text-mistake-ink",
                    !tried && "border-border",
                  )}
                >
                  {isRight && <Check className="size-3.5" strokeWidth={3} />}
                  {isWrong && <X className="size-3.5" strokeWidth={3} />}
                </span>
                {tried && (
                  <span className="sr-only">
                    {o.correct ? t("(right answer)") : t("(not quite)")}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite" className="min-h-6">
        {last !== undefined && (
          <div
            key={last}
            className={cn(
              "animate-rise-in rounded-2xl p-4",
              options[last].correct ? "bg-success-soft" : "bg-mistake-soft",
            )}
          >
            <div className="flex items-center gap-3">
              {!options[last].correct && (
                <SharkPose pose="encouraging" size={56} />
              )}
              <p
                className={cn(
                  "font-semibold",
                  options[last].correct
                    ? "text-success-ink"
                    : "text-mistake-ink",
                )}
              >
                {options[last].correct
                  ? firstTry
                    ? t("Right, first try!")
                    : t("Right!")
                  : pickLine("wrong", question, picks.length)}
              </p>
            </div>
            {options[last].feedback && (
              <p className="mt-1 text-base leading-relaxed">
                {options[last].feedback}
              </p>
            )}
          </div>
        )}
      </div>

      {hint && !solved && (
        <div>
          {showHint ? (
            <p className="bg-heads-up-soft flex gap-2 rounded-2xl p-4 text-base leading-relaxed">
              <Lightbulb
                className="text-heads-up-ink mt-0.5 size-5 shrink-0"
                aria-hidden="true"
              />
              {hint}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="text-primary-ink focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-1.5 rounded-full px-2 text-sm font-semibold outline-none focus-visible:ring-[3px]"
            >
              <Lightbulb className="size-4" aria-hidden="true" />
              {t("Need a hint?")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
