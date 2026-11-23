// Server only: checks the sign-in tokens Apple and Google hand to the app.
import { createRemoteJWKSet, jwtVerify } from "jose";

export type Identity = {
  method: "email" | "apple" | "google";
  /** The account id at Apple or Google (stable, never changes). */
  sub: string | null;
  /** Only set when the provider says the address is verified. */
  email: string | null;
  name: string | null;
};

const apple = createRemoteJWKSet(
  new URL("https://appleid.apple.com/auth/keys"),
);
const google = createRemoteJWKSet(
  new URL("https://www.googleapis.com/oauth2/v3/certs"),
);

const list = (...values: (string | undefined)[]) =>
  values
    .flatMap((v) => (v ?? "").split(","))
    .map((v) => v.trim())
    .filter(Boolean);

/** Apple: the token must be for our app (bundle id, or the web Services ID). */
export async function verifyApple(
  idToken: string,
  env: Record<string, string | undefined>,
): Promise<Identity> {
  const audience = list(env.APPLE_CLIENT_IDS || "io.lanzo.app");
  const { payload } = await jwtVerify(idToken, apple, {
    issuer: "https://appleid.apple.com",
    audience,
  });
  const verified =
    payload.email_verified === true || payload.email_verified === "true";
  return {
    method: "apple",
    sub: String(payload.sub),
    email:
      verified && typeof payload.email === "string"
        ? payload.email.toLowerCase()
        : null,
    name: null,
  };
}

/** Google: the token must be for one of our client ids. */
export async function verifyGoogle(
  idToken: string,
  env: Record<string, string | undefined>,
): Promise<Identity> {
  const audience = list(
    env.NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    env.NEXT_PUBLIC_GOOGLE_IOS_CLIENT_ID,
  );
  if (!audience.length) throw new Error("google-off");
  const { payload } = await jwtVerify(idToken, google, {
    issuer: ["https://accounts.google.com", "accounts.google.com"],
    audience,
  });
  return {
    method: "google",
    sub: String(payload.sub),
    email:
      payload.email_verified === true && typeof payload.email === "string"
        ? payload.email.toLowerCase()
        : null,
    name:
      typeof payload.given_name === "string"
        ? payload.given_name
        : typeof payload.name === "string"
          ? payload.name
          : null,
  };
}
