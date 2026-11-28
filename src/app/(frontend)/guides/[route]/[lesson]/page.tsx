import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { RichText } from "@/components/app/rich-text";
import { StepBody } from "@/components/app/lesson-parts";
import { JsonLd } from "@/components/guides/json-ld";
import { PublicShell, StartFree } from "@/components/guides/public-shell";
import { showcaseRoutes } from "@/components/preorder/routes";
import { withAffiliateLinks } from "@/lib/learn/affiliate";
import { loadLesson } from "@/lib/learn/lesson";
import { loadAffiliateLinks } from "@/lib/learn/packs";
import { buildSteps, type StepSpec } from "@/lib/learn/steps";
import {
  findGuide,
  freeLessonHref,
  freeLessons,
  loadGuides,
} from "@/lib/guides/guides";
import { siteUrl } from "@/lib/guides/site";

/**
 * A free lesson, readable without an account (Harun, 2026-11-28): the
 * same lesson as in the app, as one plain page. Title and summary come
 * from the lesson files at build time; the body comes from the published
 * lesson, so pictures and edits made in the admin show here too.
 * Premium lessons never have a page here.
 */

type Params = PageProps<"/guides/[route]/[lesson]">["params"];

export async function generateStaticParams() {
  const guides = await loadGuides();
  return guides.flatMap((g) =>
    freeLessons(g).map((l) => ({ route: g.slug, lesson: l.slug })),
  );
}

async function find(params: Params) {
  const { route, lesson } = await params;
  if (!showcaseRoutes.some((r) => r.slug === route)) return null;
  const guide = await findGuide(route);
  if (!guide) return null;
  const list = freeLessons(guide);
  const i = list.findIndex((l) => l.slug === lesson);
  if (i < 0) return null;
  return { guide, list, lesson: list[i], prev: list[i - 1], next: list[i + 1] };
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const found = await find(params);
  if (!found) return {};
  const { guide, lesson } = found;
  return {
    title: { absolute: `${lesson.title} · ${guide.name} | Lanzo` },
    description: lesson.summary,
    alternates: { canonical: freeLessonHref(guide.slug, lesson.slug) },
    openGraph: {
      title: lesson.title,
      description: lesson.summary,
      siteName: "Lanzo",
      type: "article",
    },
  };
}

export default async function FreeLessonPage({ params }: { params: Params }) {
  const found = await find(params);
  if (!found) notFound();
  const { guide, list, lesson, prev, next } = found;
  const url = siteUrl();

  return (
    <PublicShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: lesson.title,
          description: lesson.summary,
          url: `${url}${freeLessonHref(guide.slug, lesson.slug)}`,
          inLanguage: "en",
          educationalLevel: "Beginner",
          isAccessibleForFree: true,
          timeRequired: `PT${lesson.minutes}M`,
          isPartOf: {
            "@type": "Course",
            name: `${guide.name} for beginners`,
            url: `${url}/guides/${guide.slug}`,
          },
          provider: { "@type": "Organization", name: "Lanzo", url },
        }}
      />
      <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
        <Link
          href={`/guides/${guide.slug}`}
          className="underline-offset-4 hover:underline"
        >
          {guide.name}
        </Link>{" "}
        · Free lesson {lesson.n} of {list.length}
      </nav>
      <h1 className="font-display mt-2 text-3xl leading-tight font-bold">
        {lesson.title}
      </h1>
      {lesson.summary && (
        <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
          {lesson.summary}
        </p>
      )}
      <p className="text-muted-foreground mt-2 text-sm">
        {lesson.phase} · about {lesson.minutes} min
      </p>

      <Suspense fallback={<BodySkeleton />}>
        <LessonBody slug={lesson.slug} />
      </Suspense>

      <div className="bg-primary-soft mt-10 rounded-3xl p-5">
        <p className="font-display text-lg font-bold">Do it in the app</p>
        <p className="mt-1 leading-relaxed">
          Tick the checklist, save your answers and track your progress through
          the whole route. Free, no card.
        </p>
        <Link
          href={`/learn/routes/${guide.slug}/${lesson.slug}`}
          className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-3 inline-flex h-12 items-center gap-2 rounded-full px-5 font-semibold outline-none focus-visible:ring-[3px]"
        >
          Open this lesson in Lanzo
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <nav aria-label="Lessons" className="mt-8 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            href={freeLessonHref(guide.slug, prev.slug)}
            className="focus-visible:ring-ring/50 rounded-2xl border p-4 outline-none focus-visible:ring-[3px]"
          >
            <span className="text-muted-foreground inline-flex items-center gap-1 text-sm">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Previous
            </span>
            <span className="mt-1 block font-semibold">{prev.title}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next ? (
          <Link
            href={freeLessonHref(guide.slug, next.slug)}
            className="focus-visible:ring-ring/50 rounded-2xl border p-4 text-right outline-none focus-visible:ring-[3px]"
          >
            <span className="text-muted-foreground inline-flex items-center gap-1 text-sm">
              Next
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
            <span className="mt-1 block font-semibold">{next.title}</span>
          </Link>
        ) : null}
      </nav>

      {!next && (
        <StartFree
          title="That's the free part"
          text={`You've read every free lesson of ${guide.name}. The rest of the route, from setup to your first sale and scaling, is in Lanzo Premium.`}
        />
      )}
    </PublicShell>
  );
}

/** The lesson itself, read from the published lesson when someone visits. */
async function LessonBody({ slug }: { slug: string }) {
  await connection();
  // If the lesson can't be loaded right now, the page still works: the
  // title, summary and "open in the app" button are already there.
  const [loaded, affiliates] = await Promise.all([
    loadLesson(slug).catch(() => null),
    loadAffiliateLinks().catch(() => []),
  ]);
  if (!loaded) return null;
  const lesson = withAffiliateLinks(loaded, affiliates);
  const steps = buildSteps(lesson).filter((s) => s.kind !== "intro");
  return (
    <article className="mt-8 space-y-10">
      {lesson.outcome && (
        <p className="border-primary rounded-r-2xl border-l-4 py-1 pl-4 text-lg leading-relaxed">
          <span className="font-semibold">By the end: </span>
          {lesson.outcome}
        </p>
      )}
      {steps.map((s, i) => (
        <Step key={i} step={s} />
      ))}
    </article>
  );
}

function Step({ step }: { step: StepSpec }) {
  switch (step.kind) {
    case "content":
      return (
        <section>
          <h2 className="font-display mb-3 text-2xl font-bold">{step.title}</h2>
          <StepBody parts={step.parts} />
        </section>
      );
    case "checklist":
      return (
        <section>
          <h2 className="font-display mb-3 text-2xl font-bold">{step.title}</h2>
          <ul className="space-y-2">
            {step.items.map((item) => (
              <li key={item} className="flex gap-2 leading-relaxed">
                <Check
                  className="text-primary-ink mt-1 size-4 shrink-0"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </section>
      );
    case "task":
      return (
        <section className="rounded-2xl border p-5">
          <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
            Your task
          </p>
          <h2 className="font-display mt-1 mb-3 text-xl font-bold">
            {step.title}
          </h2>
          <RichText nodes={step.instructions} />
        </section>
      );
    case "check": {
      const right = step.options.find((o) => o.correct);
      return (
        <section className="rounded-2xl border p-5">
          <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
            Quick check
          </p>
          <p className="mt-1 font-semibold">{step.question}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {step.options.map((o) => (
              <li key={o.text}>{o.text}</li>
            ))}
          </ul>
          {right && (
            <details className="mt-3">
              <summary className="text-primary-ink cursor-pointer font-medium">
                Show the answer
              </summary>
              <p className="mt-2 leading-relaxed">
                <span className="font-semibold">{right.text}</span>
                {right.feedback ? `. ${right.feedback}` : ""}
              </p>
            </details>
          )}
        </section>
      );
    }
    default:
      return null;
  }
}

function BodySkeleton() {
  return (
    <div className="mt-8 space-y-3" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-muted h-4 animate-pulse rounded" />
      ))}
    </div>
  );
}
