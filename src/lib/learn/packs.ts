import { cacheLife, cacheTag } from "next/cache";

import type { Lesson, Media } from "@/payload-types";

import { type AffiliateLink, affiliateLinks } from "./affiliate";
import { cms } from "./payload";
import type { PackData } from "./types";

const isDoc = <T extends object>(v: unknown): v is T =>
  Boolean(v) && typeof v === "object";

/** Every published reward pack with its files, ready for the app. */
export async function loadPacks(): Promise<PackData[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  cacheTag("content");

  const payload = await cms();
  const { docs } = await payload.find({
    collection: "packs",
    where: { _status: { equals: "published" } },
    depth: 1,
    // Only what the app needs from the lesson and the files.
    populate: {
      lessons: { slug: true, title: true, _status: true },
      media: { url: true, filename: true, filesize: true },
    },
    pagination: false,
    limit: 0,
    sort: "createdAt",
  });
  return docs.flatMap((p): PackData[] => {
    const lesson = p.unlockedBy;
    if (!isDoc<Lesson>(lesson) || lesson._status !== "published") return [];
    const items = (p.items ?? []).flatMap((i) => {
      const f = i.file;
      return isDoc<Media>(f) && f.url
        ? [
            {
              title: i.title,
              kind: i.kind,
              description: i.description ?? "",
              url: f.url,
              filename: f.filename ?? i.title,
              size: f.filesize ?? null,
            },
          ]
        : [];
    });
    if (!items.length) return [];
    return [
      {
        slug: p.slug,
        title: p.title,
        summary: p.summary ?? "",
        route: p.route || null,
        unlockedBy: { slug: lesson.slug, title: lesson.title },
        items,
      },
    ];
  });
}

/** The founder's referral links that are switched on in the admin. */
export async function loadAffiliateLinks(): Promise<AffiliateLink[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  cacheTag("content");

  const payload = await cms();
  const { docs } = await payload.find({
    collection: "tools",
    where: { affiliate: { equals: true } },
    depth: 0,
    pagination: false,
    limit: 0,
    select: { url: true, affiliate: true, affiliateUrl: true },
  });
  return affiliateLinks(docs);
}
