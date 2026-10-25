import { describe, expect, it } from "vitest";

import { sentryOptions } from "./sentry-options";

describe("sentryOptions", () => {
  it("stays off without a DSN", () => {
    expect(sentryOptions(undefined).enabled).toBe(false);
  });

  it("turns on with a DSN and never sends personal data", () => {
    const options = sentryOptions("https://key@o0.ingest.sentry.io/0");
    expect(options.enabled).toBe(true);
    expect(options.sendDefaultPii).toBe(false);
  });
});
