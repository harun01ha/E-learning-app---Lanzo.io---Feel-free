import { describe, expect, it } from "vitest";

import { lessonLinks, PLATFORMS } from "./platform-links";

const text = (t: string) => ({
  root: {
    type: "root",
    children: [{ type: "paragraph", children: [{ type: "text", text: t }] }],
  },
});

describe("lessonLinks", () => {
  it("finds the platforms a lesson names, and its own links", () => {
    const links = lessonLinks({
      title: "Open your Shopify store",
      summary: null,
      whyItMatters: null,
      blocks: [
        {
          blockType: "richText",
          body: {
            root: {
              type: "root",
              children: [
                {
                  type: "paragraph",
                  children: [
                    {
                      type: "text",
                      text: "Design the logo in Canva. Make sure it is clear. ",
                    },
                    {
                      type: "link",
                      fields: {
                        url: "https://help.shopify.com/en/manual/domains",
                      },
                      children: [{ type: "text", text: "Shopify domain help" }],
                    },
                    {
                      type: "link",
                      fields: { url: "https://www.youtube.com/watch?v=x" },
                      children: [{ type: "text", text: "a video" }],
                    },
                  ],
                },
              ],
            },
          },
        },
      ] as never,
    });
    expect(links.map((l) => l.name)).toEqual([
      "Shopify",
      "Canva",
      "Shopify domain help",
    ]);
    // "Make sure" is not the Make automation tool; videos have their own card.
    expect(links.some((l) => l.name === "Make")).toBe(false);
  });

  it("does not match a name inside another word", () => {
    const links = lessonLinks({
      title: "x",
      summary: "Everbees and KDPs and Etsy",
      whyItMatters: text("We use eBay.") as never,
      blocks: [],
    });
    expect(links.map((l) => l.name)).toEqual(["Etsy", "eBay"]);
  });

  it("lists only official https sites, once each", () => {
    for (const p of PLATFORMS)
      expect(p.url).toMatch(/^https:\/\/[a-z0-9.-]+\.[a-z]+/);
    expect(new Set(PLATFORMS.map((p) => p.name)).size).toBe(PLATFORMS.length);
  });
});
