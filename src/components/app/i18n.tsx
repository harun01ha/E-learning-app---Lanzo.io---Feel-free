"use client";

import { createContext, type ReactNode, useContext, useMemo } from "react";

import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  INTL_LOCALE,
  isLocale,
  type Locale,
} from "@/lib/i18n/locales";
import { type T, translator } from "@/lib/i18n/translate";

/**
 * The visitor's language for client components. The server reads it from
 * the request and passes it down (see LocaleBoundary), so the first paint
 * is already in the right language.
 */
const LocaleContext = createContext<Locale | null>(null);

export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  const locale = useContext(LocaleContext);
  if (locale) return locale;
  // Outside a provider (error screens): the page's language, set by the
  // settings script in the root layout.
  const lang =
    typeof document === "undefined" ? null : document.documentElement.lang;
  return isLocale(lang) ? lang : DEFAULT_LOCALE;
}

/** The translate function: t("English text", { vars }). */
export function useT(): T {
  const locale = useLocale();
  return useMemo(() => translator(locale), [locale]);
}

/**
 * Saves the visitor's language choice for the server to read, or forgets
 * it (null) so the phone's language decides again.
 */
export function saveLocale(locale: Locale | null) {
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = locale
    ? `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax${secure}`
    : `${LOCALE_COOKIE}=; path=/; max-age=0; samesite=lax${secure}`;
  if (locale) document.documentElement.lang = locale;
}

/** The language picked in Profile, if any (null: the phone's language). */
export function savedLocale(): Locale | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(
    new RegExp(`(?:^|; )${LOCALE_COOKIE}=([a-z]+)`),
  );
  return m && isLocale(m[1]) ? m[1] : null;
}

/**
 * Translated text for server components, which can't call useT: <Tr>Back</Tr>.
 * Words in braces are filled from `vars`; `dates` (ISO strings) are filled in
 * as a short date in the learner's language, like "Dec 3" or "3 déc.".
 */
export function Tr({
  children,
  vars,
  dates,
}: {
  children: string;
  vars?: Record<string, string | number>;
  dates?: Record<string, string>;
}) {
  const t = useT();
  const locale = useLocale();
  const all = { ...vars };
  for (const [k, iso] of Object.entries(dates ?? {}))
    all[k] = new Date(iso).toLocaleDateString(INTL_LOCALE[locale], {
      month: "short",
      day: "numeric",
    });
  return t(children, all);
}

/** A labelled region whose label is translated (for server components). */
export function TrRegion({
  label,
  children,
  ...props
}: {
  label: string;
  children: ReactNode;
} & Omit<React.HTMLAttributes<HTMLDivElement>, "aria-label">) {
  const t = useT();
  return (
    <div role="region" aria-label={t(label)} {...props}>
      {children}
    </div>
  );
}
