import { describe, expect, it } from "vitest";

import { ago, formatMoney } from "./live-dashboard";

describe("formatMoney", () => {
  it("shows dollars, with cents only when needed", () => {
    expect(formatMoney({ USD: 2999 })).toBe("$29.99");
    expect(formatMoney({ USD: 2500 })).toBe("$25");
    expect(formatMoney({})).toBe("$0");
    expect(formatMoney({ USD: 100, EUR: 250 })).toBe("$1 + €2.50");
  });
});

describe("ago", () => {
  it("says how long ago in plain words", () => {
    const now = Date.parse("2026-11-29T11:00:00Z");
    expect(ago("2026-11-29T10:59:50Z", now)).toBe("just now");
    expect(ago("2026-11-29T10:57:00Z", now)).toBe("3 min ago");
    expect(ago("2026-11-29T08:00:00Z", now)).toBe("3 h ago");
  });
});
