// Marketing copy for the public home page.
// Final copy comes from the CMS later. Numbers here come from the real course
// in content/ (via the phase list in preview-data); nothing here is invented.

import { dropshippingPhases } from "@/components/learn/preview-data";

export const steps = [
  {
    title: "Find your route",
    body: "A short quiz matches your budget, time and skills to the business models that fit you, with honest costs and risks.",
  },
  {
    title: "Follow a clear roadmap",
    body: "Short, practical lessons tell you exactly what to do next, which tools you need and what each step may cost.",
  },
  {
    title: "Reach a real milestone",
    body: "Every phase ends with something you can point to: a checked supplier, a store that passes its launch checklist, a first test campaign.",
  },
] as const;

/**
 * The whole course as of 14 Nov 2026: 9 routes and 964 lessons, including
 * Part 2 "Run and scale" of every route (counted from content/ by a test in
 * src/cms/import/content.test.ts). Update when routes are added.
 */
export const course = { routes: 9, lessons: 964 } as const;

/** The first open route. Phase titles, lessons and minutes are the real course. */
export const firstRoute = (() => {
  const lessons = dropshippingPhases.reduce((s, p) => s + p.lessons, 0);
  const minutes = dropshippingPhases.reduce((s, p) => s + p.minutes, 0);
  return {
    name: "Shopify dropshipping",
    outcome: "Sell products online without holding stock.",
    difficulty: "Medium",
    phases: dropshippingPhases.map(({ n, title, milestone, lessons }) => ({
      n,
      title,
      milestone,
      lessons,
    })),
    lessons,
    hours: Math.round(minutes / 60),
    // The worked example in lesson 2.5 ("What it costs to start").
    exampleBudget: "about $460",
  };
})();

export const tracks = [
  {
    name: "E-commerce",
    routes: [
      "Shopify dropshipping",
      "Amazon FBA",
      "Amazon FBM",
      "Print on demand",
    ],
  },
  {
    name: "Content creation",
    routes: ["UGC creator", "Faceless YouTube"],
  },
  {
    name: "Digital products",
    routes: ["Amazon KDP", "Digital products with AI"],
  },
  {
    name: "Services",
    routes: ["Freelancing"],
  },
] as const;

export const faqs = [
  {
    q: "Will I make money?",
    a: "We can't promise that, and nobody honest can. A first test may not make a profit, and the course plans for that. What we promise is that you'll know your real costs, set your own stop rules before you spend on ads, and finish with a test you can learn from.",
  },
  {
    q: "How much does it cost to start a dropshipping store?",
    a: `Our worked example in the course comes to ${firstRoute.exampleBudget} for a first test of about three months, including a $300 example ad budget and before business set-up costs. Yours depends on your product, your country and the tools you pick, and the lessons show you how to work it out before you spend anything.`,
  },
  {
    q: "How much time does it take?",
    a: `For Shopify dropshipping, about ${firstRoute.hours} hours of lessons in total, in short steps. Some phases also need waiting time, like samples arriving or two weeks of free videos before you advertise.`,
  },
  {
    q: "Do I need any experience?",
    a: "No. The route starts from zero: what the business model is, what it costs, and the rules where you live. Examples are for the US and the EU.",
  },
  {
    q: "Is it free?",
    a: "You'll be able to start for free. Premium details and the price will be published before sign-up opens.",
  },
  {
    q: "When can I join?",
    a: "Lanzo is in private testing with invited friends. If you have an invite link, open it on your phone, or tap “Open the app” and paste it. Public sign-up opens after testing.",
  },
] as const;
