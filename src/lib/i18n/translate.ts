import { DEFAULT_LOCALE, type Locale } from "./locales";
import { de } from "./messages/de";
import { es } from "./messages/es";
import { fr } from "./messages/fr";

/**
 * Screen text is written in English in the code and looked up here by that
 * English text. A sentence with no translation yet stays in English, so a
 * new screen never shows a blank or a code name.
 *
 * Words in braces are filled in: t("Hi {name}", { name: "Ana" }).
 */
export type Vars = Record<string, string | number>;
export type T = (english: string, vars?: Vars) => string;

const MESSAGES: Record<Locale, Readonly<Record<string, string>>> = {
  en: {},
  es,
  fr,
  de,
};

export function fill(text: string, vars?: Vars): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (all, key: string) =>
    key in vars ? String(vars[key]) : all,
  );
}

export function translator(locale: Locale = DEFAULT_LOCALE): T {
  const messages = MESSAGES[locale] ?? {};
  return (english, vars) => fill(messages[english] ?? english, vars);
}

/** Whether a sentence has a translation (for tests and the import report). */
export function hasTranslation(locale: Locale, english: string): boolean {
  return locale === "en" || english in (MESSAGES[locale] ?? {});
}

/** The English "translation": for code that runs before a language is known. */
export const english: T = (text, vars) => fill(text, vars);

/**
 * One or many: plural(t, n, "{n} lesson", "{n} lessons"). Both forms are
 * looked up whole, so each language words them its own way.
 */
export function plural(
  t: T,
  n: number,
  one: string,
  many: string,
  vars?: Vars,
) {
  return t(n === 1 ? one : many, { n, ...vars });
}
