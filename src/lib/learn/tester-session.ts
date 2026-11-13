// Server only: uses the admin secret, never import this from a client component.
import { createHash, createHmac, timingSafeEqual } from "crypto";

/** The cookie that keeps a beta tester signed in on their phone. */
export const TESTER_COOKIE = "lanzo_tester";
/** Testers stay signed in for a year, or until their link is replaced. */
export const TESTER_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function secret() {
  const value = process.env.PAYLOAD_SECRET;
  if (!value) throw new Error("PAYLOAD_SECRET is not set");
  return value;
}

/** A short fingerprint of the invite link, so a new link signs old phones out. */
export function linkFingerprint(token: string) {
  return createHash("sha256").update(token).digest("base64url").slice(0, 12);
}

function sign(body: string, key: string) {
  return createHmac("sha256", key).update(body).digest("base64url");
}

/** Cookie value: tester id and link fingerprint, signed with the server secret. */
export function sessionValue(
  testerId: string | number,
  token: string,
  key = secret(),
) {
  const body = `${testerId}.${linkFingerprint(token)}`;
  return `${body}.${sign(body, key)}`;
}

/** Reads a cookie value back; null if it was changed or made up. */
export function readSession(
  value: string | undefined,
  key = secret(),
): { testerId: string; fingerprint: string } | null {
  if (!value) return null;
  const parts = value.split(".");
  if (parts.length !== 3) return null;
  const [testerId, fingerprint, signature] = parts;
  const expected = Buffer.from(sign(`${testerId}.${fingerprint}`, key));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given))
    return null;
  return { testerId, fingerprint };
}
