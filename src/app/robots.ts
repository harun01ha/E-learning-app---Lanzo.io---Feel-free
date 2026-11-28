import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/guides/site";

// Private parts of the site: the signed-in app, the admin and our APIs.
const PRIVATE = ["/learn/", "/admin", "/api/", "/pay", "/join", "/preview"];

/**
 * Everyone may read the public pages, including the AI assistants' crawlers
 * (ChatGPT, Claude, Perplexity, Gemini and others), named here so it's
 * clear they are welcome: an assistant can only recommend what it can read.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  const url = siteUrl();
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${url}/sitemap.xml`,
  };
}
