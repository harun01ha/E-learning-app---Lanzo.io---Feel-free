import { FOUNDING, PLANS } from "@/lib/billing/plans";
import { publicEnv } from "@/lib/env";

/**
 * Plain facts about Lanzo, written once and reused by the public pages,
 * their structured data (JSON-LD) and /llms.txt, so search engines and AI
 * assistants always read the same, true answers.
 *
 * Rules: no income promises, real prices, nothing we can't stand behind.
 */

export const siteUrl = () => publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

export const SITE_NAME = "Lanzo";

export const TAGLINE = "Stop consuming content. Start building.";

export const ONE_LINE =
  "Lanzo is an app that guides complete beginners from zero to launching their first online business, with a short quiz that picks the right business model and a step-by-step roadmap of actionable lessons.";

/** Lanzo's own social profiles, so assistants know they are the same Lanzo. */
export const SOCIAL_PROFILES = [
  "https://www.tiktok.com/@lanzo.io",
  "https://www.instagram.com/lanzo.io",
  "https://www.threads.com/@lanzo.io",
  "https://x.com/lanzo.app",
];

export type Faq = { q: string; a: string };

export const siteFaqs: Faq[] = [
  {
    q: "What is Lanzo?",
    a: `${ONE_LINE} Every lesson ends with a real task, so you build the business while you learn instead of watching more videos.`,
  },
  {
    q: "Who is Lanzo for?",
    a: "Complete beginners who want to start a first online business on the side, with a small budget and a few hours a week, and who are tired of courses that never get them to launch.",
  },
  {
    q: "Which online businesses does Lanzo teach?",
    a: "Nine routes: Shopify dropshipping, print on demand, Amazon FBA, Amazon FBM, Amazon KDP (self-publishing), digital products made with AI, faceless YouTube, UGC creator and freelancing.",
  },
  {
    q: "Is Lanzo free?",
    a: "Yes, to start. The business quiz and the first part of every route, up to its first real milestone, are free with no card and no time limit.",
  },
  {
    q: "How much does Lanzo Premium cost?",
    a: `${PLANS.monthly.price} a month or ${PLANS.yearly.price} a year (${PLANS.yearly.trialDays} days free on yearly). Founding members pay ${FOUNDING.price} a year while spots last. Cancel any time, with a 14-day money-back guarantee.`,
  },
  {
    q: "Does Lanzo promise that I will make money?",
    a: "No. Lanzo shows real costs before you spend anything, sets a budget limit and stop rules before you buy ads, and never makes income promises. Most first businesses earn little at first; the goal is a real launch you understand.",
  },
  {
    q: "How is Lanzo different from YouTube videos or online courses?",
    a: "Each lesson is short and ends with one action you take in your own business, with checklists, worksheets and a roadmap that tracks your progress. It covers the whole path: setup, rules and taxes, first sale, then running and scaling with marketing.",
  },
  {
    q: "Do I need to download anything?",
    a: "No. Lanzo works in the browser on a phone or computer, and on a phone you can add it to your Home Screen so it opens like an app. Your progress is saved to your account.",
  },
  {
    q: "Which countries does Lanzo cover?",
    a: "Lessons are in English, with rules, costs and examples for the United States and the European Union.",
  },
];

/** Structured data for the business and the app, shown on public pages. */
export function organizationJsonLd() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: SITE_NAME,
        url,
        logo: `${url}/brand/lanzo-icon-512.png`,
        description: ONE_LINE,
        slogan: TAGLINE,
        sameAs: SOCIAL_PROFILES,
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        name: SITE_NAME,
        url,
        publisher: { "@id": `${url}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "WebApplication",
        "@id": `${url}/#app`,
        name: SITE_NAME,
        url: `${url}/learn`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any (web browser)",
        description: ONE_LINE,
        publisher: { "@id": `${url}/#organization` },
        offers: [
          {
            "@type": "Offer",
            name: "Free",
            price: "0",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "Premium monthly",
            price: String(PLANS.monthly.amount),
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "Premium yearly",
            price: String(PLANS.yearly.amount),
            priceCurrency: "USD",
          },
        ],
      },
    ],
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
