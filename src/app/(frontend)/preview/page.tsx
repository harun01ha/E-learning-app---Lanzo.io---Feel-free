import { ArrowRight, Quote } from "lucide-react";
import Link from "next/link";

import { StreakBadge, XpChip } from "@/components/learn/badges";
import {
  currentLesson,
  comingSoon,
  dropshippingCard,
  dropshippingPhases,
  learner,
  phasesToTest,
  routeProgress,
  testimonial,
} from "@/components/learn/preview-data";
import { ProgressBar, ProgressRing } from "@/components/learn/progress";
import { ComingSoonCard, OpenRouteCard } from "@/components/learn/route-cards";
import { StreakNudge } from "@/components/learn/streak-nudge";

export const metadata = { title: "Your routes" };

export default function CatalogPreview() {
  const progress = routeProgress(dropshippingPhases);
  const lessonPercent = Math.round(
    (100 * (currentLesson.minutes - currentLesson.minutesLeft)) /
      currentLesson.minutes,
  );
  const xpPercent = (100 * learner.xp) / learner.xpForNextLevel;

  return (
    <main className="mx-auto w-full max-w-xl px-4 pt-5 pb-16">
      <header className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-muted-foreground text-sm">Welcome back,</p>
            <h1 className="font-display text-2xl font-bold">{learner.name}</h1>
          </div>
          <div className="flex items-center gap-2">
            <StreakBadge
              days={learner.streakDays}
              doneToday={learner.doneToday}
            />
            <XpChip xp={learner.xp} level={learner.level} />
          </div>
        </div>
        <div className="space-y-1.5">
          <ProgressBar
            value={xpPercent}
            label="Progress to next level"
            tone="reward"
          />
          <p className="text-muted-foreground text-xs">
            {learner.xpForNextLevel - learner.xp} XP to level{" "}
            {learner.level + 1}
          </p>
        </div>
      </header>

      <section aria-labelledby="continue" className="mt-6">
        <Link
          href={currentLesson.href}
          className="group bg-primary text-primary-foreground focus-visible:ring-ring/50 block rounded-3xl p-5 outline-none focus-visible:ring-[3px]"
        >
          <div className="flex items-center gap-4">
            <div className="bg-card text-foreground rounded-full p-1">
              <ProgressRing
                value={lessonPercent}
                label="Lesson progress"
                size={60}
              />
            </div>
            <div className="min-w-0">
              <h2
                id="continue"
                className="text-xs font-semibold tracking-wide uppercase opacity-85"
              >
                Continue where you left off
              </h2>
              <p className="font-display mt-1 text-xl leading-tight font-bold">
                {currentLesson.title}
              </p>
              <p className="mt-1 text-sm opacity-85">
                Dropshipping · Phase {currentLesson.phase} · Lesson{" "}
                {currentLesson.number} · {currentLesson.minutesLeft} min left
              </p>
            </div>
          </div>
          <span className="bg-card text-foreground mt-4 flex h-12 items-center justify-center gap-2 rounded-full text-base font-semibold">
            Resume lesson
            <ArrowRight
              className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <p className="mt-3 text-center text-sm opacity-85">
            You&apos;re {phasesToTest(dropshippingPhases)} phases away from
            launching your first test campaign.
          </p>
        </Link>
      </section>

      <div className="mt-4">
        <StreakNudge
          days={learner.streakDays}
          freezes={learner.streakFreezes}
          doneToday={learner.doneToday}
        />
      </div>

      <section aria-labelledby="open-routes" className="mt-8 space-y-3">
        <h2 id="open-routes" className="font-display text-lg font-bold">
          Your route
        </h2>
        <OpenRouteCard
          href="/preview/dropshipping"
          {...dropshippingCard}
          progress={progress.percent}
        />
      </section>

      <figure className="mt-6 rounded-3xl border p-5">
        <Quote className="text-muted-foreground size-5" aria-hidden="true" />
        <blockquote className="mt-2 text-[15px] leading-relaxed">
          {testimonial.quote}
        </blockquote>
        <figcaption className="text-muted-foreground mt-2 text-sm">
          {testimonial.who}
        </figcaption>
      </figure>

      <section aria-labelledby="coming-soon" className="mt-8 space-y-3">
        <div>
          <h2 id="coming-soon" className="font-display text-lg font-bold">
            Coming next
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Vote for the route you want next. Votes help us choose what to write
            first.
          </p>
        </div>
        {comingSoon.map((r) => (
          <ComingSoonCard key={r.slug} route={r} />
        ))}
      </section>
    </main>
  );
}
