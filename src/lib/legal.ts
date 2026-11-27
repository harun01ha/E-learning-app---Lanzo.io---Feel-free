/**
 * Who runs Lanzo, for the Terms, Refunds and Pricing pages. Paddle checks
 * that the Terms name the same person or business as the Paddle account.
 * Harun gave these on 2026-11-27; LEGAL_NAME / SUPPORT_EMAIL in Vercel
 * override them.
 */
export function legalInfo(env: Record<string, string | undefined>) {
  return {
    owner: env.LEGAL_NAME?.trim() || "Harun Hamed",
    email: env.SUPPORT_EMAIL?.trim() || "lanzo.io.app@gmail.com",
    country: env.LEGAL_COUNTRY?.trim() || "the United Arab Emirates",
  };
}
