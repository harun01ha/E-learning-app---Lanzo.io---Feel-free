import { cookies, headers } from "next/headers";

import { LOCALE_COOKIE, type Locale, pickLocale } from "./locales";
import { type T, translator } from "./translate";

/**
 * The visitor's language, on the server. Reads the request, so it only
 * runs inside a <Suspense> boundary (like the sign-in check).
 */
export async function getLocale(): Promise<Locale> {
  const [jar, list] = await Promise.all([cookies(), headers()]);
  return pickLocale(
    jar.get(LOCALE_COOKIE)?.value,
    list.get("accept-language"),
  );
}

/** The translate function for server components. */
export async function getT(): Promise<T> {
  return translator(await getLocale());
}
