import { describe, expect, it } from "vitest";

import {
  attachmentHeader,
  DOWNLOAD_HEADER,
  downloadKey,
  friendlyFileName,
  hasDownloadKey,
} from "./download-key";

describe("pack downloads", () => {
  it("names files after their title", () => {
    expect(
      friendlyFileName(
        "Brand outreach tracker",
        "ugc-brand-outreach-tracker-1.xlsx",
      ),
    ).toBe("Brand outreach tracker.xlsx");
    expect(friendlyFileName("Phone, light: sound?", "ugc-kit-check.PDF")).toBe(
      "Phone, light sound.pdf",
    );
    expect(friendlyFileName("  ", "a.csv")).toBe("Lanzo file.csv");
  });

  it("writes a header that keeps spaces and accents", () => {
    expect(attachmentHeader("Café plan.pdf")).toBe(
      `attachment; filename="Caf plan.pdf"; filename*=UTF-8''Caf%C3%A9%20plan.pdf`,
    );
  });

  it("only accepts the key made from the same secret", () => {
    const ok = new Headers({ [DOWNLOAD_HEADER]: downloadKey("s1") });
    expect(hasDownloadKey(ok, "s1")).toBe(true);
    expect(hasDownloadKey(ok, "s2")).toBe(false);
    expect(hasDownloadKey(new Headers(), "s1")).toBe(false);
  });
});
