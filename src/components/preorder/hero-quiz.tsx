"use client";

import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  chooseRoute,
  finishQuiz,
  restartQuiz,
  saveAnswer,
  useJourney,
} from "@/components/app/journey";
import { RouteArt } from "@/components/app/route-art";
import { Shark } from "@/components/app/shark";
import { track } from "@/lib/analytics";
import { QUIZ, isComplete, rankRoutes } from "@/lib/learn/quiz";
import { cn } from "@/lib/utils";

import { showcaseRoutes } from "./routes";

/**
 * The routes in the app's own order (the admin's order), so a tie between
 * two routes picks the same winner here as the quiz inside the app.
 */
export const APP_ORDER = [
  "shopify-dropshipping",
  "amazon-fba",
  "amazon-fbm",
  "amazon-kdp",
  "digital-products-ai",
  "faceless-youtube",
  "freelancing",
  "print-on-demand",
  "ugc-creator",
];

/**
 * Where "Get started" goes: the route's roadmap in the app. Someone not
 * signed in sees "Log in or sign up" there first (the `signin` flag), and
 * lands on the roadmap once they're in.
 */
export const startHref = (slug: string) => `/learn/routes/${slug}?signin`;

/**
 * The whole quiz, right on the home page: one question at a time, then the
 * route it found (like the result screen in the app), then "Get started",
 * which goes straight to log in / sign up. Answers are kept in this browser,
 * so the app shows the same result after signing in.
 */
export function HeroQuiz({ id }: { id?: string }) {
  const journey = useJourney();
  const [index, setIndex] = useState<number | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  // "I already know my route": the 9 routes instead of the questions.
  const [choosing, setChoosing] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Pick up where this browser left off: the first unanswered question, or
  // the result if the quiz is already done.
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

  // After a tap, keep the card in view and move focus to the new question.
  useEffect(() => {
    if (index === null || !moved.current) return;
    heading.current?.focus({ preventScroll: true });
    const top = box.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) box.current?.scrollIntoView({ block: "start" });
  }, [index]);

  const go = (to: number) => {
    moved.current = true;
    setIndex(to);
  };

  const shell =
    "bg-card shadow-primary/10 scroll-mt-20 rounded-[28px] border p-5 shadow-xl sm:p-6";

  // Before the browser's saved answers are read: the first question, so the
  // page never jumps and works before scripts load.
  const at = index ?? 0;

  if (choosing)
    return (
      <div id={id} ref={box} className={shell}>
        <PickRoute
          headingRef={heading}
          onBack={() => {
            moved.current = true;
            setChoosing(false);
          }}
        />
      </div>
    );

  if (journey && index !== null && index >= QUIZ.length)
    return (
      <div id={id} ref={box} className={shell}>
        <QuizResult
          answers={journey.answers}
          headingRef={heading}
          onRetake={() => {
            restartQuiz();
            go(0);
          }}
        />
      </div>
    );

  const q = QUIZ[at];
  const chosen = picked ?? journey?.answers[q.id];

  const answer = (option: string) => {
    if (picked || index === null) return;
    setPicked(option);
    saveAnswer(q.id, option);
    window.setTimeout(() => {
      if (at === QUIZ.length - 1) finishQuiz();
      setPicked(null);
      go(at + 1);
    }, 180);
  };

  return (
    <div id={id} ref={box} className={shell}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
          Find your business · {at + 1} of {QUIZ.length}
        </p>
        {at > 0 && (
          <button
            type="button"
            onClick={() => go(at - 1)}
            className="text-muted-foreground focus-visible:ring-ring/50 -my-2 -mr-2 inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm font-medium outline-none focus-visible:ring-[3px]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back
          </button>
        )}
      </div>
      <div
        className="bg-muted mt-2 h-1.5 overflow-hidden rounded-full"
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin={0}
        aria-valuemax={QUIZ.length}
        aria-valuenow={at}
      >
        <div
          className="bg-primary h-full rounded-full transition-[width] duration-300"
          style={{ width: `${(100 * at) / QUIZ.length}%` }}
        />
      </div>
      <h2
        id="hero-quiz-title"
        ref={heading}
        tabIndex={-1}
        className="font-display mt-4 text-xl leading-snug font-bold text-balance outline-none sm:text-2xl"
      >
        {q.question}
      </h2>
      {q.hint && <p className="text-muted-foreground mt-1 text-sm">{q.hint}</p>}
      <ul
        key={q.id}
        aria-labelledby="hero-quiz-title"
        className="animate-rise-in mt-4 grid gap-2.5 sm:grid-cols-2"
      >
        {q.options.map((o) => {
          const on = chosen === o.id;
          return (
            <li key={o.id}>
              <button
                type="button"
                onClick={() => answer(o.id)}
                aria-pressed={on}
                className={cn(
                  "tap-box focus-visible:ring-ring/50 flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl px-4 py-2 text-left text-base font-semibold outline-none focus-visible:ring-[3px]",
                  on
                    ? "bg-primary-soft text-primary-ink"
                    : "bg-background hover:bg-muted",
                )}
              >
                <span className="min-w-0 leading-snug">{o.label}</span>
                <ArrowRight
                  className={cn(
                    "size-4 shrink-0",
                    on ? "text-primary-ink" : "text-muted-foreground",
                  )}
                  aria-hidden="true"
                />
              </button>
            </li>
          );
        })}
      </ul>
      <p className="text-muted-foreground mt-4 text-sm">
        2 minutes · free · no card. Your answers find the route that fits you.
      </p>
      <button
        type="button"
        onClick={() => {
          moved.current = true;
          setChoosing(true);
          window.setTimeout(() => heading.current?.focus(), 0);
        }}
        className="text-primary-ink focus-visible:ring-ring/50 mt-1 -ml-1 inline-flex h-11 items-center gap-1 rounded-full px-1 text-sm font-semibold outline-none focus-visible:ring-[3px]"
      >
        I already know my route
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}

/** Skips the quiz: pick a route, then log in and land on its roadmap. */
function PickRoute({
  headingRef,
  onBack,
}: {
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onBack: () => void;
}) {
  const [busy, setBusy] = useState<string | null>(null);
  const pick = (slug: string) => {
    if (busy) return;
    setBusy(slug);
    chooseRoute(slug);
    track("start_free_tapped", { from: "hero_pick_route", route: slug });
    window.location.assign(startHref(slug));
  };
  return (
    <div className="animate-rise-in">
      <div className="flex items-center justify-between gap-3">
        <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
          Pick your route
        </p>
        <button
          type="button"
          onClick={onBack}
          className="text-muted-foreground focus-visible:ring-ring/50 -my-2 -mr-2 inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Take the quiz
        </button>
      </div>
      <h2
        ref={headingRef}
        tabIndex={-1}
        id="hero-pick-title"
        className="font-display mt-1.5 text-xl leading-snug font-bold outline-none sm:text-2xl"
      >
        Which business do you want to build?
      </h2>
      <ul
        aria-labelledby="hero-pick-title"
        className="mt-4 grid gap-2.5 sm:grid-cols-2"
      >
        {showcaseRoutes.map((r) => (
          <li key={r.slug}>
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => pick(r.slug)}
              className={cn(
                "tap-box focus-visible:ring-ring/50 flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl px-4 py-2 text-left outline-none focus-visible:ring-[3px] disabled:cursor-wait",
                busy === r.slug
                  ? "bg-primary-soft text-primary-ink"
                  : "bg-background hover:bg-muted",
                busy && busy !== r.slug && "opacity-60",
              )}
            >
              <span className="min-w-0">
                <span className="block text-base leading-snug font-semibold">
                  {r.name}
                </span>
                <span className="text-muted-foreground block text-xs">
                  {r.track}
                </span>
              </span>
              {busy === r.slug ? (
                <LoaderCircle
                  className="size-5 shrink-0 animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <ArrowRight
                  className="text-muted-foreground size-4 shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground mt-4 text-sm">
        Free account · no card. You can switch routes any time.
      </p>
    </div>
  );
}

function QuizResult({
  answers,
  headingRef,
  onRetake,
}: {
  answers: Record<string, string>;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRetake: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [best, second] = rankRoutes(answers, APP_ORDER);
  const route = (slug?: string) => showcaseRoutes.find((r) => r.slug === slug);
  const top = route(best?.slug);
  const other = route(second?.slug);

  useEffect(() => {
    if (!top) return;
    track("home_quiz_result", { route: top.slug });
    // Wake the app's server while they read their result, so log in opens
    // fast when they tap Get started.
    void fetch(startHref(top.slug), { credentials: "same-origin" }).catch(
      () => null,
    );
  }, [top]);

  if (!best || !top) return null;

  const start = (slug: string, from: string) => {
    setBusy(true);
    chooseRoute(slug);
    track("start_free_tapped", { from, route: slug });
    window.location.assign(startHref(slug));
  };

  const steps = [
    {
      title: "Set your limits",
      text: "A few short lessons: your money limit, your weekly time and the rules. Done once, for every route.",
    },
    {
      title: "Get a quick win",
      text: "Your first real result early on, so you see it working before you spend anything.",
    },
    {
      title: "Follow your roadmap",
      text: `${top.phases} phases, from your first idea to launch, then running and growing it.`,
    },
  ];

  return (
    <div className="animate-rise-in">
      <Shark moment="match" seed={top.slug} size="sm" className="mb-4" />
      <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
        Your plan is ready
      </p>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-display mt-1 text-2xl leading-tight font-bold outline-none sm:text-3xl"
      >
        {top.name}
      </h2>
      <p className="text-muted-foreground mt-1.5 text-base leading-relaxed">
        {top.line}
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_1.2fr]">
        <RouteArt slug={top.slug} className="h-32 sm:h-full" />
        {best.reasons.length > 0 && (
          <section className="bg-background rounded-2xl p-4">
            <h3 className="text-sm font-semibold">Why it fits you</h3>
            <ul className="mt-2 space-y-2">
              {best.reasons.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <CircleCheck
                    className="text-success-ink mt-0.5 size-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[15px] leading-snug">{r}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <h3 className="font-display mt-5 text-lg font-bold">
        Your first 3 steps
      </h3>
      <ol className="mt-2 space-y-2.5">
        {steps.map((s, i) => (
          <li key={s.title} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="bg-primary-soft text-primary-ink flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold"
            >
              {i + 1}
            </span>
            <span className="min-w-0">
              <span className="block font-semibold">{s.title}</span>
              <span className="text-muted-foreground block text-[15px] leading-snug">
                {s.text}
              </span>
            </span>
          </li>
        ))}
      </ol>

      <button
        type="button"
        disabled={busy}
        onClick={() => start(top.slug, "hero_quiz")}
        className="bg-primary text-primary-foreground focus-visible:ring-ring/50 shadow-primary/25 mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-5 text-base font-semibold shadow-lg transition-transform outline-none focus-visible:ring-[3px] active:scale-[0.98] disabled:opacity-70"
      >
        Get started
        {busy ? (
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <ArrowRight className="size-5" aria-hidden="true" />
        )}
      </button>
      <p className="text-muted-foreground mt-2 text-center text-sm">
        Free account · no card · log in with Google or email
      </p>

      {other && (
        <p className="text-muted-foreground mt-4 text-sm">
          Also a good fit:{" "}
          <button
            type="button"
            disabled={busy}
            onClick={() => start(other.slug, "hero_quiz_second")}
            className="text-primary-ink focus-visible:ring-ring/50 rounded font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-[3px]"
          >
            {other.name}
          </button>
        </p>
      )}
      <button
        type="button"
        onClick={onRetake}
        className="text-muted-foreground focus-visible:ring-ring/50 mt-2 -ml-2 inline-flex h-11 items-center gap-1.5 rounded-full px-2 text-sm font-medium outline-none focus-visible:ring-[3px]"
      >
        <RotateCcw className="size-4" aria-hidden="true" />
        Retake the quiz
      </button>
    </div>
  );
}
