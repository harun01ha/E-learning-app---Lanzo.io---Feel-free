import { describe, expect, it } from "vitest";

import type { PackData, RouteOutline } from "@/lib/learn/types";

import { packLink } from "./toolkit";

const pack: PackData = {
  slug: "starter-shopify-dropshipping",
  title: "Dropshipping starter pack",
  summary: "",
  route: "shopify-dropshipping",
  unlockedBy: { slug: "quick-win-dropshipping", title: "Quick win" },
  items: [],
};
const route = (slug: string, lessons: string[]): RouteOutline => ({
  slug,
  name: slug,
  phases: [
    {
      title: "Phase",
      outcome: "",
      milestone: "",
      lessons: lessons.map((l) => ({ slug: l, title: l, minutes: 5 })),
    },
  ],
});

describe("packLink", () => {
  it("goes to the lesson inside its own route", () => {
    const routes = [route("shopify-dropshipping", ["quick-win-dropshipping"])];
    expect(packLink(pack, routes)).toEqual({
      href: "/learn/routes/shopify-dropshipping/quick-win-dropshipping",
      label: "Go to the lesson",
    });
  });

  it("finds the lesson in another route when its own doesn't have it", () => {
    const routes = [
      route("shopify-dropshipping", ["d1"]),
      route("other", ["quick-win-dropshipping"]),
    ];
    expect(packLink(pack, routes)?.href).toBe(
      "/learn/routes/other/quick-win-dropshipping",
    );
  });

  it("falls back to the route roadmap instead of a missing page", () => {
    const routes = [route("shopify-dropshipping", ["d1"])];
    expect(packLink(pack, routes)).toEqual({
      href: "/learn/routes/shopify-dropshipping",
      label: "Go to the route",
    });
  });

  it("shows no link when neither the lesson nor the route is published", () => {
    expect(packLink(pack, [route("other", ["x"])])).toBeNull();
  });
});
