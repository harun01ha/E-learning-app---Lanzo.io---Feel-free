/**
 * Affiliate links. A tool (Shopify, Etsy, Payhip...) can carry the
 * founder's referral link. When it is switched on in the admin, lesson
 * links to that tool's home page (or the exact page set as the tool's
 * website) go through the referral link instead, and are labelled as
 * affiliate links where they are shown. Links to help articles, blogs or
 * other subdomains (help.shopify.com, kdp.amazon.com) are never changed:
 * the learner wants that page, not a sign-up page.
 *
 * Pure functions, no React: tested in affiliate.test.ts.
 */

export type AffiliateLink = {
  /** The tool's website host, without "www.". */
  host: string;
  /** The tool's website path, "/" for its home page. */
  path: string;
  url: string;
};

type ToolLike = {
  url?: string | null;
  affiliate?: boolean | null;
  affiliateUrl?: string | null;
};

/** Host without "www." and path without a trailing slash, or null. */
const place = (url: string) => {
  try {
    const u = new URL(url);
    return {
      host: u.hostname.replace(/^www\./, "").toLowerCase(),
      path: u.pathname.replace(/\/+$/, "") || "/",
    };
  } catch {
    return null;
  }
};

/** The referral link to use for a tool, or null when it's off or empty. */
export function affiliateUrl(tool: ToolLike): string | null {
  const url = tool.affiliateUrl?.trim();
  return tool.affiliate && url && /^https:\/\//.test(url) ? url : null;
}

/** Referral links that are switched on, by the tool's website host. */
export function affiliateLinks(tools: ToolLike[]): AffiliateLink[] {
  return tools.flatMap((t) => {
    const url = affiliateUrl(t);
    const at = t.url ? place(t.url) : null;
    return url && at ? [{ ...at, url }] : [];
  });
}

/**
 * The referral link for a URL, if it is a tool's home page or the tool's
 * own website page. Any other page on the site is left alone.
 */
export function matchAffiliate(
  url: string,
  links: AffiliateLink[],
): string | null {
  const at = place(url);
  if (!at) return null;
  const hit = links.find(
    (l) => at.host === l.host && (at.path === "/" || at.path === l.path),
  );
  return hit?.url ?? null;
}

/**
 * A copy of a lesson (any nested JSON) where links to a tool's website
 * point at the referral link and are marked `affiliate: true`: rich-text
 * links, and the "Open the page" button of a step (`blockType:
 * "instructionStep"` with `link.url`).
 */
export function withAffiliateLinks<T>(value: T, links: AffiliateLink[]): T {
  if (!links.length) return value;
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (!v || typeof v !== "object") return v;
    const obj = v as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(obj)) out[k] = walk(x);
    const fields = obj.fields as { url?: unknown } | undefined;
    if (
      (obj.type === "link" || obj.type === "autolink") &&
      fields &&
      typeof fields.url === "string"
    ) {
      const ref = matchAffiliate(fields.url, links);
      if (ref) out.fields = { ...fields, url: ref, affiliate: true };
    }
    const link = obj.link as { url?: unknown } | undefined;
    if (
      obj.blockType === "instructionStep" &&
      link &&
      typeof link.url === "string"
    ) {
      const ref = matchAffiliate(link.url, links);
      if (ref) out.link = { ...link, url: ref, affiliate: true };
    }
    return out;
  };
  return walk(value) as T;
}
