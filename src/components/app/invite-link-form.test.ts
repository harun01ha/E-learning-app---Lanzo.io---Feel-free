import { describe, expect, it } from "vitest";

import { inviteToken } from "./invite-link-form";

describe("pasted invite link", () => {
  const code = "fFcXztmt6GqVumgKmQSIB3XG_abc-123";
  it("finds the code in a full link, with or without spaces or a slash", () => {
    expect(inviteToken(`https://lanzo.io/join/${code}`)).toBe(code);
    expect(inviteToken(`  https://x.vercel.app/join/${code}/ `)).toBe(code);
  });
  it("accepts the code on its own", () => {
    expect(inviteToken(code)).toBe(code);
  });
  it("rejects other text", () => {
    expect(inviteToken("hello")).toBeNull();
    expect(inviteToken("https://lanzo.io/learn")).toBeNull();
  });
});
