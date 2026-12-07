"use client";

import { ArrowRight, NotebookPen } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { useJourney } from "./journey";
import { readJson } from "./local-store";
import { type LessonWork, SUMMARY_NOTE, WORK_PREFIX } from "./progress";

export type NoteLesson = {
  title: string;
  /** Every route the lesson is in; shared lessons have several. */
  routes: { slug: string; name: string; href: string }[];
  order: number;
};

type Entry = {
  slug: string;
  lesson: NoteLesson | null;
  summary: string;
  /** Notes and links written in the lesson's action steps. */
  other: string[];
};

/** Every lesson's notes saved in this browser, in route order. */
function readNotes(lessons: Record<string, NoteLesson>): Entry[] {
  let keys: string[] = [];
  try {
    keys = Object.keys(localStorage).filter((k) => k.startsWith(WORK_PREFIX));
  } catch {
    return [];
  }
  const out: Entry[] = [];
  for (const key of keys) {
    const slug = key.slice(WORK_PREFIX.length);
    const notes = readJson<LessonWork | null>(key, null)?.notes ?? {};
    const summary = (notes[SUMMARY_NOTE] ?? "").trim();
    const other = Object.entries(notes)
      .filter(([step, text]) => Number(step) !== SUMMARY_NOTE && text?.trim())
      .sort((a, b) => Number(a[0]) - Number(b[0]))
      .map(([, text]) => text.trim());
    if (summary || other.length)
      out.push({ slug, lesson: lessons[slug] ?? null, summary, other });
  }
  return out.sort(
    (a, b) => (a.lesson?.order ?? 1e9) - (b.lesson?.order ?? 1e9),
  );
}

const isLink = (t: string) => /^https?:\/\/\S+$/.test(t);

export function NotesList({
  lessons,
}: {
  lessons: Record<string, NoteLesson>;
}) {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  // A shared lesson opens in the learner's own route when it's one of them.
  const chosen = useJourney()?.chosen;
  const placeOf = (l: NoteLesson) =>
    l.routes.find((r) => r.slug === chosen) ?? l.routes[0];
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser storage once after hydration
    setEntries(readNotes(lessons));
  }, [lessons]);

  if (!entries)
    return <div className="bg-muted mt-6 h-48 animate-pulse rounded-3xl" />;

  if (!entries.length)
    return (
      <div className="bg-card mt-6 space-y-3 rounded-3xl border p-6 text-center">
        <NotebookPen
          className="text-primary-ink mx-auto size-8"
          aria-hidden="true"
        />
        <p className="font-semibold">No notes yet</p>
        <p className="text-muted-foreground text-base leading-relaxed">
          In any lesson, write what you learned in your own words. On a laptop
          the notes sit next to the lesson; on a phone, tap the notebook at the
          top. They all collect here.
        </p>
        <Link
          href="/learn"
          className="text-primary-ink inline-flex min-h-11 items-center gap-1 font-semibold"
        >
          Go to my next lesson
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    );

  return (
    <>
      <p className="text-muted-foreground mt-2 text-sm">
        Kept on this device only. Only you can see them.
      </p>
      <ul className="mt-5 space-y-4">
        {entries.map((e) => (
          <li key={e.slug} className="bg-card rounded-3xl border p-4">
            {e.lesson ? (
              <>
                <p className="text-muted-foreground text-xs font-semibold">
                  {placeOf(e.lesson).name}
                </p>
                <Link
                  href={placeOf(e.lesson).href}
                  className="font-display text-lg leading-snug font-bold underline-offset-2 hover:underline"
                >
                  {e.lesson.title}
                </Link>
              </>
            ) : (
              <p className="font-display text-lg font-bold">{e.slug}</p>
            )}
            {e.summary && (
              <p className="mt-2 text-base leading-relaxed whitespace-pre-line">
                {e.summary}
              </p>
            )}
            {e.other.length > 0 && (
              <ul className="mt-3 space-y-1.5 border-t pt-3">
                {e.other.map((t, i) => (
                  <li key={i} className="text-base leading-relaxed">
                    <span className="text-muted-foreground text-xs font-bold tracking-wide uppercase">
                      Action note ·{" "}
                    </span>
                    {isLink(t) ? (
                      <a
                        href={t}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-ink break-all underline"
                      >
                        {t}
                      </a>
                    ) : (
                      <span className="whitespace-pre-line">{t}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
