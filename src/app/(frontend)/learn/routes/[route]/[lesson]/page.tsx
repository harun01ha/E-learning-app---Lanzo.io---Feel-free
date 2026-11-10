import { Clock, Gauge, Target, Wallet } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { StepBody } from "@/components/app/lesson-parts";
import { LessonPlayer, type PlayerStep } from "@/components/app/lesson-player";
import { RichText, rootNodes } from "@/components/app/rich-text";
import { loadCatalog } from "@/lib/learn/catalog";
import { loadLesson } from "@/lib/learn/lesson";
import { lessonHref, lessonsOf } from "@/lib/learn/route-math";
import { buildSteps, type StepSpec } from "@/lib/learn/steps";
import type { Lesson } from "@/payload-types";

export const metadata = { title: "Lesson" };

type Params = PageProps<"/learn/routes/[route]/[lesson]">["params"];

export default function LessonPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <LessonScreen params={params} />
    </Suspense>
  );
}

async function LessonScreen({ params }: { params: Params }) {
  const { route: routeSlug, lesson: slug } = await params;
  return (
    <Gate next={`/learn/routes/${routeSlug}/${slug}`}>
      {async () => {
        const [{ routes }, lesson] = await Promise.all([
          loadCatalog(),
          loadLesson(slug),
        ]);
        const route = routes.find((r) => r.slug === routeSlug);
        const all = route ? lessonsOf(route) : [];
        const i = all.findIndex((l) => l.slug === slug);
        if (!route || !lesson || i < 0) notFound();
        const place = all[i];
        const next = all[i + 1];

        return (
          <LessonPlayer
            route={{ slug: route.slug, name: route.name }}
            lesson={{
              slug,
              title: lesson.title,
              n: place.n,
              total: all.length,
            }}
            phaseLabel={`Phase ${place.phaseIndex + 1} · ${place.phase.title}`}
            backHref={`/learn/routes/${route.slug}`}
            steps={buildSteps(lesson).map((s) => toPlayerStep(s, lesson))}
            next={
              next
                ? {
                    slug: next.slug,
                    href: lessonHref(route.slug, next.slug),
                    title: next.title,
                    minutes: next.minutes,
                    summary: next.summary,
                  }
                : null
            }
            milestone={place.endsPhase ? place.phase.milestone || null : null}
          />
        );
      }}
    </Gate>
  );
}

function toPlayerStep(s: StepSpec, lesson: Lesson): PlayerStep {
  switch (s.kind) {
    case "intro":
      return { ...s, body: <Intro lesson={lesson} /> };
    case "content":
      return { ...s, body: <StepBody parts={s.parts} /> };
    case "checklist":
      return { ...s };
    case "task":
      return {
        ...s,
        body: (
          <div className="border-primary/40 bg-card space-y-3 rounded-3xl border-2 p-4">
            <p className="text-primary-ink text-xs font-semibold tracking-wide uppercase">
              Your task
            </p>
            <RichText nodes={s.instructions} />
          </div>
        ),
      };
  }
}

const difficultyText = { easy: "Easy", medium: "Medium", hard: "Hard" };

/** Step 1: the lesson in three lines, then why it matters. */
function Intro({ lesson }: { lesson: Lesson }) {
  const why = rootNodes(lesson.whyItMatters);
  const facts = [
    lesson.estMinutes && {
      Icon: Clock,
      label: "Time",
      value: `About ${lesson.estMinutes} min`,
    },
    lesson.difficulty && {
      Icon: Gauge,
      label: "Level",
      value: difficultyText[lesson.difficulty],
    },
    lesson.estCostText && {
      Icon: Wallet,
      label: "Cost",
      value: lesson.estCostText,
    },
  ].filter(Boolean) as { Icon: typeof Clock; label: string; value: string }[];

  return (
    <div className="space-y-5">
      <div className="bg-primary-soft space-y-3 rounded-3xl p-4">
        <p className="text-primary-ink text-xs font-semibold tracking-wide uppercase">
          In short
        </p>
        {lesson.summary && (
          <p className="text-lg leading-relaxed font-medium">
            {lesson.summary}
          </p>
        )}
        {lesson.outcome && (
          <p className="flex items-start gap-2 text-base leading-relaxed">
            <Target
              className="text-primary-ink mt-1 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold">By the end: </strong>
              {lesson.outcome}
            </span>
          </p>
        )}
      </div>
      {facts.length > 0 && (
        <dl className="flex flex-wrap gap-2 text-sm">
          {facts.map(({ Icon, label, value }) => (
            <div
              key={label}
              className="bg-muted inline-flex items-center gap-1.5 rounded-full px-3 py-1.5"
            >
              <Icon className="size-4" aria-hidden="true" />
              <dt className="sr-only">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {why.length > 0 && (
        <section className="space-y-2">
          <h3 className="font-display text-lg font-bold">Why this matters</h3>
          <RichText nodes={why} />
        </section>
      )}
    </div>
  );
}
