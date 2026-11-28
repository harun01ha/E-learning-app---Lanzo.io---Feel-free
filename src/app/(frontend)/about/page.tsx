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
  ONE_LINE,
  TAGLINE,
  faqJsonLd,
  organizationJsonLd,
  siteFaqs,
} from "@/lib/guides/site";

export const metadata: Metadata = {
  title: "What is Lanzo?",
  description: ONE_LINE,
  alternates: { canonical: "/about" },
};

const principles = [
  "Learn by doing: every lesson ends with one real task in your own business.",
  "Real costs first: you see what a route costs before you spend anything.",
  "Stop rules: a budget limit and clear rules before any money goes into ads.",
  "No hype and no income promises.",
  "Honest examples from the United States and the European Union.",
];

export default async function AboutPage() {
  const guides = await loadGuides();
  const lessons = totalLessons(guides);
  return (
    <PublicShell>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={faqJsonLd(siteFaqs)} />

      <h1 className="font-display text-3xl leading-tight font-bold sm:text-4xl">
        What is Lanzo?
      </h1>
      <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
        {ONE_LINE} {TAGLINE}
      </p>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold">How it works</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed">
          <li>
            Take a two-minute quiz about your budget, time and skills. It
            matches you to one of nine business routes.
          </li>
          <li>
            Follow the route&apos;s roadmap: short lessons in order, from your
            first quick win to setup, rules, your first sale, then running and
            scaling with marketing.
          </li>
          <li>
            Do the task at the end of each lesson. Checklists, worksheets and
            toolkits help, and your progress, streak and milestones are saved to
            your account.
          </li>
        </ol>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold">What it teaches</h2>
        <p className="mt-2 leading-relaxed">
          {guides.length} routes and {lessons.toLocaleString("en-US")} lessons:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="font-medium underline-offset-4 hover:underline"
              >
                {g.name}
              </Link>
              : {g.line}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold">What we stand for</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          {principles.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Questions</h2>
        <FaqList faqs={siteFaqs} />
      </section>

      <StartFree
        title="Try it free"
        text="The quiz and the first part of every route are free, with no card and no time limit."
      />
    </PublicShell>
  );
}
