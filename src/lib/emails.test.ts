import { describe, expect, it, vi } from "vitest";

import { foundingEmail, listEmail, sendQuietly, welcomeEmail } from "./emails";

describe("automatic emails", () => {
  it("confirms a founding spot with its number and price", () => {
    const e = foundingEmail(14);
    expect(e.subject).toBe("Founding spot #14 is yours");
    expect(e.text).toContain("$69.99/year");
    expect(e.html).toContain("Nothing to pay today.");
  });

  it("confirms the free list", () => {
    expect(listEmail().subject).toBe("You're on the Lanzo list");
  });

  it("welcomes by first name, and escapes it", () => {
    expect(welcomeEmail("Ana María López").subject).toBe("Welcome to Lanzo");
    expect(welcomeEmail("Ana López").html).toContain("Welcome to Lanzo, Ana.");
    expect(welcomeEmail("<b>x</b>").html).not.toContain("<b>x</b>");
    expect(welcomeEmail(null).text).toContain("Welcome to Lanzo.");
  });

  it("never throws when the mail server fails", async () => {
    const payload = {
      sendEmail: vi.fn().mockRejectedValue(new Error("down")),
    };
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(
      sendQuietly(payload as never, "a@b.co", listEmail()),
    ).resolves.toBeUndefined();
    log.mockRestore();
  });
});
