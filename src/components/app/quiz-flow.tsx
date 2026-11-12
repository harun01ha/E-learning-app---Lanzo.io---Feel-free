"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheck,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { ProgressBar } from "@/components/learn/progress";
import { QUIZ, isComplete, rankRoutes } from "@/lib/learn/quiz";
import {
  formatDuration,
  outlineSlugs,
  startHref,
  totalMinutes,
} from "@/lib/learn/route-math";
import type { RouteCardData, RouteOutline } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

import {
  chooseRoute,
  finishQuiz,
  restartQuiz,
  saveAnswer,
  useJourney,
} from "./journey";
import { useProgress } from "./progress";

const primaryButton =
  "bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-5 text-base font-semibold outline-none focus-visible:ring-[3px]";
const secondaryButton =
  "bg-card focus-visible:ring-ring/50 inline-flex min-h-12 w-full py-2 text-center items-center justify-center gap-2 rounded-full border px-5 font-semibold outline-none focus-visible:ring-[3px]";

/** True when the learner asked for less motion (system or app setting). */
function calm() {
  return (
    document.documentElement.dataset.motion === "reduce" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * "Which business fits you?": one question per screen, tap an answer to
 * move on, then a result with the best route, why it fits, and one button
 * to start.
 */
export function QuizFlow({
  cards,
  outlines,
  setup,
}: {
  cards: RouteCardData[];
  outlines: RouteOutline[];
  setup: RouteOutline | null;
}) {
  const journey = useJourney();
  const [index, setIndex] = useState<number | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  // Start at the first question not answered yet (Home may have answered
  // the first one), or at the result if the quiz is already done.
  useEffect(() => {
    if (!journey || index !== null) return;
    const first = QUIZ.findIndex((q) => !journey.answers[q.id]);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser storage once after hydration
    setIndex(
      journey.quizDone && isComplete(journey.answers)
        ? QUIZ.length
        : first < 0
          ? QUIZ.length - 1
          : first,
    );
  }, [journey, index]);

  useEffect(() => {
    if (index !== null) heading.current?.focus();
  }, [index]);

  if (!journey || index === null)
    return (
      <div className="bg-muted mx-4 mt-16 h-72 animate-pulse rounded-3xl" />
    );

  if (index >= QUIZ.length)
    return (
      <QuizResult
        answers={journey.answers}
        cards={cards}
        outlines={outlines}
        setup={setup}
        headingRef={heading}
        onRetake={() => {
          restartQuiz();
          setIndex(0);
        }}
      />
    );

  const q = QUIZ[index];
  const chosen = picked ?? journey.answers[q.id];

  const answer = (option: string) => {
    if (picked) return;
    setPicked(option);
    saveAnswer(q.id, option);
    window.setTimeout(
      () => {
        if (index === QUIZ.length - 1) finishQuiz();
        setPicked(null);
        setIndex(index + 1);
        window.scrollTo({ top: 0 });
      },
      calm() ? 0 : 220,
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pt-1 pb-10 lg:pt-8">
      <header className="flex items-center justify-between gap-2">
        <Link
          href="/learn"
          className="focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          <X className="size-5" aria-hidden="true" />
          Close
        </Link>
        <span className="text-muted-foreground text-sm tabular-nums">
          Question {index + 1} of {QUIZ.length}
        </span>
      </header>
      <ProgressBar
        value={(100 * index) / QUIZ.length}
        label="Quiz progress"
        className="mt-1"
      />

      <p className="text-primary-ink mt-8 text-xs font-bold tracking-wide uppercase">
        Which business fits you?
      </p>
      <h1
        ref={heading}
        tabIndex={-1}
        className="font-display mt-1 text-2xl leading-tight font-bold outline-none"
      >
        {q.question}
      </h1>
      {q.hint && (
        <p className="text-muted-foreground mt-2 text-base">{q.hint}</p>
      )}

      <ul className="mt-6 space-y-3" aria-label="Answers">
        {q.options.map((o) => {
          const on = chosen === o.id;
          return (
            <li key={o.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => answer(o.id)}
                className={cn(
                  "bg-card focus-visible:ring-ring/50 flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-base font-medium transition-colors duration-150 outline-none focus-visible:ring-[3px]",
                  on
                    ? "border-primary bg-primary-soft"
                    : "hover:border-primary/50",
                )}
              >
                <span className="min-w-0 flex-1 leading-snug">{o.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full border-2",
                    on
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border",
                  )}
                >
                  {on && <Check className="size-3.5" strokeWidth={3} />}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex-1" />
      {index > 0 && (
        <button
          type="button"
          onClick={() => setIndex(index - 1)}
          className="focus-visible:ring-ring/50 text-muted-foreground mt-8 inline-flex h-11 items-center gap-1 self-start rounded-full px-2 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
          Previous question
        </button>
      )}
    </div>
  );
}

function QuizResult({
  answers,
  cards,
  outlines,
  setup,
  headingRef,
  onRetake,
}: {
  answers: Record<string, string>;
  cards: RouteCardData[];
  outlines: RouteOutline[];
  setup: RouteOutline | null;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRetake: () => void;
}) {
  const router = useRouter();
  const progress = useProgress();
  const done = progress?.done ?? {};
  const [best, second] = rankRoutes(
    answers,
    cards.map((c) => c.slug),
  );
  const card = (slug: string) => cards.find((c) => c.slug === slug)!;
  const setupLeft = setup
    ? setup.phases.flatMap((p) => p.lessons).filter((l) => !done[l.slug])
    : [];
  const setupCount = setup ? outlineSlugs(setup).length : 0;

  const start = (slug: string) => {
    chooseRoute(slug);
    const route = outlines.find((o) => o.slug === slug);
    const href = route && startHref(route, setup, done);
    router.push(href ?? `/learn/routes/${slug}`);
  };

  if (!best) return null;
  const top = card(best.slug);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pt-1 pb-10 lg:pt-8">
      <header className="flex items-center justify-between gap-2">
        <Link
          href="/learn"
          className="focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          <X className="size-5" aria-hidden="true" />
          Close
        </Link>
      </header>

      <div className="animate-rise-in mt-6">
        <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
          Your best match
        </p>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="font-display mt-1 text-3xl leading-tight font-bold outline-none"
        >
          {top.name}
        </h1>
        {top.summary && (
          <p className="text-muted-foreground mt-2 text-base leading-relaxed">
            {top.summary}
          </p>
        )}

        {best.reasons.length > 0 && (
          <section className="bg-card mt-5 rounded-2xl border p-4">
            <h2 className="text-sm font-semibold">Why it fits you</h2>
            <ul className="mt-2 space-y-2">
              {best.reasons.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <CircleCheck
                    className="text-success-ink mt-0.5 size-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-base leading-snug">{r}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {setupLeft.length > 0 && (
        <section className="bg-primary-soft mt-4 flex gap-3 rounded-2xl p-4">
          <ShieldCheck
            className="text-primary-ink mt-0.5 size-5 shrink-0"
            aria-hidden="true"
          />
          <p className="text-base leading-snug">
            <span className="font-semibold">First, a short setup.</span>{" "}
            {setupLeft.length === setupCount
              ? `${setupCount} quick lessons`
              : `${setupLeft.length} of ${setupCount} quick lessons left`}{" "}
            (about {formatDuration(totalMinutes(setupLeft))}): your money limit,
            your weekly time and the rules. You do them once, for every route.
          </p>
        </section>
      )}

      <button
        type="button"
        onClick={() => start(top.slug)}
        className={cn(primaryButton, "mt-6")}
      >
        {setupLeft.length ? "Start with the setup" : `Start ${top.name}`}
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
      <Link
        href={`/learn/routes/${top.slug}`}
        className={cn(secondaryButton, "mt-3")}
      >
        See the roadmap
      </Link>

      {second && (
        <section className="mt-8 rounded-2xl border p-4">
          <p className="text-muted-foreground text-xs font-bold tracking-wide uppercase">
            Also a good fit
          </p>
          <h2 className="font-display mt-1 text-lg font-bold">
            {card(second.slug).name}
          </h2>
          {second.reasons[0] && (
            <p className="text-muted-foreground mt-1 text-base">
              {second.reasons[0]}
            </p>
          )}
          <button
            type="button"
            onClick={() => start(second.slug)}
            className="text-primary-ink focus-visible:ring-ring/50 mt-1 -ml-1 inline-flex h-11 items-center gap-1 rounded-full px-1 text-sm font-semibold outline-none focus-visible:ring-[3px]"
          >
            Choose this one instead
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </section>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4">
        <button
          type="button"
          onClick={onRetake}
          className="text-muted-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Retake the quiz
        </button>
        <Link
          href="/learn/routes"
          className="text-muted-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          See all {cards.length} routes
        </Link>
      </div>
      <p className="text-muted-foreground mt-4 text-center text-xs">
        A suggestion, not a promise. You can switch routes any time.
      </p>
    </div>
  );
}
