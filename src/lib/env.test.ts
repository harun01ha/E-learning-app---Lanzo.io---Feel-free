import { describe, expect, it } from "vitest";

import { parsePublicEnv, parseServerEnv } from "./env";

describe("parsePublicEnv", () => {
  it("falls back to localhost when the site URL is missing", () => {
    expect(parsePublicEnv({}).NEXT_PUBLIC_SITE_URL).toBe(
      "http://localhost:3000",
    );
  });

  it("accepts a valid site URL", () => {
    expect(
      parsePublicEnv({ NEXT_PUBLIC_SITE_URL: "https://example.com" })
        .NEXT_PUBLIC_SITE_URL,
    ).toBe("https://example.com");
  });

  it("rejects an invalid site URL", () => {
    expect(() =>
      parsePublicEnv({ NEXT_PUBLIC_SITE_URL: "not a url" }),
    ).toThrow();
  });
});

describe("parseServerEnv", () => {
  it("rejects an unknown NODE_ENV", () => {
    expect(() => parseServerEnv({ NODE_ENV: "staging" })).toThrow();
  });
});
