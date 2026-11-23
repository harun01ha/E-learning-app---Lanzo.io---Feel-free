/**
 * Which ways of saving an account are switched on. Each one turns itself on
 * when its settings are in Vercel, so a half-set-up method never shows a
 * button that fails (see docs/ios-app.md, "Sign-in").
 */
export type SignInMethods = {
  /** Email with a 6-digit code: needs the SMTP_* settings. */
  email: boolean;
  /** Google: the Web client id (website and token check) and the iOS one. */
  google: { web: string | null; ios: string | null };
  /** Sign in with Apple, iPhone app only. */
  apple: boolean;
};

export function signInMethods(
  env: Record<string, string | undefined>,
): SignInMethods {
  return {
    email: Boolean(env.SMTP_HOST),
    google: {
      web: env.NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID || null,
      ios: env.NEXT_PUBLIC_GOOGLE_IOS_CLIENT_ID || null,
    },
    apple: env.NEXT_PUBLIC_APPLE_SIGNIN === "on",
  };
}

/**
 * Must a new member save their account before starting a lesson? Yes as soon
 * as at least one way to do it works, unless ACCOUNT_REQUIRED=off.
 */
export function accountRequired(env: Record<string, string | undefined>) {
  if (env.ACCOUNT_REQUIRED === "off") return false;
  const m = signInMethods(env);
  return m.email || Boolean(m.google.web) || m.apple;
}

/** A tidy email address, or null if it doesn't look like one. */
export function cleanEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254) return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}
