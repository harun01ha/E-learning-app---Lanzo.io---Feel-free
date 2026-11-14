import { describe, expect, it } from "vitest";

import { isLinkPreview } from "./link-preview";

const ua = (agent: string, extra: Record<string, string> = {}) =>
  new Headers({ "user-agent": agent, ...extra });

describe("link previews", () => {
  it("spots preview apps and robots", () => {
    expect(isLinkPreview(ua("WhatsApp/2.23.20.0 A"))).toBe(true);
    expect(
      isLinkPreview(ua("facebookexternalhit/1.1 Facebot Twitterbot/1.0")),
    ).toBe(true);
    expect(isLinkPreview(ua("TelegramBot (like TwitterBot)"))).toBe(true);
    expect(isLinkPreview(new Headers())).toBe(true);
    expect(
      isLinkPreview(
        ua("Mozilla/5.0 (iPhone) Safari/604.1", { purpose: "prefetch" }),
      ),
    ).toBe(true);
  });

  it("lets real phones through, including WhatsApp's own browser", () => {
    expect(
      isLinkPreview(
        ua(
          "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
        ),
      ),
    ).toBe(false);
    expect(
      isLinkPreview(
        ua(
          "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36",
        ),
      ),
    ).toBe(false);
  });
});
