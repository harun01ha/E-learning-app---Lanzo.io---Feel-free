/**
 * Who may create an account without an invite (OPEN_SIGNUP):
 * - "app" (default): only inside the Lanzo iPhone app, which adds
 *   "LanzoApp/" to its browser name. The website stays invite-only and
 *   points strangers to the pre-order list.
 * - "on": the website too.  - "off": nobody (invite links only).
 */
export function signupAllowed(
  userAgent: string | null,
  env: Record<string, string | undefined>,
) {
  const mode = env.OPEN_SIGNUP ?? "app";
  if (mode === "off") return false;
  if (mode === "on") return true;
  return /\bLanzoApp\//.test(userAgent ?? "");
}

/** At most `limit` new accounts per address per hour (per server copy). */
export function makeLimiter(limit = 8, windowMs = 3_600_000) {
  const hits = new Map<string, number[]>();
  return (key: string, now = Date.now()) => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) hits.clear();
    return true;
  };
}
