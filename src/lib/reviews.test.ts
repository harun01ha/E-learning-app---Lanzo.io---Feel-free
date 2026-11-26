import { describe, expect, it } from "vitest";

import { reviewInput } from "./reviews";

describe("review form", () => {
  it("accepts a request and a username", () => {
    expect(
      reviewInput.parse({
        text: "  A lesson on Etsy pricing ",
        username: "José M.",
      }),
    ).toEqual({ text: "A lesson on Etsy pricing", username: "José M." });
  });

  it("refuses empty text, long text and odd usernames", () => {
    const ok = { text: "Good app", username: "Ana" };
    expect(reviewInput.safeParse({ ...ok, text: " " }).success).toBe(false);
    expect(
      reviewInput.safeParse({ ...ok, text: "x".repeat(501) }).success,
    ).toBe(false);
    expect(reviewInput.safeParse({ ...ok, username: "a" }).success).toBe(false);
    expect(reviewInput.safeParse({ ...ok, username: "<script>" }).success).toBe(
      false,
    );
    expect(
      reviewInput.safeParse({ ...ok, username: "x".repeat(31) }).success,
    ).toBe(false);
  });
});
