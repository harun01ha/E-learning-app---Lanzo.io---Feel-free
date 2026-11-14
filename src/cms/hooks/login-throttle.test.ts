import { beforeEach, describe, expect, it } from "vitest";

import {
  allowTry,
  clientAddress,
  LOGIN_TRIES_PER_ADDRESS,
  LOGIN_WINDOW_MS,
  resetLoginTries,
} from "./login-throttle";

describe("login throttle", () => {
  beforeEach(resetLoginTries);

  it("stops one address after a few tries, then lets it back in", () => {
    for (let i = 0; i < LOGIN_TRIES_PER_ADDRESS; i++)
      expect(allowTry("1.1.1.1", 1000)).toBe(true);
    expect(allowTry("1.1.1.1", 2000)).toBe(false);
    // Another address is not affected.
    expect(allowTry("2.2.2.2", 2000)).toBe(true);
    expect(allowTry("1.1.1.1", 1000 + LOGIN_WINDOW_MS)).toBe(true);
  });

  it("reads the first forwarded address", () => {
    expect(
      clientAddress(new Headers({ "x-forwarded-for": "9.9.9.9, 10.0.0.1" })),
    ).toBe("9.9.9.9");
    expect(clientAddress(new Headers())).toBe("unknown");
  });
});
