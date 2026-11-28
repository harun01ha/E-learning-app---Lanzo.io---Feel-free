import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/guides/json-ld";
import {
  FaqList,
  PublicShell,
  StartFree,
} from "@/components/guides/public-shell";
import { loadGuides, totalLessons } from "@/lib/guides/guides";
import {
  faqJsonLd,
  organizationJsonLd,
  siteFaqs,
  siteUrl,
} from "@/lib/guides/site";

const description =
  "Nine online businesses a beginner can start on the side, each with a free, step-by-step roadmap: Shopify dropshipping, print on demand, Amazon FBA and FBM, Amazon KDP, digital products with AI, faceless YouTube, UGC creator and freelancing.";

export const metadata: Metadata = {
  title: "Online business ideas for beginners: 9 step-by-step guides",
  description,
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Online business ideas for beginners: 9 step-by-step guides",
    description,
    siteName: "Lanzo",
    type: "website",
  },
};

export default async function GuidesPage() {
  const guides = await loadGuides();
  const url = siteUrl();
  const lessons = totalLessons(guides);
  const faqs = siteFaqs.slice(1, 6);

  return (
    <PublicShell>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Online businesses for beginners, with step-by-step roadmaps",
          itemListElement: guides.map((g, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: g.name,
            url: `${url}/guides/${g.slug}`,
          })),
        }}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <h1 className="font-display text-3xl leading-tight font-bold sm:text-4xl">
        Online business ideas for beginners, with a step-by-step plan for each
      </h1>
      <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
        Lanzo teaches nine online businesses you can start from zero, on the
        side, with a small budget. Each one is a route: a roadmap of short
        lessons, {lessons.toLocaleString("en-US")} in total, where every lesson
        ends with one real task. Not sure which fits you? The free{" "}
        <Link href="/" className="text-foreground font-medium underline">
          business quiz
        </Link>{" "}
        matches you to one in two minutes.
      </p>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">The nine routes</h2>
        <ul className="mt-4 space-y-4">
          {guides.map((g) => (
            <li key={g.slug} className="rounded-2xl border p-4">
              <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                {g.track}
              </p>
              <h3 className="font-display mt-1 text-xl font-bold">
                <Link
                  href={`/guides/${g.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {g.howTo}
                </Link>
              </h3>
              <p className="mt-1 leading-relaxed">{g.line}</p>
              <p className="text-muted-foreground mt-2 text-sm">
                {g.phases.length} phases · {g.lessons} lessons · first{" "}
                {g.freeLessons} lessons free
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Questions</h2>
        <FaqList faqs={faqs} />
      </section>

      <StartFree
        title="Start building, not watching"
        text="Take the quiz, pick your route and do your first real task today. Free to start, no card, works in any browser."
      />
    </PublicShell>
  );
}
