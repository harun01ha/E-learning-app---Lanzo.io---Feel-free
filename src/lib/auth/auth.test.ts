import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/learn/payload", () => ({ cms: vi.fn() }));
vi.mock("@/cms/collections/testers", () => ({ newInviteToken: () => "t" }));

import { identityFields, isSaved, planSignIn } from "./account";
import { hashCode, newCode, sameHash } from "./codes";
import { accountRequired, cleanEmail, signInMethods } from "./methods";

const row = (id: number, extra = {}) => ({
  id,
  active: true,
  email: null,
  appleId: null,
  googleId: null,
  name: null,
  ...extra,
});

describe("planSignIn", () => {
  it("saves onto this phone's account when the identity is new", () => {
    expect(planSignIn(null, row(1))).toEqual({ kind: "attach", id: 1 });
  });
  it("switches to the account that already has this identity", () => {
    expect(planSignIn(row(2), row(1))).toEqual({ kind: "use", id: 2 });
  });
  it("creates a new account when nothing is known", () => {
    expect(planSignIn(null, null)).toEqual({ kind: "create" });
  });
  it("refuses a switched-off account", () => {
    expect(planSignIn(row(2, { active: false }), null)).toEqual({
      kind: "locked",
    });
  });
});

describe("identityFields", () => {
  const now = new Date("2026-11-23T10:00:00Z");
  it("adds the provider id, verified email and name once", () => {
    expect(
      identityFields(
        { method: "google", sub: "g1", email: "a@b.co", name: "Ana" },
        row(1),
        now,
      ),
    ).toEqual({
      googleId: "g1",
      email: "a@b.co",
      name: "Ana",
      lastSignIn: now.toISOString(),
    });
  });
  it("never overwrites what the account already has", () => {
    expect(
      identityFields(
        { method: "apple", sub: "a2", email: "new@b.co", name: "X" },
        row(1, { appleId: "a1", email: "old@b.co", name: "Ana" }),
        now,
      ),
    ).toEqual({ lastSignIn: now.toISOString() });
  });
});

describe("isSaved", () => {
  it("counts saved and invited accounts, not one-tap guests", () => {
    expect(isSaved({ accountSavedAt: "2026-11-23", source: "app" })).toBe(true);
    expect(isSaved({ accountSavedAt: null, source: "invite" })).toBe(true);
    expect(isSaved({ accountSavedAt: null, source: "app" })).toBe(false);
  });
});

describe("email codes", () => {
  it("are 6 digits", () => {
    for (let i = 0; i < 50; i++) expect(newCode()).toMatch(/^\d{6}$/);
  });
  it("match only the same email and code", () => {
    const h = hashCode("a@b.co", "123456", "k");
    expect(sameHash(h, hashCode("a@b.co", "123456", "k"))).toBe(true);
    expect(sameHash(h, hashCode("a@b.co", "123457", "k"))).toBe(false);
    expect(sameHash(h, hashCode("x@b.co", "123456", "k"))).toBe(false);
  });
});

describe("methods", () => {
  it("cleans emails", () => {
    expect(cleanEmail("  Ana@Mail.COM ")).toBe("ana@mail.com");
    expect(cleanEmail("nope")).toBeNull();
    expect(cleanEmail(3)).toBeNull();
  });
  it("turns each method on only when it is set up", () => {
    expect(signInMethods({})).toEqual({
      email: false,
      google: { web: null, ios: null },
      apple: false,
    });
    expect(
      signInMethods({ SMTP_HOST: "smtp.x", NEXT_PUBLIC_APPLE_SIGNIN: "on" }),
    ).toMatchObject({ email: true, apple: true });
  });
  it("requires an account only when a method works", () => {
    expect(accountRequired({})).toBe(false);
    expect(accountRequired({ SMTP_HOST: "smtp.x" })).toBe(true);
    expect(
      accountRequired({ SMTP_HOST: "smtp.x", ACCOUNT_REQUIRED: "off" }),
    ).toBe(false);
  });
});
