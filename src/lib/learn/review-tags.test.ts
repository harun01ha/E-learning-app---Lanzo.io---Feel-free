import { describe, expect, it } from "vitest";

import { withoutReviewTags } from "./review-tags";

describe("withoutReviewTags", () => {
  it("removes the [verify] tag wherever it is", () => {
    expect(withoutReviewTags("Free plan; Pro is paid [verify]")).toBe(
      "Free plan; Pro is paid",
    );
    expect(withoutReviewTags("From $39 [Verify] a month")).toBe(
      "From $39 a month",
    );
  });

  it("leaves other text alone", () => {
    expect(withoutReviewTags("Free")).toBe("Free");
  });
});
