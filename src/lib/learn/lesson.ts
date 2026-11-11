import { cacheLife, cacheTag } from "next/cache";

import type { Lesson } from "@/payload-types";

import { cms } from "./payload";

/** One published lesson with its images, resources and tools filled in. */
export async function loadLesson(slug: string): Promise<Lesson | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  cacheTag("content");

  const payload = await cms();
  const { docs } = await payload.find({
    collection: "lessons",
    where: { slug: { equals: slug }, _status: { equals: "published" } },
    depth: 1,
    limit: 1,
  });
  return docs[0] ?? null;
}

export type SearchHit = { slug: string; title: string; summary: string };

/** Lessons whose title or summary contains the words, best matches first. */
export async function searchLessons(query: string): Promise<SearchHit[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  cacheTag("content");

  const q = query.trim().slice(0, 80);
  if (q.length < 2) return [];
  const payload = await cms();
  const { docs } = await payload.find({
    collection: "lessons",
    where: {
      _status: { equals: "published" },
      or: [{ title: { like: q } }, { summary: { like: q } }],
    },
    select: { title: true, slug: true, summary: true },
    depth: 0,
    limit: 40,
  });
  const lower = q.toLowerCase();
  return docs
    .filter((d) => d.slug)
    .map((d) => ({ slug: d.slug!, title: d.title, summary: d.summary ?? "" }))
    .sort(
      (a, b) =>
        Number(b.title.toLowerCase().includes(lower)) -
        Number(a.title.toLowerCase().includes(lower)),
    );
}
