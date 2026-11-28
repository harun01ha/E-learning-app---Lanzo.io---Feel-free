import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/guides/json-ld";
import { PublicShell, StartFree } from "@/components/guides/public-shell";
import { loadAnswers, type Answer } from "@/lib/answers/answers";
import { organizationJsonLd, siteUrl } from "@/lib/guides/site";

const description =
  "Straight answers to the questions beginners ask before starting an online business: real costs, which model to pick, how each one pays. No hype, no income promises.";

export const metadata: Metadata = {
  title: "Online business questions, answered",
  description,
  alternates: { canonical: "/answers" },
  openGraph: {
    title: "Online business questions, answered",
    description,
    siteName: "Lanzo",
    type: "website",
  },
};

export default async function AnswersPage() {
  const answers = await loadAnswers();
  const url = siteUrl();
  const topics = new Map<string, Answer[]>([["How to start", []]]);
  for (const a of answers)
    topics.set(a.topic, [...(topics.get(a.topic) ?? []), a]);

  return (
    <PublicShell>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Online business questions, answered",
          itemListElement: answers.map((a, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: a.question,
            url: `${url}/answers/${a.slug}`,
          })),
        }}
      />
      <h1 className="font-display text-3xl leading-tight font-bold sm:text-4xl">
        Online business questions, answered
      </h1>
      <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
        Straight answers to what beginners ask before they start: real costs,
        which business to pick and how each one pays. Every answer is short
        first, with the details underneath.
      </p>

      {[...topics]
        .filter(([, list]) => list.length)
        .map(([topic, list]) => (
          <section key={topic} className="mt-10">
            <h2 className="font-display text-2xl font-bold">{topic}</h2>
            <ul className="mt-3 divide-y border-y">
              {list.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/answers/${a.slug}`}
                    className="focus-visible:ring-ring/50 block py-4 outline-none focus-visible:ring-[3px]"
                  >
                    <span className="font-semibold underline-offset-4 hover:underline">
                      {a.question}
                    </span>
                    <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                      {a.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

      <StartFree
        title="Ready to stop reading and start?"
        text="Take the quiz, get your route and do your first real task today. Free to start, no card."
      />
    </PublicShell>
  );
}
