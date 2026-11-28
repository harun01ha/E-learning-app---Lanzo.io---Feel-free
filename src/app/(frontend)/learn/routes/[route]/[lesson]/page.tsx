import { Target } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { StepBody } from "@/components/app/lesson-parts";
import {
  LessonPlayer,
  type PlayerStep,
  type RouteStart,
} from "@/components/app/lesson-player";
import { Paywall } from "@/components/app/paywall";
import { SaveAccount } from "@/components/app/save-account";
import { accountRequired, signInMethods } from "@/lib/auth/methods";
import { RichText, rootNodes } from "@/components/app/rich-text";
import { canOpen } from "@/lib/learn/access";
import { getLocale } from "@/lib/i18n/server";
import { type T, translator } from "@/lib/i18n/translate";
import { findRoute, loadCatalog } from "@/lib/learn/catalog";
import { withAffiliateLinks } from "@/lib/learn/affiliate";
import { paywallData } from "@/lib/learn/paywall";
import { appUserId } from "@/lib/billing/revenuecat";
import { webOffer } from "@/lib/billing/web";
import { cms } from "@/lib/learn/payload";
import { loadLesson } from "@/lib/learn/lesson";
import { loadAffiliateLinks, loadPacks } from "@/lib/learn/packs";
import {
  SETUP_SLUG,
  lessonHref,
  lessonsOf,
  phaseLessons,
  totalMinutes,
} from "@/lib/learn/route-math";
import { buildSteps, type StepSpec } from "@/lib/learn/steps";
import { withoutReviewTags } from "@/lib/learn/review-tags";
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
      {async (viewer) => {
        const locale = await getLocale();
        const t = translator(locale);
        const [catalog, loaded, packs, affiliates] = await Promise.all([
          loadCatalog(locale),
          loadLesson(slug, locale),
          loadPacks(locale),
          loadAffiliateLinks(),
        ]);
        // Links to a tool's website go through the founder's referral link
        // when it's switched on in the admin, labelled where shown.
        const lesson = loaded && withAffiliateLinks(loaded, affiliates);
        const pack = packs.find((p) => p.unlockedBy.slug === slug);
        const route = findRoute(catalog, routeSlug);
        const all = route ? lessonsOf(route) : [];
        const i = all.findIndex((l) => l.slug === slug);
        if (!route || !lesson || i < 0) notFound();
        const place = all[i];
        const next = all[i + 1];
        const isSetup = route.slug === SETUP_SLUG;
        const inPhase = phaseLessons(place.phase);
        // A one-tap account must be saved (Apple, Google or email) before
        // the first lesson, so progress is never lost with the phone.
        if (!viewer.saved && accountRequired(process.env))
          return (
            <SaveAccount
              methods={signInMethods(process.env)}
              next={`/learn/routes/${route.slug}/${slug}`}
              backHref={`/learn/routes/${route.slug}`}
            />
          );
        // Premium lessons: the lesson itself is never sent to a free
        // account. They get the paywall, with the trial if it's unused.
        if (!isSetup && !canOpen(viewer.access, place.phase.free))
          return (
            <Paywall
              access={viewer.access}
              data={paywallData(catalog, route, process.env)}
              memberId={viewer.kind === "tester" ? appUserId(viewer.id) : null}
              backHref={`/learn/routes/${route.slug}`}
              web={
                viewer.kind === "tester"
                  ? await webOffer(await cms(), process.env, viewer.email)
                  : null
              }
              saved={viewer.saved}
            />
          );
        // The last setup lesson leads into the first lesson of the chosen
        // route, which only the browser knows.
        const routeStarts =
          isSetup && !next
            ? Object.fromEntries(
                catalog.routes.flatMap((r): [string, RouteStart][] => {
                  const first = lessonsOf(r)[0];
                  return first
                    ? [
                        [
                          r.slug,
                          {
                            route: r.slug,
                            routeName: r.name,
                            slug: first.slug,
                            href: lessonHref(r.slug, first.slug),
                            title: first.title,
                            minutes: first.minutes,
                            summary: first.summary,
                          },
                        ],
                      ]
                    : [];
                }),
              )
            : undefined;

        return (
          <main className="flex flex-1 flex-col">
            <LessonPlayer
              route={{ slug: route.slug, name: route.name }}
              lesson={{
                slug,
                title: lesson.title,
                n: place.n,
                total: all.length,
                outcome: lesson.outcome ?? "",
              }}
              phaseLabel={
                isSetup
                  ? t("Setup · done once, for every route")
                  : t("Phase {n} · {title}", {
                      n: place.phaseIndex + 1,
                      title: place.phase.title,
                    })
              }
              place={
                isSetup
                  ? null
                  : {
                      phaseN: place.phaseIndex + 1,
                      phaseTotal: route.phases.length,
                      phaseTitle: place.phase.title,
                      phaseOutcome: place.phase.outcome,
                      phaseMinutes: totalMinutes(inPhase),
                      lessonN: inPhase.findIndex((l) => l.slug === slug) + 1,
                      lessonTotal: inPhase.length,
                      nextPhase:
                        place.endsPhase && next
                          ? {
                              n: next.phaseIndex + 1,
                              title: next.phase.title,
                              outcome: next.phase.outcome,
                            }
                          : null,
                    }
              }
              backHref={`/learn/routes/${route.slug}`}
              routeStarts={isSetup ? (routeStarts ?? {}) : undefined}
              steps={buildSteps(lesson).map((s) => toPlayerStep(s, lesson, t))}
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
              phase={{
                milestone: place.phase.milestone || null,
                lessons: phaseLessons(place.phase).map((l) => l.slug),
              }}
              unlocks={
                pack ? { title: pack.title, files: pack.items.length } : null
              }
            />
          </main>
        );
      }}
    </Gate>
  );
}

function toPlayerStep(s: StepSpec, lesson: Lesson, t: T): PlayerStep {
  switch (s.kind) {
    case "intro":
      return { ...s, body: <Intro lesson={lesson} t={t} /> };
    case "content": {
      const first = s.parts[0];
      return {
        ...s,
        how:
          first?.kind === "block" &&
          first.block.blockType === "instructionStep",
        body: <StepBody parts={s.parts} />,
      };
    }
    case "checklist":
      return { ...s };
    case "task":
      return {
        ...s,
        body: <RichText nodes={s.instructions} />,
      };
    case "check":
      return {
        kind: "check",
        title: s.title,
        minutes: s.minutes,
        check: { question: s.question, hint: s.hint, options: s.options },
      };
  }
}

const difficultyText = { easy: "Easy", medium: "Medium", hard: "Hard" };

/** Step 1: what you'll do, what you'll have at the end, and why. */
function Intro({ lesson, t }: { lesson: Lesson; t: T }) {
  const why = rootNodes(lesson.whyItMatters);
  const meta = [
    lesson.estMinutes && t("About {n} min", { n: lesson.estMinutes }),
    lesson.difficulty && t(difficultyText[lesson.difficulty]),
    lesson.estCostText &&
      t("Cost: {cost}", { cost: withoutReviewTags(lesson.estCostText) }),
  ].filter(Boolean);

  return (
    <div className="space-y-6">
      {lesson.summary && (
        <p className="text-xl leading-relaxed">{lesson.summary}</p>
      )}
      {lesson.outcome && (
        <div className="bg-primary-soft rounded-2xl p-4">
          <p className="text-primary-ink flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase">
            <Target className="size-4" aria-hidden="true" />
            {t("By the end")}
          </p>
          <p className="mt-1 text-lg leading-relaxed font-medium">
            {lesson.outcome}
          </p>
        </div>
      )}
      {why.length > 0 && (
        <section aria-labelledby="why" className="space-y-1">
          <h2 id="why" className="text-muted-foreground text-sm font-semibold">
            {t("Why this matters")}
          </h2>
          <RichText nodes={why} />
        </section>
      )}
      {meta.length > 0 && (
        <p className="text-muted-foreground text-sm">{meta.join(" · ")}</p>
      )}
    </div>
  );
}
