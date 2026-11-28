"use client";

import {
  ArrowRight,
  Check,
  Footprints,
  Gift,
  Hammer,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { type NextReward, nextReward, weekStats } from "@/lib/learn/dashboard";
import { coachLine } from "@/lib/learn/coach";
import { suggestGoal } from "@/lib/learn/profile";
import { rankRoutes } from "@/lib/learn/quiz";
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
import type { FirstPaint } from "@/lib/learn/first-paint";
import type { PackData, RouteCardData, RouteOutline } from "@/lib/learn/types";
import { isWelcomeBack } from "@/lib/mascot/mascot";
import { cn } from "@/lib/utils";

import { WeekCard } from "./dashboard-cards";
import { useJourney } from "./journey";
import { type LastLesson, type Progress, useProgress } from "./progress";
import { Medal } from "./medal";
import { RouteArt } from "./route-art";
import { Shark, SharkPose } from "./shark";
import { TodayTodos } from "./todo-list";
import { previousVisitOnce } from "./visits";
import { localDay } from "@/lib/learn/local-day";
import { useT } from "@/components/app/i18n";

/** The last day before today the learner opened the app (this device). */
function usePreviousVisit() {
  const [previous, setPrevious] = useState<string | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the last visit is only known in the browser
    setPrevious(previousVisitOnce());
  }, []);
  return previous;
}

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
  first = null,
}: {
  /** The account's saved place, drawn before this phone's copy is read. */
  first?: FirstPaint | null;
  routes: RouteOutline[];
  cards: RouteCardData[];
  setup: RouteOutline | null;
  /** Reward packs, for "Next pack" on Home. */
  packs?: PackData[];
}) {
  const t = useT();
  const progress = useProgress();
  const journey = useJourney();
  const previousVisit = usePreviousVisit();
  if (!progress || !journey)
    return <FirstPaintView first={first} routes={routes} />;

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
      </div>
    );
  }

  if (!main)
    return <Welcome started={Object.keys(journey.answers).length > 0} />;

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
    t,
  );
  const streakWeeks = weeklyStreak(
    progress.done,
    today,
    journey.weeklyGoal,
  ).weeks;
  const back = isWelcomeBack(previousVisit, today);
  const reward = nextReward(main, packs, progress.done, progress.built, t);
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
    t,
  );

  return (
    <div className="lg:max-w-2xl">
      <div className="min-w-0">
        {back ? (
          <Shark
            moment="welcome-back"
            seed={today}
            line={
              journey.why
                ? t(
                    "You're here to: {why}. No catching up, just the next step.",
                    { why: t(journey.why).replace(/[.!]+$/, "") },
                  )
                : undefined
            }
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
      </div>
    </div>
  );
}

/**
 * Before the app's code has read this phone's storage (the first seconds on
 * a slow connection): the real next step from the account's saved copy, or
 * the start screen for someone new. Nothing here depends on today's date,
 * so the server and the phone draw the same thing.
 */
function FirstPaintView({
  first,
  routes,
}: {
  first: FirstPaint | null;
  routes: RouteOutline[];
}) {
  const skeleton = (
    <div className="bg-muted mt-6 h-48 animate-pulse rounded-3xl" />
  );
  if (!first) return skeleton;
  const followed = routes
    .filter((r) => first.routes[r.slug])
    .sort((a, b) =>
      (first.routes[b.slug] ?? "").localeCompare(first.routes[a.slug] ?? ""),
    );
  const main =
    followed.find((r) => r.slug === first.last?.route) ?? followed[0];
  if (main) {
    const progress = {
      done: first.done,
      last: first.last,
      routes: first.routes,
      built: {},
    };
    return (
      <div className="lg:max-w-2xl">
        <div className="mt-6 h-28" aria-hidden="true" />
        <RouteCards
          routes={[main, ...followed.filter((r) => r.slug !== main.slug)]}
          progress={progress}
          last={first.last}
        />
        <div className="bg-muted mt-6 h-40 animate-pulse rounded-3xl" />
      </div>
    );
  }
  if (!first.started && !Object.keys(first.done).length)
    return <Welcome started={false} />;
  return skeleton;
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
  const t = useT();
  const many = routes.length > 1;
  const [at, setAt] = useState(0);
  return (
    <section aria-labelledby="continue" className="mt-6">
      <h2 id="continue" className="sr-only">
        {t("Continue building")}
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
          <span className="ml-1">{t("Swipe for your other routes")}</span>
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
  const t = useT();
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
        {t("Continue building")}
      </p>
      <p className="mt-1 text-sm opacity-90">
        {route.name}
        {targetPhase >= 0 &&
          t(" · Phase {n} of {total}", {
            n: targetPhase + 1,
            total: route.phases.length,
          })}
      </p>
      {target ? (
        <>
          <p className="font-display mt-0.5 text-2xl leading-tight font-bold lg:text-3xl">
            {target.title}
          </p>
          <p className="mt-1 text-sm opacity-90">
            {t("About {n} min", { n: target.minutes })}
            {resume && resume.step > 0 && resume.steps
              ? t(" · you stopped at step {n} of {total}", {
                  n: resume.step + 1,
                  total: resume.steps,
                })
              : target.minutes > 12
                ? t(" · stop any time, your place is saved")
                : ""}
          </p>
          <Link
            href={lessonHref(route.slug, target.slug)}
            className={cn(heroButton, "mt-auto")}
          >
            {resume && resume.step > 0 ? t("Continue") : t("Start lesson")}
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </>
      ) : (
        <p className="font-display mt-1 text-2xl leading-tight font-bold">
          {t("You finished every lesson in {route}", { route: route.name })}
        </p>
      )}
    </div>
  );
}

/** The pack or milestone the learner is closest to on their main route. */
function RewardCard({ reward }: { reward: NextReward }) {
  const t = useT();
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
          {reward.kind === "pack" ? t("Next pack") : t("Next medal")}
        </span>
        <span className="block font-semibold">{t(reward.title)}</span>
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
function Welcome({ started }: { started: boolean }) {
  const t = useT();
  return (
    <>
      <section
        aria-labelledby="start"
        className={cn(heroCard, "mt-5 text-center")}
      >
        <SharkPose pose="hello" size={168} className="mx-auto -mt-1" />
        <h2 id="start" className={cn(heroTitle, "mt-3 text-[1.7rem]")}>
          {t("Find the online business that fits you")}
        </h2>
        <p className="mt-2 text-base opacity-90">
          {t("8 quick taps. About 2 minutes. Then your first step.")}
        </p>
        <Link href="/learn/quiz" className={cn(heroButton, "h-14 text-lg")}>
          {started ? t("Carry on with the quiz") : t("Find my business")}
          <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
      </section>
      <Link
        href="/learn/routes"
        className="bg-card focus-visible:ring-ring/50 mt-3 flex min-h-14 items-center justify-center gap-2 rounded-full border px-5 text-base font-semibold outline-none focus-visible:ring-[3px]"
      >
        {t("I already know what I want")}
      </Link>

      <ol
        aria-label={t("How it works")}
        className="mt-7 space-y-3 lg:grid lg:grid-cols-3 lg:gap-4 lg:space-y-0"
      >
        {[
          {
            Icon: Sparkles,
            title: t("Find your business"),
            text: t(
              "A short quiz picks the route that fits your money and time.",
            ),
          },
          {
            Icon: Footprints,
            title: t("Build it step by step"),
            text: t("Short lessons. Each ends with one real thing you do."),
          },
          {
            Icon: ShieldCheck,
            title: t("Stay safe"),
            text: t(
              "You set your money limit first. No income promises, ever.",
            ),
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
                <span className="sr-only">{t("Step {n}: ", { n: i + 1 })}</span>
                {title}
              </span>
              <span className="text-muted-foreground block text-base leading-snug">
                {text}
              </span>
            </span>
          </li>
        ))}
      </ol>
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
  const t = useT();
  return (
    <section aria-labelledby="match" className="mt-6 lg:max-w-2xl">
      <div className={heroCard}>
        <RouteArt slug={card.slug} className="-mx-2 -mt-2 mb-4 h-28" />
        <p className="text-xs font-bold tracking-wide uppercase opacity-85">
          {t("Your route")}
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
          {t("Start")}
          <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-x-2">
        <Link
          href="/learn/quiz"
          className="text-muted-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          {t("See your quiz result")}
        </Link>
        <Link
          href="/learn/routes"
          className="text-muted-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          {t("All routes")}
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
  const t = useT();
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
          {t("Before you begin · {n} of {total} done", {
            n: count,
            total: lessons.length,
          })}
        </p>
        <h2 id="setup" className={heroTitle}>
          {target.title}
        </h2>
        <p className="mt-1 text-sm opacity-90">
          {t("About {n} min", { n: target.minutes })}
          {left.length > 1 &&
            t(" · whole setup: about {time} left", {
              time: formatDuration(totalMinutes(left), t),
            })}
        </p>
        {/* On the coloured card a light bar reads better than the usual one. */}
        <div
          role="progressbar"
          aria-label={t("Setup progress")}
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
          {resume && resume.step > 0 ? t("Continue") : t("Start lesson")}
          <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
      </div>
      {routeName && (
        <p className="text-muted-foreground mt-3 text-center text-sm">
          {t("Then you go straight into {route}.", { route: routeName })}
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
  const t = useT();
  const moves = [
    {
      title: t("Find your business"),
      text: t("Quiz done or route picked."),
      done: found,
    },
    {
      title: t("Set your limits"),
      text: setupTotal
        ? t("{n} of {total} short setup lessons: money, time, rules.", {
            n: setupDone,
            total: setupTotal,
          })
        : t("Money, time and rules, done once."),
      done: setupTotal > 0 && setupDone >= setupTotal,
    },
    {
      title: t("Take your first real step"),
      text: t("Your first route lesson, with one real action."),
      done: routeStarted,
    },
    // No separate setup any more: the route itself opens with the Quick win.
  ].filter((m) => setupTotal > 0 || m.title !== t("Set your limits"));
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
        {t("Your first {n} moves · {done} of {n}", {
          n: moves.length,
          done: moves.filter((m) => m.done).length,
        })}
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
                  {m.done ? t(" (done)") : i === current ? t(" (now)") : ""}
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
  const t = useT();
  const phases = route.phases.filter((p) => p.lessons.length > 0);
  const [all, setAll] = useState(false);
  if (!phases.length) return null;
  const shown = all ? phases : phases.slice(0, PATH_SHOWN);
  return (
    <section aria-labelledby="route-path" className="mt-8">
      <h2 id="route-path" className="font-display text-lg font-bold">
        {t("Where {route} takes you", { route: route.name })}
      </h2>
      <p className="text-muted-foreground mt-1 text-sm">
        {t(
          "{n} phases, from idea to a real business. Each one ends with a real milestone.",
          { n: phases.length },
        )}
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
                {t("Phase {n}", { n: i + 1 })}
                {i === 0 && t(" · you start here")}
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
          {t("Show all {n} phases", { n: phases.length })}
        </button>
      )}
    </section>
  );
}

/** The real things the learner has done, newest first. */
function BusinessSoFar({ progress }: { progress: Progress }) {
  const t = useT();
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
        {t("Your business so far")}
        {built.length ? ` · ${built.length}` : ""}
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
          {t(
            "Your first real result shows up here when you tick a lesson's action.",
          )}
        </p>
      )}
      <Link
        href="/learn/progress"
        className="text-primary-ink focus-visible:ring-ring/50 mt-2 -ml-1 inline-flex h-11 items-center gap-1 rounded-full px-1 text-sm font-semibold outline-none focus-visible:ring-[3px]"
      >
        {t("See everything you've built")}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
