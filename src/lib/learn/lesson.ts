import { cacheLife, cacheTag } from "next/cache";

import type { Lesson } from "@/payload-types";

import type { Locale } from "@/lib/i18n/locales";

import { cms } from "./payload";
import { rankLessons, type SearchDoc, type SearchHit } from "./search";

/** One published lesson with its images, resources and tools filled in. */
export async function loadLesson(
  slug: string,
  locale: Locale = "en",
): Promise<Lesson | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  cacheTag("content");

  const payload = await cms();
  const { docs } = await payload.find({
    collection: "lessons",
    where: { slug: { equals: slug }, _status: { equals: "published" } },
    depth: 1,
    limit: 1,
    locale,
  });
  return docs[0] ?? null;
}

export type { SearchHit };

/** Every published lesson's title, summary and outcome, for search. */
async function searchIndex(locale: Locale): Promise<SearchDoc[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  cacheTag("content");

  const payload = await cms();
  const { docs } = await payload.find({
    collection: "lessons",
    where: { _status: { equals: "published" } },
    select: { title: true, slug: true, summary: true, outcome: true },
    depth: 0,
    pagination: false,
    limit: 0,
    locale,
  });
  return docs.flatMap((d) =>
    d.slug
      ? [
          {
            slug: d.slug,
            title: d.title,
            summary: d.summary ?? "",
            outcome: d.outcome ?? "",
          },
        ]
      : [],
  );
}

/** Lessons matching every word of the query, best matches first. */
export async function searchLessons(
  query: string,
  locale: Locale = "en",
): Promise<SearchHit[]> {
  return rankLessons(await searchIndex(locale), query);
}
