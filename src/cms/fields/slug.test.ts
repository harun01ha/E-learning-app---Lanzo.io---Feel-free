import { describe, expect, it } from "vitest";

import { slugify } from "./slug";

describe("slugify", () => {
  it("makes a lowercase, dash-separated slug", () => {
    expect(slugify("Create your Shopify account")).toBe(
      "create-your-shopify-account",
    );
  });

  it("removes accents and symbols", () => {
    expect(slugify("¿Qué es el dropshipping? (2026)")).toBe(
      "que-es-el-dropshipping-2026",
    );
  });

  it("caps the length at 80 characters", () => {
    expect(slugify("a".repeat(200))).toHaveLength(80);
  });
});
