"use client";

import {
  ArrowRight,
  CircleCheck,
  Footprints,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { ProgressBar } from "@/components/learn/progress";
import { routeLevel, weekStats } from "@/lib/learn/dashboard";
import { QUIZ, rankRoutes } from "@/lib/learn/quiz";
import { weeklyQuests } from "@/lib/learn/rewards";
import {
  formatDuration,
  lessonHref,
  nextLessonSlug,
  outlineSlugs,
  percentDone,
  startHref,
  totalMinutes,
} from "@/lib/learn/route-math";
import type { RouteCardData, RouteOutline } from "@/lib/learn/types";
import { isWelcomeBack } from "@/lib/mascot/mascot";

import { LevelCard, WeekCard } from "./dashboard-cards";
import { MomentumRow } from "./momentum";
import { saveAnswer, useJourney } from "./journey";
import { type LastLesson, type Progress, useProgress } from "./progress";
import { Shark } from "./shark";

const SEEN_KEY = "obapp:seen";
// Read once per app load, so revisiting Home (or React running effects
// twice in development) doesn't lose the real previous visit.
let previousVisit: string | null | undefined;

/**
 * The day the learner last opened the app before today, then set to today.
 * Only on this device, like the rest of the beta progress.
 */
function usePreviousVisit() {
  const [previous, setPrevious] = useState<string | null>(null);
  useEffect(() => {
    if (previousVisit === undefined) {
      try {
        previousVisit = localStorage.getItem(SEEN_KEY);
        localStorage.setItem(SEEN_KEY, new Date().toISOString().slice(0, 10));
      } catch {
        // Storage blocked: no welcome back, nothing else changes.
        previousVisit = null;
      }
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the last visit is only known in the browser
    setPrevious(previousVisit);
  }, []);
  return previous;
}

/** Laptop: main column on the left, a narrower column on the right. */
const twoColumns =
  "lg:grid lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start lg:gap-x-6 xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-x-8";
const heroCard = "bg-primary text-primary-foreground rounded-3xl p-5 lg:p-8";
const heroTitle =
  "font-display mt-1 text-2xl leading-tight font-bold lg:text-3xl";

const heroButton =
  "bg-card text-foreground focus-visible:ring-ring/50 mt-4 flex h-12 items-center justify-center gap-2 rounded-full text-base font-semibold outline-none focus-visible:ring-[3px] lg:mt-6 lg:inline-flex lg:px-8";

/** Where the learner is in one route: next lesson, phase, counts. */
function routeState(r: RouteOutline, progress: Progress) {
  const slugs = outlineSlugs(r);
  const next = nextLessonSlug(slugs, progress.done);
  return {
    next: r.phases.flatMap((p) => p.lessons).find((l) => l.slug === next),
    done: slugs.filter((s) => progress.done[s]).length,
    total: slugs.length,
    percent: percentDone(slugs, progress.done),
  };
}

/**
 * Home answers one question: what should I do next?
 *
 * - New here: the quiz starts right on this screen (tap an answer to the
 *   first question), with how the app works and the routes underneath.
 * - Quiz done or setup started: the match and the next setup lesson.
 * - Following a route: one big "Continue building" button, where you are,
 *   and the real things you've confirmed.
 */
export function HomeDashboard({
  routes,
  cards,
  setup,
}: {
  routes: RouteOutline[];
  cards: RouteCardData[];
  setup: RouteOutline | null;
}) {
  const progress = useProgress();
  const journey = useJourney();
  const previousVisit = usePreviousVisit();
  if (!progress || !journey)
    return <div className="bg-muted mt-6 h-48 animate-pulse rounded-3xl" />;

  const followed = routes
    .filter((r) => progress.routes[r.slug])
    .sort((a, b) =>
      (progress.routes[b.slug] ?? "").localeCompare(
        progress.routes[a.slug] ?? "",
      ),
    );
  const last = progress.last;
  const setupLessons = setup ? setup.phases.flatMap((p) => p.lessons) : [];
  const setupNext = setupLessons.find((l) => !progress.done[l.slug]);
  const chosen =
    journey.chosen ??
    (journey.quizDone
      ? (rankRoutes(
          journey.answers,
          cards.map((c) => c.slug),
        )[0]?.slug ?? null)
      : null);
  const chosenCard = cards.find((c) => c.slug === chosen) ?? null;

  // In the middle of the setup: finish it first.
  if (
    setup &&
    setupNext &&
    (last?.route === setup.slug || (chosenCard && !followed.length))
  )
    return (
      <SetupCard
        setup={setup}
        lessons={setupLessons}
        next={setupNext}
        done={progress.done}
        resume={last?.route === setup.slug ? last : null}
        routeName={chosenCard?.name ?? null}
      />
    );

  const main =
    followed.find((r) => r.slug === last?.route) ?? followed[0] ?? null;

  if (!main && chosenCard) {
    const route = routes.find((r) => r.slug === chosenCard.slug);
    const href = route ? startHref(route, setup, progress.done) : null;
    return <MatchCard card={chosenCard} href={href} />;
  }

  if (!main) return <Welcome cards={cards} answered={journey.answers} />;

  const state = routeState(main, progress);
  const resume = last && last.route === main.slug ? last : null;
  const target = resume
    ? { slug: resume.lesson, title: resume.title, minutes: resume.minutesLeft }
    : state.next;
  // The phase of the lesson in the big button, so both always agree.
  const targetPhase = target
    ? main.phases.findIndex((p) =>
        p.lessons.some((l) => l.slug === target.slug),
      )
    : -1;
  const built = Object.values(progress.built)
    .sort((a, b) => b.day.localeCompare(a.day))
    .slice(0, 3);
  const others = followed.filter((r) => r.slug !== main.slug);
  const today = new Date().toISOString().slice(0, 10);
  const week = weekStats(progress.done, today, journey.weeklyGoal);
  const quests = weeklyQuests(
    {
      done: progress.done,
      built: progress.built,
      checks: progress.checks ?? {},
      checkDays: progress.checkDays ?? {},
    },
    today,
  );
  const level = routeLevel(main, progress.done);
  const back = isWelcomeBack(previousVisit, today);

  return (
    <div className={twoColumns}>
      <div className="min-w-0">
        {back && (
          <Shark
            moment="welcome-back"
            seed={today}
            size="md"
            className="mt-6"
          />
        )}
        <section aria-labelledby="continue" className="mt-6">
          <div className={heroCard}>
            <h2
              id="continue"
              className="text-xs font-bold tracking-wide uppercase opacity-85"
            >
              Continue building
            </h2>
            {target ? (
              <>
                <p className="mt-1 text-sm opacity-90">{main.name}</p>
                <p className="font-display mt-0.5 text-2xl leading-tight font-bold lg:text-3xl">
                  {target.title}
                </p>
                <p className="mt-1 text-sm opacity-90">
                  About {target.minutes} min
                  {resume && resume.step > 0 && resume.steps
                    ? ` · you stopped at step ${resume.step + 1} of ${resume.steps}`
                    : ""}
                </p>
                <Link
                  href={lessonHref(main.slug, target.slug)}
                  className={heroButton}
                >
                  {resume && resume.step > 0 ? "Continue" : "Start lesson"}
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
              </>
            ) : (
              <p className="font-display mt-1 text-2xl leading-tight font-bold">
                You finished every lesson in {main.name}
              </p>
            )}
          </div>
        </section>

        <QuickTime
          route={main}
          done={progress.done}
          skip={target?.slug ?? null}
          phase={targetPhase}
        />

        {/* Phone: right under the main card. Laptop: in the right column. */}
        <div className="lg:hidden">
          <MomentumRow routes={routes} setup={setup} className="mt-6" />
          <WeekCard week={week} quests={quests} />
          <LevelCard level={level} routeName={main.name} />
        </div>

        <section aria-labelledby="where" className="mt-8">
          <h2 id="where" className="font-display text-lg font-bold">
            Your progress
          </h2>
          <Link
            href={`/learn/routes/${main.slug}`}
            className="focus-visible:ring-ring/50 bg-card mt-3 block space-y-2 rounded-2xl border p-4 outline-none focus-visible:ring-[3px]"
          >
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">{main.name}</span>
              <span className="text-muted-foreground text-sm tabular-nums">
                {state.done} of {state.total} lessons
              </span>
            </span>
            <ProgressBar
              value={state.percent}
              label={`${main.name} progress`}
            />
            {targetPhase >= 0 && (
              <span className="text-muted-foreground flex items-center gap-1 text-sm">
                Phase {targetPhase + 1}: {main.phases[targetPhase].title}
                <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
              </span>
            )}
          </Link>
          {others.length > 0 && (
            <ul className="mt-2 space-y-2">
              {others.map((r) => {
                const o = routeState(r, progress);
                return (
                  <li key={r.slug}>
                    <Link
                      href={`/learn/routes/${r.slug}`}
                      className="focus-visible:ring-ring/50 flex min-h-12 items-center justify-between gap-3 rounded-2xl border px-4 py-2 text-sm outline-none focus-visible:ring-[3px]"
                    >
                      <span className="font-medium">{r.name}</span>
                      <span className="text-muted-foreground tabular-nums">
                        {o.done} of {o.total}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {built.length > 0 && (
          <section aria-labelledby="built" className="mt-8">
            <h2 id="built" className="font-display text-lg font-bold">
              What you&apos;ve built
            </h2>
            <ul className="mt-3 space-y-3">
              {built.map((b) => (
                <li key={b.title} className="flex items-start gap-2.5">
                  <CircleCheck
                    className="text-success-ink mt-0.5 size-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-base leading-snug">{b.outcome}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <aside aria-label="Your week and level" className="hidden lg:block">
        <MomentumRow routes={routes} setup={setup} className="mt-6" />
        <WeekCard week={week} quests={quests} />
        <LevelCard level={level} routeName={main.name} />
      </aside>
    </div>
  );
}

/**
 * "Have 5 minutes?": up to two short lessons still open in the current
 * phase, so a spare moment still moves the learner forward in order.
 */
function QuickTime({
  route,
  done,
  skip,
  phase,
}: {
  route: RouteOutline;
  done: Record<string, string>;
  skip: string | null;
  phase: number;
}) {
  if (phase < 0) return null;
  const short = route.phases[phase].lessons
    .filter((l) => !done[l.slug] && l.slug !== skip && l.minutes <= 10)
    .slice(0, 2);
  if (!short.length) return null;
  return (
    <section aria-labelledby="quick" className="mt-6">
      <h2 id="quick" className="font-display text-lg font-bold">
        Have 5 minutes?
      </h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {short.map((l) => (
          <li key={l.slug}>
            <Link
              href={lessonHref(route.slug, l.slug)}
              className="group bg-card focus-visible:ring-ring/50 flex min-h-14 items-center gap-3 rounded-2xl border px-4 py-3 transition-shadow duration-200 outline-none hover:shadow-md focus-visible:ring-[3px]"
            >
              <span className="bg-primary-soft text-primary-ink flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums">
                {l.minutes}m
              </span>
              <span className="min-w-0 flex-1 leading-snug font-medium">
                {l.title}
              </span>
              <ArrowRight
                className="text-muted-foreground size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** First visit: the quiz starts right here, then how it works, then routes. */
function Welcome({
  cards,
  answered,
}: {
  cards: RouteCardData[];
  answered: Record<string, string>;
}) {
  const router = useRouter();
  const first = QUIZ[0];
  const started = QUIZ.filter((q) => answered[q.id]).length;

  return (
    <div className={twoColumns}>
      <div className="min-w-0">
        <Shark moment="welcome" size="md" className="mt-6" />
        <section aria-labelledby="quiz" className="mt-6">
          <div className={heroCard}>
            <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase opacity-85">
              <Sparkles className="size-4" aria-hidden="true" />
              Find your business · 2 min
            </p>
            <h2 id="quiz" className={heroTitle}>
              Which online business fits you?
            </h2>
            {started > 0 ? (
              <>
                <p className="mt-1 text-base opacity-90">
                  You&apos;ve answered {started} of {QUIZ.length} questions.
                </p>
                <Link href="/learn/quiz" className={heroButton}>
                  Continue the quiz
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
              </>
            ) : (
              <>
                <p className="mt-1 text-base opacity-90">
                  {QUIZ.length} quick questions. You&apos;ll get your best match
                  and why it fits you.
                </p>
                <p className="mt-4 text-base font-semibold" id="q1">
                  {first.question}
                </p>
                <ul
                  className="mt-2 grid grid-cols-2 gap-2"
                  aria-labelledby="q1"
                >
                  {first.options.map((o) => (
                    <li key={o.id}>
                      <button
                        type="button"
                        onClick={() => {
                          saveAnswer(first.id, o.id);
                          router.push("/learn/quiz");
                        }}
                        className="bg-card text-foreground focus-visible:ring-ring/50 flex min-h-12 w-full items-center justify-center rounded-2xl px-3 py-2 text-center text-sm font-semibold outline-none focus-visible:ring-[3px]"
                      >
                        {o.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>

        <section aria-labelledby="how" className="mt-8">
          <h2 id="how" className="font-display text-lg font-bold">
            How it works
          </h2>
          <ol className="mt-3 space-y-3 lg:grid lg:grid-cols-3 lg:gap-4 lg:space-y-0">
            {[
              {
                Icon: Sparkles,
                title: "Find your business",
                text: "The quiz matches you with one of our routes.",
              },
              {
                Icon: ShieldCheck,
                title: "Set your limits",
                text: "4 short setup lessons: money, time and rules. Done once.",
              },
              {
                Icon: Footprints,
                title: "Build it step by step",
                text: "Each lesson ends with one real action you take.",
              },
            ].map(({ Icon, title, text }, i) => (
              <li key={title} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="bg-primary-soft text-primary-ink flex size-10 shrink-0 items-center justify-center rounded-full"
                >
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">
                    <span className="sr-only">Step {i + 1}: </span>
                    {title}
                  </span>
                  <span className="text-muted-foreground block text-base leading-snug">
                    {text}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section aria-labelledby="browse" className="mt-8 lg:mt-6">
        <h2 id="browse" className="font-display text-lg font-bold">
          Or pick a route yourself
        </h2>
        <ul className="mt-3 space-y-2">
          {cards.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/learn/routes/${c.slug}`}
                className="focus-visible:ring-ring/50 bg-card flex min-h-14 items-center gap-3 rounded-2xl border px-4 py-2 outline-none focus-visible:ring-[3px]"
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{c.name}</span>
                  {c.track && (
                    <span className="text-muted-foreground block text-sm">
                      {c.track} · {c.lessons} lessons
                    </span>
                  )}
                </span>
                <ArrowRight
                  className="text-muted-foreground size-4 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/** Quiz done, nothing started yet: the match and one button. */
function MatchCard({
  card,
  href,
}: {
  card: RouteCardData;
  href: string | null;
}) {
  return (
    <section aria-labelledby="match" className="mt-6 lg:max-w-2xl">
      <div className={heroCard}>
        <p className="text-xs font-bold tracking-wide uppercase opacity-85">
          Your route
        </p>
        <h2 id="match" className={heroTitle}>
          {card.name}
        </h2>
        {card.summary && (
          <p className="mt-1 text-base opacity-90">{card.summary}</p>
        )}
        <Link
          href={href ?? `/learn/routes/${card.slug}`}
          className={heroButton}
        >
          Start
          <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-x-2">
        <Link
          href="/learn/quiz"
          className="text-muted-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          See your quiz result
        </Link>
        <Link
          href="/learn/routes"
          className="text-muted-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          All routes
        </Link>
      </div>
    </section>
  );
}

/** Setup started or due: its next lesson, then the chosen route. */
function SetupCard({
  setup,
  lessons,
  next,
  done,
  resume,
  routeName,
}: {
  setup: RouteOutline;
  lessons: { slug: string; title: string; minutes: number }[];
  next: { slug: string; title: string; minutes: number };
  done: Record<string, string>;
  resume: LastLesson | null;
  routeName: string | null;
}) {
  const count = lessons.filter((l) => done[l.slug]).length;
  const target =
    resume && !done[resume.lesson]
      ? {
          slug: resume.lesson,
          title: resume.title,
          minutes: resume.minutesLeft,
        }
      : next;
  const left = lessons.filter((l) => !done[l.slug]);
  return (
    <section aria-labelledby="setup" className="mt-6 lg:max-w-2xl">
      <div className={heroCard}>
        <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase opacity-85">
          <ShieldCheck className="size-4" aria-hidden="true" />
          Before you begin · {count} of {lessons.length} done
        </p>
        <h2 id="setup" className={heroTitle}>
          {target.title}
        </h2>
        <p className="mt-1 text-sm opacity-90">
          About {target.minutes} min
          {left.length > 1 &&
            ` · whole setup: about ${formatDuration(totalMinutes(left))} left`}
        </p>
        {/* On the coloured card a light bar reads better than the usual one. */}
        <div
          role="progressbar"
          aria-label="Setup progress"
          aria-valuenow={Math.round((100 * count) / lessons.length)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-3 h-2 overflow-hidden rounded-full bg-white/25"
        >
          <div
            className="h-full rounded-full bg-white"
            style={{ width: `${Math.max(3, (100 * count) / lessons.length)}%` }}
          />
        </div>
        <Link href={lessonHref(setup.slug, target.slug)} className={heroButton}>
          {resume && resume.step > 0 ? "Continue" : "Start lesson"}
          <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
      </div>
      {routeName && (
        <p className="text-muted-foreground mt-3 text-center text-sm">
          Then you go straight into {routeName}.
        </p>
      )}
    </section>
  );
}
