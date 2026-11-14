import { describe, expect, it } from "vitest";

import { rankLessons, stem, type SearchDoc } from "./search";

const doc = (slug: string, title: string, summary = "", outcome = "") =>
  ({ slug, title, summary, outcome }) satisfies SearchDoc;

const docs = [
  doc("tt", "Ideas from TikTok and catalogues", "Find products on TikTok."),
  doc("ds", "What dropshipping is", "Selling without holding stock."),
  doc("ship", "Shipping times and tracking", "", "Promise honest delivery."),
  doc("cafe", "Café owners as clients", "Pitch local businesses."),
  doc("box", "Choosing boxes", "Packaging for FBA."),
];

describe("lesson search", () => {
  it("stems plurals", () => {
    expect(stem("tiktoks")).toBe("tiktok");
    expect(stem("boxes")).toBe("box");
    expect(stem("categories")).toBe("category");
    expect(stem("glass")).toBe("glass");
  });

  it("finds plurals, word starts, accents and case", () => {
    expect(rankLessons(docs, "tiktoks").map((h) => h.slug)).toEqual(["tt"]);
    expect(rankLessons(docs, "DROPSHIP").map((h) => h.slug)).toEqual(["ds"]);
    expect(rankLessons(docs, "cafe").map((h) => h.slug)).toEqual(["cafe"]);
    expect(rankLessons(docs, "box").map((h) => h.slug)).toEqual(["box"]);
  });

  it("needs every word, and ranks title matches first", () => {
    expect(rankLessons(docs, "tiktok products").map((h) => h.slug)).toEqual([
      "tt",
    ]);
    expect(rankLessons(docs, "tiktok zebra")).toEqual([]);
    const ship = rankLessons(docs, "ship").map((h) => h.slug);
    expect(ship[0]).toBe("ship");
  });

  it("ignores queries that are too short", () => {
    expect(rankLessons(docs, "a")).toEqual([]);
    expect(rankLessons(docs, "  ")).toEqual([]);
  });
});
