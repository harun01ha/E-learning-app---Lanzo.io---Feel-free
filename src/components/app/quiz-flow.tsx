"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheck,
  RotateCcw,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { ProgressBar } from "@/components/learn/progress";
import { QUIZ, isComplete, rankRoutes } from "@/lib/learn/quiz";
import {
  formatDuration,
  type RouteIntroData,
  startHref,
  totalMinutes,
} from "@/lib/learn/route-math";
import type { RouteCardData, RouteOutline } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

import {
  HEARD_FROM,
  chooseRoute,
  finishQuiz,
  restartQuiz,
  saveAnswer,
  setHeardFrom,
  useJourney,
} from "./journey";
import { feedback } from "./feedback";
import { useProgress } from "./progress";
import { calm } from "./motion";
import { PlanCommit } from "./plan-commit";
import { markSeen, RouteIntro } from "./route-intro";
import { Shark } from "./shark";
import { useT } from "@/components/app/i18n";
import { plural } from "@/lib/i18n/translate";

const primaryButton =
  "bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-5 text-base font-semibold outline-none focus-visible:ring-[3px]";
const secondaryButton =
  "bg-card focus-visible:ring-ring/50 inline-flex min-h-12 w-full py-2 text-center items-center justify-center gap-2 rounded-full border px-5 font-semibold outline-none focus-visible:ring-[3px]";

/**
 * "Which business fits you?": one question per screen, tap an answer to
 * move on, then a result with the best route, why it fits, and one button
 * to start.
 */
export function QuizFlow({
  cards,
  outlines,
  intros = [],
  setup,
}: {
  cards: RouteCardData[];
  outlines: RouteOutline[];
  /** Each route's intro "wall", shown over the result the first time. */
  intros?: RouteIntroData[];
  setup: RouteOutline | null;
}) {
  const t = useT();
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
        intros={intros}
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
    // Inside the tap, so phones allow the sound.
    feedback(index === QUIZ.length - 1 ? "complete" : "select");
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
    <div
      data-focus-card
      className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pt-1 pb-10 lg:pt-8"
    >
      <header className="flex flex-wrap items-center justify-between gap-x-2">
        <Link
          href="/learn"
          className="focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          <X className="size-5" aria-hidden="true" />
          {t("Close")}
        </Link>
        <span className="text-muted-foreground text-sm tabular-nums">
          {t("Question {n} of {total}", { n: index + 1, total: QUIZ.length })}
        </span>
      </header>
      <ProgressBar
        value={(100 * index) / QUIZ.length}
        label={t("Quiz progress")}
        className="mt-1"
      />

      <p className="text-primary-ink mt-8 text-xs font-bold tracking-wide uppercase">
        {t("Which business fits you?")}
      </p>
      <h1
        ref={heading}
        tabIndex={-1}
        className="font-display mt-1 text-2xl leading-tight font-bold outline-none"
      >
        {t(q.question)}
      </h1>
      {q.hint && (
        <p className="text-muted-foreground mt-2 text-base">{t(q.hint)}</p>
      )}

      <ul className="mt-6 space-y-3" aria-label={t("Answers")}>
        {q.options.map((o) => {
          const on = chosen === o.id;
          return (
            <li key={o.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => answer(o.id)}
                className={cn(
                  "tap-box bg-card focus-visible:ring-ring/50 flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-base font-medium outline-none focus-visible:ring-[3px]",
                  on
                    ? "border-primary bg-primary-soft [--tap-shade:var(--primary)]"
                    : "hover:border-primary/50",
                )}
              >
                <span className="min-w-0 flex-1 leading-snug">
                  {t(o.label)}
                </span>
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
          {t("Previous question")}
        </button>
      )}
    </div>
  );
}

function QuizResult({
  answers,
  cards,
  outlines,
  intros,
  setup,
  headingRef,
  onRetake,
}: {
  answers: Record<string, string>;
  cards: RouteCardData[];
  outlines: RouteOutline[];
  intros: RouteIntroData[];
  setup: RouteOutline | null;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRetake: () => void;
}) {
  const t = useT();
  const router = useRouter();
  const progress = useProgress();
  const journey = useJourney();
  const [committing, setCommitting] = useState(false);
  const done = progress?.done ?? {};
  const [best, second] = rankRoutes(
    answers,
    cards.map((c) => c.slug),
  );
  const card = (slug: string) => cards.find((c) => c.slug === slug)!;
  const setupLeft = setup
    ? setup.phases.flatMap((p) => p.lessons).filter((l) => !done[l.slug])
    : [];
  const topOutline = outlines.find((o) => o.slug === best?.slug);
  // The Quick win comes after the route's basics, before its first real step.
  const quickWinPhase =
    topOutline?.phases.findIndex((p) =>
      p.lessons.some((l) => l.slug.startsWith("quick-win-")),
    ) ?? -1;
  const quickWin =
    quickWinPhase >= 0
      ? topOutline!.phases[quickWinPhase].lessons.find((l) =>
          l.slug.startsWith("quick-win-"),
        )
      : undefined;
  // Lessons between the setup and the Quick win (the route's basics), so
  // the plan never promises the first win sooner than it really comes.
  const basicsLeft =
    quickWinPhase > 0
      ? topOutline!.phases
          .slice(0, quickWinPhase)
          .flatMap((p) => p.lessons)
          .filter((l) => !done[l.slug])
      : [];
  // The route's first real milestone: the end of its free part.
  const freePhases = topOutline?.phases.filter((p) => p.free) ?? [];
  const milestone = freePhases.at(-1) ?? topOutline?.phases.at(-1) ?? null;
  const freeLessons = freePhases.reduce((sum, p) => sum + p.lessons.length, 0);
  const plan = [
    {
      title: t("Set your limits"),
      text: setupLeft.length
        ? t(
            "{n} short lessons, about {time}: your money limit, weekly time and the rules. Done once, for every route.",
            {
              n: setupLeft.length,
              time: formatDuration(totalMinutes(setupLeft), t),
            },
          )
        : t("Done: your money limit, weekly time and the rules."),
      done: setup !== null && setupLeft.length === 0,
    },
    ...(quickWin
      ? [
          {
            title: t("Quick win: {title}", {
              title: quickWin.title.replace(/^[^:]{2,20}:\s*/, ""),
            }),
            text: basicsLeft.length
              ? t(
                  "After {n} short lessons on the basics: your first real result, in about {time}.",
                  {
                    n: basicsLeft.length,
                    time: formatDuration(quickWin.minutes, t),
                  },
                )
              : t("Your first real result, in about {time}.", {
                  time: formatDuration(quickWin.minutes, t),
                }),
            done: Boolean(done[quickWin.slug]),
          },
        ]
      : []),
    ...(milestone
      ? [
          {
            title: milestone.milestone || milestone.title,
            text: freeLessons
              ? t("Your first real milestone, {n} lessons in.", {
                  n: freeLessons,
                })
              : t("Your first real milestone."),
            done: milestone.lessons.every((l) => done[l.slug]),
          },
        ]
      : []),
  ];
  // Short lessons to go before the first real result (setup, basics and
  // the Quick win itself), counted rather than timed: reading speeds vary.
  const firstWin =
    setupLeft.length +
    basicsLeft.length +
    (quickWin && !done[quickWin.slug] ? 1 : 0);

  const start = (slug: string) => {
    chooseRoute(slug);
    const route = outlines.find((o) => o.slug === slug);
    const href = route && startHref(route, setup, done);
    router.push(href ?? `/learn/routes/${slug}`);
  };

  if (!best) return null;
  const top = card(best.slug);
  const intro = intros.find((x) => x.slug === best.slug);

  return (
    <div
      data-focus-card
      className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pt-1 pb-10 lg:pt-8"
    >
      <header className="flex flex-wrap items-center justify-between gap-x-2">
        <Link
          href="/learn"
          className="focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          <X className="size-5" aria-hidden="true" />
          {t("Close")}
        </Link>
      </header>

      <div className="animate-rise-in mt-6">
        <Shark moment="match" seed={best.slug} size="md" className="mb-5" />
        <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
          {t("Your plan is ready")}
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
        {intro && topOutline && (
          // Opens from "About this route". Closing it stays here.
          <div className="mt-2">
            <RouteIntro
              key={intro.slug}
              data={intro}
              onStart={() => {
                // The wall opens the roadmap; the learner starts from there.
                chooseRoute(intro.slug);
                router.push(`/learn/routes/${intro.slug}`);
              }}
              auto={false}
            />
          </div>
        )}

        {best.reasons.length > 0 && (
          <section className="bg-card mt-5 rounded-2xl border p-4">
            <h2 className="text-sm font-semibold">{t("Why it fits you")}</h2>
            <ul className="mt-2 space-y-2">
              {best.reasons.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <CircleCheck
                    className="text-success-ink mt-0.5 size-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-base leading-snug">{t(r)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <section aria-labelledby="first-steps" className="mt-6">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="first-steps" className="font-display text-lg font-bold">
            {t("Your first 3 steps")}
          </h2>
          {firstWin > 0 && (
            <p className="text-success-ink text-sm font-semibold">
              {plural(
                t,
                firstWin,
                "First win in {n} short lesson",
                "First win in {n} short lessons",
              )}
            </p>
          )}
        </div>
        <ol className="mt-3 space-y-3">
          {plan.map((step, i) => (
            <li key={step.title} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                  step.done
                    ? "bg-success text-success-foreground"
                    : "bg-primary-soft text-primary-ink",
                )}
              >
                {step.done ? (
                  <Check className="size-4" strokeWidth={3} />
                ) : (
                  i + 1
                )}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">
                  {step.title}
                  {step.done && <span className="sr-only"> {t("(done)")}</span>}
                </span>
                <span className="text-muted-foreground block text-base leading-snug">
                  {step.text}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <button
        type="button"
        onClick={() => {
          // The plan above already says what the route is and where it
          // goes, so the route's intro screens don't repeat it: straight
          // into the first lesson. "About this route" still shows them.
          markSeen(top.slug);
          // First time: two taps to make the plan theirs, then the lesson.
          if (journey && journey.why === undefined) {
            chooseRoute(top.slug);
            setCommitting(true);
          } else start(top.slug);
        }}
        className={cn(primaryButton, "mt-6")}
      >
        {setupLeft.length
          ? t("Start with the setup")
          : t("Start {route}", { route: top.name })}
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
      <PlanCommit
        open={committing}
        routeName={top.name}
        firstLesson={
          setupLeft.length
            ? t("the setup · {time}", {
                time: formatDuration(setupLeft[0].minutes, t),
              })
            : t("my first lesson")
        }
        onStart={() => {
          setCommitting(false);
          start(top.slug);
        }}
        onLater={() => router.push("/learn")}
      />
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Link href={`/learn/routes/${top.slug}`} className={secondaryButton}>
          {t("See the roadmap")}
        </Link>
        <Link href="/learn/routes" className={secondaryButton}>
          {t("Change route")}
        </Link>
      </div>

      {second && (
        <section className="mt-8 rounded-2xl border p-4">
          <p className="text-muted-foreground text-xs font-bold tracking-wide uppercase">
            {t("Also a good fit")}
          </p>
          <h2 className="font-display mt-1 text-lg font-bold">
            {card(second.slug).name}
          </h2>
          {second.reasons[0] && (
            <p className="text-muted-foreground mt-1 text-base">
              {t(second.reasons[0])}
            </p>
          )}
          <button
            type="button"
            onClick={() => start(second.slug)}
            className="text-primary-ink focus-visible:ring-ring/50 mt-1 -ml-1 inline-flex h-11 items-center gap-1 rounded-full px-1 text-sm font-semibold outline-none focus-visible:ring-[3px]"
          >
            {t("Choose this one instead")}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </section>
      )}

      <HeardFrom />

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4">
        <button
          type="button"
          onClick={onRetake}
          className="text-muted-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          {t("Retake the quiz")}
        </button>
        <Link
          href="/learn/routes"
          className="text-muted-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          {t("See all {n} routes", { n: cards.length })}
        </Link>
      </div>
      <p className="text-muted-foreground mt-4 text-center text-xs">
        {t("A suggestion, not a promise. You can switch routes any time.")}
      </p>
    </div>
  );
}

/**
 * "Where did you hear about us?" Optional, one tap, never blocks the plan.
 * Helps the founder see which channel brings learners during the ads test.
 */
function HeardFrom() {
  const t = useT();
  const journey = useJourney();
  if (!journey || journey.heardFrom !== undefined) return null;
  return (
    <section aria-labelledby="heard" className="mt-8 rounded-2xl border p-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="heard" className="font-semibold">
          {t("Where did you hear about us?")}
        </h2>
        <button
          type="button"
          onClick={() => setHeardFrom(null)}
          className="text-muted-foreground focus-visible:ring-ring/50 -mr-2 inline-flex h-11 items-center rounded-full px-2 text-sm outline-none focus-visible:ring-[3px]"
        >
          {t("Skip")}
        </button>
      </div>
      <p className="text-muted-foreground text-sm">{t("Optional. One tap.")}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {HEARD_FROM.map((h) => (
          <li key={h}>
            <button
              type="button"
              onClick={() => setHeardFrom(h)}
              className="bg-card hover:border-primary/50 focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full border px-4 text-sm font-medium outline-none focus-visible:ring-[3px]"
            >
              {t(h)}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
