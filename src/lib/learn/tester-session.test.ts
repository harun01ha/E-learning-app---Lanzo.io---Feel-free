import { describe, expect, it } from "vitest";

import { linkFingerprint, readSession, sessionValue } from "./tester-session";

const key = "test-secret";

describe("tester session cookie", () => {
  it("reads back the tester it was made for", () => {
    const value = sessionValue(7, "invite-token-abcdefghijklmnop", key);
    expect(readSession(value, key)).toEqual({
      testerId: "7",
      fingerprint: linkFingerprint("invite-token-abcdefghijklmnop"),
    });
  });

  it("rejects a cookie someone changed to another tester", () => {
    const [, fp, sig] = sessionValue(7, "token-one-abcdefghijkl", key).split(
      ".",
    );
    expect(readSession(`8.${fp}.${sig}`, key)).toBeNull();
  });

  it("rejects a cookie signed with another secret, or junk", () => {
    expect(
      readSession(sessionValue(7, "token-one-abcdefghijkl", "other"), key),
    ).toBeNull();
    expect(readSession("nonsense", key)).toBeNull();
    expect(readSession(undefined, key)).toBeNull();
  });

  it("changes the fingerprint when the invite link is replaced", () => {
    expect(linkFingerprint("old-link-abcdefghijklmn")).not.toBe(
      linkFingerprint("new-link-abcdefghijklmn"),
    );
  });
});
