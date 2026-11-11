import { describe, expect, it } from "vitest";

import { isComplete, QUIZ, rankRoutes, type QuizAnswers } from "./quiz";

const ALL = [
  "shopify-dropshipping",
  "print-on-demand",
  "amazon-fba",
  "amazon-fbm",
  "ugc-creator",
  "faceless-youtube",
  "amazon-kdp",
  "freelancing",
  "digital-products-ai",
];
const top = (a: QuizAnswers) => rankRoutes(a, ALL)[0].slug;

describe("business quiz", () => {
  it("has unique question and answer ids", () => {
    const ids = QUIZ.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of QUIZ) {
      const o = q.options.map((x) => x.id);
      expect(new Set(o).size).toBe(o.length);
    }
  });

  it("only scores real routes", () => {
    for (const q of QUIZ)
      for (const o of q.options)
        for (const slug of Object.keys(o.points)) expect(ALL).toContain(slug);
  });

  it("points typical people to the route that fits them", () => {
    expect(
      top({
        money: "none",
        time: "10to20",
        camera: "none",
        enjoy: "video",
        speed: "build",
        products: "digital",
        skill: "no",
        people: "rather-not",
      }),
    ).toBe("faceless-youtube");
    expect(
      top({
        money: "none",
        time: "5to10",
        camera: "face",
        enjoy: "video",
        speed: "soon",
        products: "digital",
        skill: "some",
        people: "fine",
      }),
    ).toBe("ugc-creator");
    expect(
      top({
        money: "none",
        time: "10to20",
        camera: "none",
        enjoy: "help",
        speed: "soon",
        products: "digital",
        skill: "yes",
        people: "fine",
      }),
    ).toBe("freelancing");
    expect(
      top({
        money: "high",
        time: "20plus",
        camera: "none",
        enjoy: "sell",
        speed: "build",
        products: "others",
        skill: "no",
        people: "rather-not",
      }),
    ).toBe("amazon-fba");
    expect(
      top({
        money: "mid",
        time: "10to20",
        camera: "none",
        enjoy: "sell",
        speed: "soon",
        products: "others",
        skill: "no",
        people: "practice",
      }),
    ).toBe("shopify-dropshipping");
    expect(
      top({
        money: "high",
        time: "20plus",
        camera: "none",
        enjoy: "sell",
        speed: "build",
        products: "ship",
        skill: "no",
        people: "practice",
      }),
    ).toBe("amazon-fbm");
    expect(["digital-products-ai", "amazon-kdp", "print-on-demand"]).toContain(
      top({
        money: "low",
        time: "lt5",
        camera: "none",
        enjoy: "make",
        speed: "build",
        products: "digital",
        skill: "some",
        people: "rather-not",
      }),
    );
  });

  it("never suggests stock-heavy routes to someone with almost no money", () => {
    const ranked = rankRoutes(
      {
        money: "none",
        time: "20plus",
        camera: "none",
        enjoy: "sell",
        speed: "build",
        products: "others",
        skill: "no",
        people: "rather-not",
      },
      ALL,
    ).map((r) => r.slug);
    expect(ranked.slice(0, 2)).not.toContain("amazon-fba");
    expect(ranked.slice(0, 2)).not.toContain("amazon-fbm");
  });

  it("explains a match with the answers behind it", () => {
    const [best] = rankRoutes({ camera: "none", products: "digital" }, [
      "faceless-youtube",
    ]);
    expect(best.reasons).toEqual([
      "You never need to show yourself",
      "There's nothing physical to store or ship",
    ]);
  });

  it("ranks only routes that exist and knows when it's complete", () => {
    expect(rankRoutes({}, ["amazon-kdp"]).map((r) => r.slug)).toEqual([
      "amazon-kdp",
    ]);
    expect(isComplete({ money: "none" })).toBe(false);
    expect(
      isComplete(Object.fromEntries(QUIZ.map((q) => [q.id, q.options[0].id]))),
    ).toBe(true);
  });
});
