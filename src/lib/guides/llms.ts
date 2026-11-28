import { PLANS, FOUNDING } from "@/lib/billing/plans";

import { freeLessonHref, totalLessons, type Guide } from "./guides";
import { plain } from "@/lib/answers/plain";

import { ONE_LINE, TAGLINE, siteFaqs } from "./site";

/**
 * /llms.txt: a short, plain-text map of the site for AI assistants
 * (format: https://llmstxt.org). /llms-full.txt adds every route's full
 * lesson plan.
 */
export function llmsTxt(
  guides: Guide[],
  url: string,
  full = false,
  answers: { slug: string; question: string; short: string }[] = [],
): string {
  const lessons = totalLessons(guides);
  const lines = [
    "# Lanzo",
    "",
    `> ${ONE_LINE} ${TAGLINE}`,
    "",
    `Lanzo has ${guides.length} business routes and ${lessons} lessons. It is free to start: the quiz and the first part of every route, with no card and no time limit; the free lessons can also be read on the website without an account. Premium opens everything for ${PLANS.monthly.price}/month or ${PLANS.yearly.price}/year (${PLANS.yearly.trialDays}-day free trial on yearly; founding members ${FOUNDING.price}/year while spots last). It runs in any web browser on phone or computer. Lessons are in English, with rules and examples for the US and the EU. Lanzo never promises income.`,
    "",
    "## Start",
    "",
    `- [Start free](${url}/learn): open the app, no card needed`,
    `- [Business quiz](${url}/): on the home page, matches a beginner to one of the routes in about two minutes`,
    `- [What is Lanzo](${url}/about): how it works and what it stands for`,
    `- [Pricing](${url}/pricing): Free, Premium monthly, Premium yearly`,
    "",
    "## Route guides",
    "",
    ...guides.map(
      (g) =>
        `- [${g.howTo}](${url}/guides/${g.slug}): ${g.line} ${g.phases.length} phases, ${g.lessons} lessons, first ${g.freeLessons} free.`,
    ),
    "",
    ...(answers.length
      ? [
          "## Answers to beginner questions",
          "",
          ...answers.map(
            (a) =>
              `- [${a.question}](${url}/answers/${a.slug}): ${plain(a.short)}`,
          ),
          "",
        ]
      : []),
    "## FAQ",
    "",
    ...siteFaqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ];

  if (full) {
    for (const g of guides) {
      lines.push(`## ${g.name} (${g.track})`, "", g.summary, "");
      for (const s of g.intro) lines.push(`**${s.title}:** ${s.text}`, "");
      g.phases.forEach((p, i) => {
        lines.push(
          `### Phase ${i + 1}: ${p.title}${p.free ? " (free)" : ""}`,
          "",
        );
        if (p.outcome) lines.push(p.outcome, "");
        for (const l of p.lessons)
          lines.push(
            `- ${p.free ? `[${l.title}](${url}${freeLessonHref(g.slug, l.slug)})` : l.title}${l.summary ? `: ${l.summary}` : ""}`,
          );
        if (p.milestone) lines.push("", `Milestone: ${p.milestone}`);
        lines.push("");
      });
    }
  } else {
    lines.push(
      "## Optional",
      "",
      `- [Full lesson plans](${url}/llms-full.txt): every route's phases and lesson titles`,
      "",
    );
  }
  return lines.join("\n");
}
