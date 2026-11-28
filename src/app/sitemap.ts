import type { MetadataRoute } from "next";

import { showcaseRoutes } from "@/components/preorder/routes";
import { freeLessonHref, freeLessons, loadGuides } from "@/lib/guides/guides";
import { loadAnswers } from "@/lib/answers/answers";
import { siteUrl } from "@/lib/guides/site";

/** The public pages, for search engines and AI assistants. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = siteUrl();
  const page = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" | "yearly" = "monthly",
  ) => ({ url: `${url}${path}`, changeFrequency, priority });
  return [
    page("", 1, "weekly"),
    page("/guides", 0.9, "weekly"),
    ...showcaseRoutes.map((r) => page(`/guides/${r.slug}`, 0.8)),
    page("/about", 0.7),
    page("/pricing", 0.6),
    page("/review", 0.4, "weekly"),
    page("/terms", 0.2, "yearly"),
    page("/refunds", 0.2, "yearly"),
    page("/privacy", 0.2, "yearly"),
    page("/llms.txt", 0.3),
    page("/answers", 0.8, "weekly"),
    ...(await loadAnswers()).map((a) => ({
      url: `${url}/answers/${a.slug}`,
      lastModified: a.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...(await loadGuides()).flatMap((g) =>
      freeLessons(g).map((l) => page(freeLessonHref(g.slug, l.slug), 0.6)),
    ),
  ];
}
