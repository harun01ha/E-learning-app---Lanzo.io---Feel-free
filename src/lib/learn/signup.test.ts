import { describe, expect, it } from "vitest";

import { makeLimiter, signupAllowed } from "./signup";

const app = "Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 LanzoApp/1.0";
const safari = "Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 Safari/604.1";

describe("open sign-up", () => {
  it("is only inside the iPhone app by default", () => {
    expect(signupAllowed(app, {})).toBe(true);
    expect(signupAllowed(safari, {})).toBe(false);
  });
  it("can be opened to the web or closed", () => {
    expect(signupAllowed(safari, { OPEN_SIGNUP: "on" })).toBe(true);
    expect(signupAllowed(app, { OPEN_SIGNUP: "off" })).toBe(false);
  });
  it("limits new accounts per address", () => {
    const allow = makeLimiter(2, 1000);
    expect(allow("a", 0)).toBe(true);
    expect(allow("a", 1)).toBe(true);
    expect(allow("a", 2)).toBe(false);
    expect(allow("b", 2)).toBe(true);
    expect(allow("a", 1500)).toBe(true);
  });
});
