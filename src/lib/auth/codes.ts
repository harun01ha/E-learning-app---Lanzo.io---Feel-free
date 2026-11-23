// Server only: uses the server secret.
import { createHmac, randomInt, timingSafeEqual } from "crypto";

/** Codes last 10 minutes and allow 5 wrong tries. */
export const CODE_TTL_MS = 10 * 60_000;
export const CODE_MAX_ATTEMPTS = 5;

/** A random 6-digit code, e.g. "042917". */
export function newCode() {
  return String(randomInt(0, 1_000_000)).padStart(6, "0");
}

/** What we store instead of the code: a keyed fingerprint. */
export function hashCode(email: string, code: string, key: string) {
  return createHmac("sha256", key)
    .update(`${email}:${code}`)
    .digest("base64url");
}

export function sameHash(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** The email that carries the code. Plain text and a simple HTML version. */
export function codeEmail(code: string) {
  return {
    subject: `${code} is your Lanzo code`,
    text: `Your Lanzo sign-in code is ${code}\n\nIt works for 10 minutes. If you didn't ask for it, you can ignore this email.`,
    html: `<div style="font-family:system-ui,sans-serif;max-width:420px;margin:auto;padding:24px;color:#16181a">
<p style="font-size:16px">Your Lanzo sign-in code:</p>
<p style="font-size:34px;font-weight:700;letter-spacing:6px;margin:12px 0">${code}</p>
<p style="font-size:14px;color:#555">It works for 10 minutes. If you didn't ask for it, you can ignore this email.</p>
</div>`,
  };
}
