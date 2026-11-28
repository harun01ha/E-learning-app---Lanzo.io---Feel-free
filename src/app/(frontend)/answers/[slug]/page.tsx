import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/guides/json-ld";
import { PublicShell, StartFree } from "@/components/guides/public-shell";
import { findAnswer, loadAnswers } from "@/lib/answers/answers";
import { Markdown, plain } from "@/lib/answers/markdown";
import { findGuide } from "@/lib/guides/guides";
import { siteUrl } from "@/lib/guides/site";

// Only answers that exist; any other address is a 404.
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  return (await loadAnswers()).map((a) => ({ slug: a.slug }));
}

const dateText = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export async function generateMetadata({
  params,
}: PageProps<"/answers/[slug]">): Promise<Metadata> {
  const a = await findAnswer((await params).slug);
  if (!a) return {};
  return {
    title: { absolute: `${a.question} | Lanzo` },
    description: a.description,
    alternates: { canonical: `/answers/${a.slug}` },
    openGraph: {
      title: a.question,
      description: a.description,
      siteName: "Lanzo",
      type: "article",
    },
  };
}

export default async function AnswerPage({
  params,
}: PageProps<"/answers/[slug]">) {
  const a = await findAnswer((await params).slug);
  if (!a) notFound();
  const guide = a.route ? await findGuide(a.route) : null;
  const others = (await loadAnswers())
    .filter((x) => x.slug !== a.slug)
    .sort((x, y) => Number(y.topic === a.topic) - Number(x.topic === a.topic))
    .slice(0, 4);
  const url = siteUrl();

  return (
    <PublicShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.question,
          description: a.description,
          url: `${url}/answers/${a.slug}`,
          datePublished: a.published,
          dateModified: a.updated,
          inLanguage: "en",
          author: { "@type": "Organization", name: "Lanzo", url },
          publisher: {
            "@type": "Organization",
            name: "Lanzo",
            url,
            logo: `${url}/brand/lanzo-icon-512.png`,
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: a.question,
              acceptedAnswer: { "@type": "Answer", text: plain(a.short) },
            },
          ],
        }}
      />

      <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
        <Link href="/answers" className="underline-offset-4 hover:underline">
          Answers
        </Link>{" "}
        / {a.topic}
      </nav>
      <h1 className="font-display mt-2 text-3xl leading-tight font-bold">
        {a.question}
      </h1>
      <p className="text-muted-foreground mt-2 text-sm">
        Updated {dateText(a.updated)}
      </p>

      <section
        aria-label="Short answer"
        className="bg-primary-soft mt-6 rounded-3xl p-5"
      >
        <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
          Short answer
        </p>
        <p className="mt-1 text-lg leading-relaxed">{plain(a.short)}</p>
      </section>

      <article className="mt-8">
        <Markdown source={a.body} />
      </article>

      {a.sources.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-lg font-bold">Sources</h2>
          <ul className="text-muted-foreground mt-2 list-disc space-y-1 pl-5 text-sm">
            {a.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-2 text-sm">
            Prices and rules change. Check the official page before you spend.
          </p>
        </section>
      )}

      {guide ? (
        <StartFree
          title={`Start ${guide.name} step by step`}
          text={`Lanzo's ${guide.name} route takes you from zero to launch in short lessons, each ending with one real task. The first ${guide.freeLessons} lessons are free.`}
        />
      ) : (
        <StartFree
          title="Find the business that fits you"
          text="Take the two-minute quiz, get your route and do your first real task today. Free to start, no card."
        />
      )}

      {others.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-lg font-bold">More answers</h2>
          <ul className="mt-2 space-y-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/answers/${o.slug}`}
                  className="text-primary-ink font-medium underline underline-offset-4"
                >
                  {o.question}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </PublicShell>
  );
}
