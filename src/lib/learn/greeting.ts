import { english, type T } from "@/lib/i18n/translate";

/**
 * The Home title: a short hello that fits the moment, so the app feels
 * alive. It changes with the learner's local time, the day, and whether
 * they're new or coming back after a while. The same all day (no flicker
 * between visits on one day).
 */
export function greetingWord(input: {
  /** Local hour, 0-23. */
  hour: number;
  /** Local day of the week, 0 = Sunday. */
  weekday: number;
  /** Local date, YYYY-MM-DD: picks the variant of the day. */
  today: string;
  /** Last visit before today (YYYY-MM-DD), or null on a first visit. */
  previous: string | null;
}): string {
  const { hour, weekday, today, previous } = input;
  if (previous === null) return "Welcome";
  const away = Math.round(
    (Date.parse(today) - Date.parse(previous)) / 86_400_000,
  );
  if (away >= 3) return "Welcome back";
  if (hour < 5) return "Up late";
  const seed = [...today].reduce((n, c) => n + c.charCodeAt(0), 0);
  const day = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ][weekday];
  const options =
    hour < 12
      ? ["Good morning", "Morning", "Hello", `Happy ${day}`]
      : hour < 18
        ? ["Good afternoon", "Hey", "What's up", `Happy ${day}`]
        : ["Good evening", "Hi", "What's up", "Evening"];
  return options[seed % options.length];
}

/** The full title, with the learner's first name when we have it. */
export function greeting(
  word: string,
  name: string | null,
  t: T = english,
) {
  const happy = /^Happy (\w+)$/.exec(word);
  const shown = happy ? t("Happy {day}", { day: t(happy[1]) }) : t(word);
  if (!name) return shown;
  return word === "Up late"
    ? t("Up late, {name}?", { name })
    : t("{greeting}, {name}", { greeting: shown, name });
}
