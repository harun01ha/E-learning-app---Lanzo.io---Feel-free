import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/guides/json-ld";
import {
  FaqList,
  PublicShell,
  StartFree,
} from "@/components/guides/public-shell";
import { showcaseRoutes } from "@/components/preorder/routes";
import { findGuide, freeLessonHref, type Guide } from "@/lib/guides/guides";
import { PLANS } from "@/lib/billing/plans";
import { faqJsonLd, siteUrl } from "@/lib/guides/site";

// Only the nine routes exist; any other address is a 404.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return showcaseRoutes.map((r) => ({ route: r.slug }));
}

const headline = (g: Guide) => `${g.howTo}: a step-by-step plan for beginners`;

export async function generateMetadata({
  params,
}: PageProps<"/guides/[route]">): Promise<Metadata> {
  const { route } = await params;
  const g = await findGuide(route);
  if (!g) return {};
  return {
    title: { absolute: `${headline(g)} | Lanzo` },
    description: g.summary,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: {
      title: headline(g),
      description: g.summary,
      siteName: "Lanzo",
      type: "article",
    },
  };
}

function guideFaqs(g: Guide) {
  const first = g.phases.slice(0, 4).map((p) => p.title.toLowerCase());
  return [
    {
      q: `How do I start ${g.name} as a complete beginner?`,
      a: `Follow one step at a time: ${first.join(", ")}, and so on. Lanzo's ${g.name} route has ${g.phases.length} phases and ${g.lessons} short lessons, and each lesson ends with one real task in your own business.`,
    },
    {
      q: `Can I learn ${g.name} for free?`,
      a: `Yes. The first ${g.freeLessons} lessons of the ${g.name} route are free in Lanzo, with no card and no time limit. Premium (${PLANS.monthly.price} a month or ${PLANS.yearly.price} a year) opens the rest, including running and scaling the business.`,
    },
    {
      q: `How long does the ${g.name} route take?`,
      a: `About ${g.hours} hours of lessons and tasks in total. Most people do a few lessons a week alongside a job; the first real result comes in the very first lesson.`,
    },
  ];
}

export default async function GuidePage({
  params,
}: PageProps<"/guides/[route]">) {
  const { route } = await params;
  const g = await findGuide(route);
  if (!g) notFound();
  const url = siteUrl();
  const faqs = guideFaqs(g);

  return (
    <PublicShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: `${g.name} for beginners`,
          description: g.summary,
          url: `${url}/guides/${g.slug}`,
          inLanguage: "en",
          educationalLevel: "Beginner",
          isAccessibleForFree: true,
          provider: {
            "@type": "Organization",
            name: "Lanzo",
            url,
          },
          offers: [
            {
              "@type": "Offer",
              category: "Free",
              price: "0",
              priceCurrency: "USD",
            },
            {
              "@type": "Offer",
              category: "Subscription",
              price: String(PLANS.monthly.amount),
              priceCurrency: "USD",
            },
          ],
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Online",
            courseWorkload: `PT${Math.max(g.hours, 1)}H`,
          },
          syllabusSections: g.phases.map((p) => ({
            "@type": "Syllabus",
            name: p.title,
            description: p.outcome,
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Lanzo", item: url },
            {
              "@type": "ListItem",
              position: 2,
              name: "Guides",
              item: `${url}/guides`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: g.name,
              item: `${url}/guides/${g.slug}`,
            },
          ],
        }}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
        <Link href="/guides" className="underline-offset-4 hover:underline">
          Guides
        </Link>{" "}
        / {g.track}
      </nav>
      <h1 className="font-display mt-2 text-3xl leading-tight font-bold sm:text-4xl">
        {headline(g)}
      </h1>
      <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
        {g.summary}
      </p>
      <p className="mt-3 text-sm font-medium">
        {g.phases.length} phases · {g.lessons} lessons · about {g.hours} hours ·
        first {g.freeLessons} lessons free
      </p>

      {g.intro.length > 0 && (
        <section className="mt-8 space-y-5">
          {g.intro.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-xl font-bold">{s.title}</h2>
              <p className="mt-1 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </section>
      )}

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">
          The full roadmap, step by step
        </h2>
        <p className="text-muted-foreground mt-1 leading-relaxed">
          Every phase ends with a milestone you can check off. Tap a phase to
          see its lessons. The free lessons are linked: read them here, no
          account needed.
        </p>
        <ol className="mt-4 space-y-3">
          {g.phases.map((p, i) => (
            <li key={`${p.title}-${i}`}>
              <details className="group rounded-2xl border p-4" open={i === 0}>
                <summary className="cursor-pointer list-none">
                  <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                    Phase {i + 1} · {p.lessons.length}{" "}
                    {p.lessons.length === 1 ? "lesson" : "lessons"}
                    {p.free ? " · free" : ""}
                  </span>
                  <h3 className="font-display mt-1 text-lg font-bold">
                    {p.title}
                  </h3>
                  {p.outcome && (
                    <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                      {p.outcome}
                    </p>
                  )}
                </summary>
                <ol className="mt-3 list-decimal space-y-2 pl-5">
                  {p.lessons.map((l) => (
                    <li key={l.slug}>
                      {p.free ? (
                        <Link
                          href={freeLessonHref(g.slug, l.slug)}
                          className="text-primary-ink font-medium underline underline-offset-4"
                        >
                          {l.title}
                        </Link>
                      ) : (
                        <span className="font-medium">{l.title}</span>
                      )}
                      {l.summary && (
                        <span className="text-muted-foreground">
                          {" "}
                          · {l.summary}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
                {p.milestone && (
                  <p className="mt-3 text-sm">
                    <span className="font-semibold">Milestone:</span>{" "}
                    {p.milestone}
                  </p>
                )}
              </details>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Questions</h2>
        <FaqList faqs={faqs} />
      </section>

      <StartFree
        title={`Start ${g.name} free`}
        text="Open the route and do your first real task today. No card, no time limit, works in any browser."
      />

      <p className="text-muted-foreground mt-8 text-sm">
        Other routes:{" "}
        {showcaseRoutes
          .filter((r) => r.slug !== g.slug)
          .map((r, i) => (
            <span key={r.slug}>
              {i > 0 && " · "}
              <Link
                href={`/guides/${r.slug}`}
                className="underline-offset-4 hover:underline"
              >
                {r.name}
              </Link>
            </span>
          ))}
      </p>
    </PublicShell>
  );
}
