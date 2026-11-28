"use client";

import { createContext, type ReactNode, useContext, useMemo } from "react";

import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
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
  const lang = typeof document === "undefined" ? null : document.documentElement.lang;
  return isLocale(lang) ? lang : DEFAULT_LOCALE;
}

/** The translate function: t("English text", { vars }). */
export function useT(): T {
  const locale = useLocale();
  return useMemo(() => translator(locale), [locale]);
}

/** Saves the visitor's language choice for the server to read. */
export function saveLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`;
  document.documentElement.lang = locale;
}
