"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Footprints,
  Gift,
  Hammer,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { type NextReward, nextReward, weekStats } from "@/lib/learn/dashboard";
import { coachLine } from "@/lib/learn/coach";
import { suggestGoal } from "@/lib/learn/profile";
import { QUIZ, rankRoutes } from "@/lib/learn/quiz";
import { weeklyQuests, weeklyStreak } from "@/lib/learn/rewards";
import {
  formatDuration,
  lessonHref,
  nextLessonSlug,
  outlineSlugs,
  percentDone,
  startHref,
  totalMinutes,
} from "@/lib/learn/route-math";
import type { PackData, RouteCardData, RouteOutline } from "@/lib/learn/types";
import { isWelcomeBack } from "@/lib/mascot/mascot";
import { cn } from "@/lib/utils";

import { WeekCard } from "./dashboard-cards";
import { feedback } from "./feedback";
import { finishQuiz, saveAnswer, useJourney } from "./journey";
import { type LastLesson, type Progress, useProgress } from "./progress";
import { calm } from "./motion";
import { Medal } from "./medal";
import { RouteArt } from "./route-art";
import { Shark } from "./shark";
import { TodayTodos } from "./todo-list";
import { previousVisitOnce } from "./visits";
import { localDay } from "@/lib/learn/local-day";

/** The last day before today the learner opened the app (this device). */
function usePreviousVisit() {
  const [previous, setPrevious] = useState<string | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the last visit is only known in the browser
    setPrevious(previousVisitOnce());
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
  packs = [],
}: {
  routes: RouteOutline[];
  cards: RouteCardData[];
  setup: RouteOutline | null;
  /** Reward packs, for "Next pack" on Home. */
  packs?: PackData[];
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
  const chosenRoute = routes.find((r) => r.slug === chosen) ?? null;

  // In the middle of the setup: finish it first.
  if (
    setup &&
    setupNext &&
    (last?.route === setup.slug || (chosenCard && !followed.length))
  )
    return (
      <div className="lg:max-w-2xl">
        <Shark moment="match" size="md" className="mt-6" />
        <SetupCard
          setup={setup}
          lessons={setupLessons}
          next={setupNext}
          done={progress.done}
          resume={last?.route === setup.slug ? last : null}
          routeName={chosenCard?.name ?? null}
        />
        <FirstMoves
          found={Boolean(chosenCard || journey.quizDone)}
          setupDone={setupLessons.filter((l) => progress.done[l.slug]).length}
          setupTotal={setupLessons.length}
          routeStarted={false}
        />
        <TodayTodos />
        {chosenRoute && <RoutePath route={chosenRoute} />}
        <Explore />
      </div>
    );

  const main =
    followed.find((r) => r.slug === last?.route) ?? followed[0] ?? null;

  if (!main && chosenCard) {
    const route = routes.find((r) => r.slug === chosenCard.slug);
    const href = route ? startHref(route, setup, progress.done) : null;
    return (
      <div className="lg:max-w-2xl">
        <Shark moment="match" size="md" className="mt-6" />
        <MatchCard card={chosenCard} href={href} />
        <FirstMoves
          found
          setupDone={setupLessons.filter((l) => progress.done[l.slug]).length}
          setupTotal={setupLessons.length}
          routeStarted={false}
        />
        <TodayTodos />
        {route && <RoutePath route={route} />}
        <Explore />
      </div>
    );
  }

  if (!main) return <Welcome cards={cards} answered={journey.answers} />;

  const ordered = [main, ...followed.filter((r) => r.slug !== main.slug)];
  const today = localDay();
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
  const streakWeeks = weeklyStreak(
    progress.done,
    today,
    journey.weeklyGoal,
  ).weeks;
  const back = isWelcomeBack(previousVisit, today);
  const reward = nextReward(main, packs, progress.done, progress.built);
  const coach = coachLine(
    {
      today,
      done: progress.done,
      openActions: Object.keys(progress.open ?? {}).filter(
        (s) => !progress.built[s],
      ).length,
      routes: progress.routes,
      checks: progress.checks ?? {},
      week,
      reward,
    },
    followed,
  );

  return (
    <div className="lg:max-w-2xl">
      <div className="min-w-0">
        {back ? (
          <Shark
            moment="welcome-back"
            seed={today}
            size="md"
            className="mt-6"
          />
        ) : (
          coach && (
            <Shark
              key={coach.id}
              moment="action"
              pose={coach.pose}
              line={coach.line}
              size="md"
              className="mt-6"
            />
          )
        )}
        <RouteCards routes={ordered} progress={progress} last={progress.last} />

        <TodayTodos />

        <WeekCard
          week={week}
          quests={quests}
          streak={streakWeeks}
          suggestion={suggestGoal(progress.done, today, journey.weeklyGoal)}
        />

        <BusinessSoFar progress={progress} />

        {reward && <RewardCard reward={reward} />}

        <Explore />
      </div>
    </div>
  );
}

/**
 * One "Continue building" card per route the learner follows, the latest
 * first. With more than one they sit side by side: swipe to switch route.
 */
function RouteCards({
  routes,
  progress,
  last,
}: {
  routes: RouteOutline[];
  progress: Progress;
  last: LastLesson | null;
}) {
  const many = routes.length > 1;
  const [at, setAt] = useState(0);
  return (
    <section aria-labelledby="continue" className="mt-6">
      <h2 id="continue" className="sr-only">
        Continue building
      </h2>
      <ul
        onScroll={(e) => {
          const el = e.currentTarget;
          const w = el.firstElementChild?.clientWidth ?? el.clientWidth;
          setAt(Math.round(el.scrollLeft / (w + 12)));
        }}
        className={cn(
          many &&
            "-mx-4 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-3 overflow-x-auto px-4 [&::-webkit-scrollbar]:hidden",
        )}
      >
        {routes.map((r) => (
          <li
            key={r.slug}
            className={cn(many && "w-[86%] shrink-0 snap-start")}
          >
            <RouteCard
              route={r}
              progress={progress}
              resume={last && last.route === r.slug ? last : null}
            />
          </li>
        ))}
      </ul>
      {many && (
        <p
          className="text-muted-foreground mt-2 flex items-center justify-center gap-1.5 text-xs"
          aria-hidden="true"
        >
          {routes.map((r, k) => (
            <span
              key={r.slug}
              className={cn(
                "block h-1.5 rounded-full transition-all",
                k === at ? "bg-primary w-4" : "bg-muted-foreground/30 w-1.5",
              )}
            />
          ))}
          <span className="ml-1">Swipe for your other routes</span>
        </p>
      )}
    </section>
  );
}

function RouteCard({
  route,
  progress,
  resume,
}: {
  route: RouteOutline;
  progress: Progress;
  resume: LastLesson | null;
}) {
  const state = routeState(route, progress);
  const target = resume
    ? { slug: resume.lesson, title: resume.title, minutes: resume.minutesLeft }
    : state.next;
  // The phase of the lesson in the big button, so both always agree.
  const targetPhase = target
    ? route.phases.findIndex((p) =>
        p.lessons.some((l) => l.slug === target.slug),
      )
    : -1;
  return (
    <div className={cn(heroCard, "flex h-full flex-col")}>
      <RouteArt slug={route.slug} className="-mx-2 -mt-2 mb-4 h-28" />
      <p className="text-xs font-bold tracking-wide uppercase opacity-85">
        Continue building
      </p>
      <p className="mt-1 text-sm opacity-90">
        {route.name}
        {targetPhase >= 0 &&
          ` · Phase ${targetPhase + 1} of ${route.phases.length}`}
      </p>
      {target ? (
        <>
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
            href={lessonHref(route.slug, target.slug)}
            className={cn(heroButton, "mt-auto")}
          >
            {resume && resume.step > 0 ? "Continue" : "Start lesson"}
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </>
      ) : (
        <p className="font-display mt-1 text-2xl leading-tight font-bold">
          You finished every lesson in {route.name}
        </p>
      )}
    </div>
  );
}

/** The pack or badge the learner is closest to on their main route. */
function RewardCard({ reward }: { reward: NextReward }) {
  return (
    <Link
      href={reward.href}
      className="bg-reward-soft focus-visible:ring-ring/50 mt-4 flex items-center gap-3 rounded-2xl p-4 outline-none focus-visible:ring-[3px]"
    >
      {reward.kind === "pack" ? (
        <span
          aria-hidden="true"
          className="bg-reward text-reward-foreground flex size-12 shrink-0 items-center justify-center rounded-full"
        >
          <Gift className="size-6" />
        </span>
      ) : (
        <Medal
          id={reward.id ?? reward.title}
          earned={false}
          preview
          size={52}
        />
      )}
      <span className="min-w-0 flex-1">
        <span className="text-reward-ink block text-xs font-bold tracking-wide uppercase">
          Next {reward.kind}
        </span>
        <span className="block font-semibold">{reward.title}</span>
        <span className="text-muted-foreground block text-sm leading-snug">
          {reward.left}
        </span>
      </span>
      <ArrowRight
        className="text-muted-foreground size-4 shrink-0"
        aria-hidden="true"
      />
    </Link>
  );
}

/**
 * First visit: two clear ways to start, side by side. 1) The quiz, answered
 * right inside the blue card (no separate screen until the result). 2) Pick
 * a route yourself. How it works comes last.
 */
function Welcome({
  cards,
  answered,
}: {
  cards: RouteCardData[];
  answered: Record<string, string>;
}) {
  const router = useRouter();
  const firstOpen = QUIZ.findIndex((q) => !answered[q.id]);
  const [index, setIndex] = useState<number | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const at = index ?? (firstOpen < 0 ? QUIZ.length - 1 : firstOpen);
  const q = QUIZ[at];
  const last = at === QUIZ.length - 1;
  // After an answer the old buttons disappear, so focus moves to the next
  // question: keyboard users carry on from there and screen readers read it.
  const questionRef = useRef<HTMLParagraphElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    questionRef.current?.focus({ preventScroll: true });
  }, [at]);

  const answer = (option: string) => {
    if (picked) return;
    setPicked(option);
    saveAnswer(q.id, option);
    // Inside the tap, so phones allow the sound.
    feedback(last ? "complete" : "select");
    window.setTimeout(
      () => {
        setPicked(null);
        if (last) {
          finishQuiz();
          router.push("/learn/quiz");
        } else {
          moved.current = true;
          setIndex(at + 1);
        }
      },
      calm() ? 0 : 220,
    );
  };

  return (
    <>
      <Shark moment="welcome" size="md" className="mt-6" />
      <p className="text-muted-foreground mt-6 text-sm font-bold tracking-wide uppercase">
        Two ways to start
      </p>
      <div className={cn(twoColumns, "mt-2")}>
        <section aria-labelledby="quiz" className="min-w-0">
          <div className={heroCard}>
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase opacity-85">
                <span className="bg-primary-foreground text-primary flex size-5 items-center justify-center rounded-full text-[0.7rem]">
                  1
                </span>
                Take the quiz · 2 min
              </p>
              <span className="text-sm tabular-nums opacity-85">
                {at + 1} of {QUIZ.length}
              </span>
            </div>
            <h2 id="quiz" className={heroTitle}>
              Which online business fits you?
            </h2>
            <div
              className="bg-primary-foreground/25 mt-3 h-1.5 overflow-hidden rounded-full"
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuemin={0}
              aria-valuemax={QUIZ.length}
              aria-valuenow={at}
            >
              <div
                className="bg-primary-foreground h-full rounded-full transition-[width] motion-reduce:transition-none"
                style={{ width: `${(100 * at) / QUIZ.length}%` }}
              />
            </div>
            <p
              ref={questionRef}
              tabIndex={-1}
              className="mt-4 text-base font-semibold outline-none"
              id="quiz-q"
            >
              {q.question}
            </p>
            {q.hint && <p className="mt-1 text-sm opacity-85">{q.hint}</p>}
            <ul
              className="mt-3 grid gap-2 sm:grid-cols-2"
              aria-labelledby="quiz-q"
            >
              {q.options.map((o) => {
                const on = (picked ?? answered[q.id]) === o.id;
                return (
                  <li key={o.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => answer(o.id)}
                      className={cn(
                        "tap-box focus-visible:ring-ring/50 flex min-h-12 w-full items-center justify-center rounded-2xl px-3 py-2 text-center text-sm font-semibold outline-none [--tap-shade:color-mix(in_oklch,var(--primary)_60%,black)] focus-visible:ring-[3px]",
                        on
                          ? "bg-primary-soft text-primary-ink ring-primary-foreground ring-2"
                          : "bg-card text-foreground",
                      )}
                    >
                      {o.label}
                    </button>
                  </li>
                );
              })}
            </ul>
            {at > 0 && (
              <button
                type="button"
                onClick={() => {
                  moved.current = true;
                  setIndex(at - 1);
                }}
                className="focus-visible:ring-ring/50 mt-3 -ml-2 inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm font-medium opacity-90 outline-none focus-visible:ring-[3px]"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Previous question
              </button>
            )}
          </div>
        </section>

        <section aria-labelledby="browse" className="mt-6 lg:mt-0">
          <div
            aria-hidden="true"
            className="text-muted-foreground mb-5 flex items-center gap-3 text-sm font-bold uppercase lg:hidden"
          >
            <span className="bg-border h-px flex-1" />
            or
            <span className="bg-border h-px flex-1" />
          </div>
          <h2
            id="browse"
            className="font-display flex items-center gap-2 text-lg font-bold"
          >
            <span className="bg-primary-soft text-primary-ink flex size-6 items-center justify-center rounded-full text-sm">
              2
            </span>
            Pick a route yourself
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Already know what you want? Go straight to its roadmap.
          </p>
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

      <section aria-labelledby="how" className="mt-8">
        <h2 id="how" className="font-display text-lg font-bold">
          How it works
        </h2>
        <ol className="mt-3 space-y-3 lg:grid lg:grid-cols-3 lg:gap-4 lg:space-y-0">
          {[
            {
              Icon: Sparkles,
              title: "Find your business",
              text: "Take the quiz, or pick a route yourself.",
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
    </>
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
        <RouteArt slug={card.slug} className="-mx-2 -mt-2 mb-4 h-28" />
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

/**
 * Before the first route lesson: the three moves that get you going, each
 * ticked as it's done, so day one already shows progress.
 */
function FirstMoves({
  found,
  setupDone,
  setupTotal,
  routeStarted,
}: {
  found: boolean;
  setupDone: number;
  setupTotal: number;
  routeStarted: boolean;
}) {
  const moves = [
    {
      title: "Find your business",
      text: "Quiz done or route picked.",
      done: found,
    },
    {
      title: "Set your limits",
      text: setupTotal
        ? `${setupDone} of ${setupTotal} short setup lessons: money, time, rules.`
        : "Money, time and rules, done once.",
      done: setupTotal > 0 && setupDone >= setupTotal,
    },
    {
      title: "Take your first real step",
      text: "Your first route lesson, with one real action.",
      done: routeStarted,
    },
  ];
  const current = moves.findIndex((m) => !m.done);
  return (
    <section
      aria-labelledby="first-moves"
      className="bg-card mt-4 rounded-3xl border p-5"
    >
      <h2
        id="first-moves"
        className="text-muted-foreground flex items-center gap-2 text-xs font-bold tracking-wide uppercase"
      >
        <span
          aria-hidden="true"
          className="flex size-7 items-center justify-center rounded-lg bg-violet-500 text-white"
        >
          <Footprints className="size-4" />
        </span>
        Your first 3 moves · {moves.filter((m) => m.done).length} of 3
      </h2>
      <ol className="mt-3 space-y-3">
        {moves.map((m, i) => (
          <li key={m.title} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                m.done
                  ? "bg-success text-success-foreground"
                  : i === current
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground",
              )}
            >
              {m.done ? <Check className="size-4" strokeWidth={3} /> : i + 1}
            </span>
            <span className="min-w-0">
              <span
                className={cn(
                  "block font-semibold",
                  m.done && "text-muted-foreground line-through",
                )}
              >
                {m.title}
                <span className="sr-only">
                  {m.done ? " (done)" : i === current ? " (now)" : ""}
                </span>
              </span>
              <span className="text-muted-foreground block text-sm leading-snug">
                {m.text}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

const PATH_SHOWN = 4;

/** The road ahead in the chosen route: each phase and what it gives you. */
function RoutePath({ route }: { route: RouteOutline }) {
  const phases = route.phases.filter((p) => p.lessons.length > 0);
  const [all, setAll] = useState(false);
  if (!phases.length) return null;
  const shown = all ? phases : phases.slice(0, PATH_SHOWN);
  return (
    <section aria-labelledby="route-path" className="mt-8">
      <h2 id="route-path" className="font-display text-lg font-bold">
        Where {route.name} takes you
      </h2>
      <p className="text-muted-foreground mt-1 text-sm">
        {phases.length} phases, from idea to a real business. Each one ends with
        a medal.
      </p>
      <ol className="mt-4">
        {shown.map((p, i) => (
          <li key={p.title} className="relative flex gap-3 pb-5 last:pb-0">
            {i < shown.length - 1 && (
              <span
                aria-hidden="true"
                className="bg-border absolute top-9 bottom-0 left-[1.125rem] w-0.5"
              />
            )}
            <Medal
              id={`${route.slug}:phase-${i + 1}`}
              earned={false}
              preview
              size={36}
            />
            <span className="min-w-0 pt-1">
              <span className="text-muted-foreground block text-xs font-bold tracking-wide uppercase">
                Phase {i + 1}
                {i === 0 && " · you start here"}
              </span>
              <span className="block font-semibold">{p.title}</span>
              {p.outcome && (
                <span className="text-muted-foreground block text-sm leading-snug">
                  {p.outcome}
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>
      {phases.length > shown.length && (
        <button
          type="button"
          onClick={() => setAll(true)}
          className="text-primary-ink focus-visible:ring-ring/50 mt-3 inline-flex h-11 items-center gap-1 rounded-full text-sm font-semibold outline-none focus-visible:ring-[3px]"
        >
          Show all {phases.length} phases
        </button>
      )}
    </section>
  );
}

/** The real things the learner has done, newest first. */
function BusinessSoFar({ progress }: { progress: Progress }) {
  const built = Object.entries(progress.built).sort((a, b) =>
    b[1].day.localeCompare(a[1].day),
  );
  return (
    <section
      aria-labelledby="so-far"
      className="bg-card mt-4 rounded-3xl border p-5"
    >
      <h2
        id="so-far"
        className="text-muted-foreground flex items-center gap-2 text-xs font-bold tracking-wide uppercase"
      >
        <span
          aria-hidden="true"
          className="flex size-7 items-center justify-center rounded-lg bg-orange-500 text-white"
        >
          <Hammer className="size-4" />
        </span>
        Your business so far{built.length ? ` · ${built.length}` : ""}
      </h2>
      {built.length ? (
        <ul className="mt-3 space-y-2">
          {built.slice(0, 3).map(([slug, b]) => (
            <li key={slug} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="bg-success-soft text-success-ink mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full"
              >
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              <span className="leading-snug">{b.outcome || b.title}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground mt-2 text-base leading-snug">
          Your first real result shows up here when you tick a lesson&apos;s
          action.
        </p>
      )}
      <Link
        href="/learn/progress"
        className="text-primary-ink focus-visible:ring-ring/50 mt-2 -ml-1 inline-flex h-11 items-center gap-1 rounded-full px-1 text-sm font-semibold outline-none focus-visible:ring-[3px]"
      >
        See everything you&apos;ve built
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </section>
  );
}

/** Explore used to be a tab: now it lives at the bottom of Home. */
function Explore() {
  return (
    <section aria-labelledby="explore" className="mt-8">
      <h2 id="explore" className="font-display text-lg font-bold">
        Explore
      </h2>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Link
          href="/learn/routes"
          className="bg-card focus-visible:ring-ring/50 flex min-h-20 flex-col justify-between gap-2 rounded-2xl border p-4 outline-none focus-visible:ring-[3px]"
        >
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400 to-indigo-600 text-white"
          >
            <Compass className="size-5" />
          </span>
          <span className="font-semibold">All routes</span>
        </Link>
        <Link
          href="/learn/search"
          className="bg-card focus-visible:ring-ring/50 flex min-h-20 flex-col justify-between gap-2 rounded-2xl border p-4 outline-none focus-visible:ring-[3px]"
        >
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 text-white"
          >
            <Search className="size-5" />
          </span>
          <span className="font-semibold">Search lessons</span>
        </Link>
      </div>
    </section>
  );
}
