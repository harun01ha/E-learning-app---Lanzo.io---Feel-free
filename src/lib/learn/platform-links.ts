import type { Lesson } from "@/payload-types";

import { plainText, type RichNode } from "./steps";

/**
 * "Links in this lesson": the official website of every platform or tool a
 * lesson names, plus the links already written in it, so a learner can act
 * straight away. Plain links only: the founder's referral links are never
 * used here (no affiliate markers inside lessons, decided 2026-11-28).
 *
 * `match` finds the name in the lesson text. It is case-sensitive, and
 * names that are also normal words (Make, Kit, Wave) need a clearer form.
 */
export type Platform = { name: string; url: string; match: RegExp };

const p = (name: string, url: string, match?: RegExp): Platform => ({
  name,
  url,
  match:
    match ??
    new RegExp(
      `(^|[^\\w.])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w])`,
    ),
});

export const PLATFORMS: Platform[] = [
  // Selling platforms
  p("Shopify", "https://www.shopify.com"),
  p("Etsy", "https://www.etsy.com/sell"),
  p("eBay", "https://www.ebay.com/sl/sell"),
  p("Walmart Marketplace", "https://marketplace.walmart.com"),
  p(
    "Amazon Seller Central",
    "https://sellercentral.amazon.com",
    /Seller Central/,
  ),
  p("Amazon KDP", "https://kdp.amazon.com", /\bKDP\b|Kindle Direct Publishing/),
  p("ACX", "https://www.acx.com"),
  p("Draft2Digital", "https://www.draft2digital.com"),
  p("IngramSpark", "https://www.ingramspark.com"),
  p("Payhip", "https://payhip.com"),
  p("Gumroad", "https://gumroad.com"),
  p("Lemon Squeezy", "https://www.lemonsqueezy.com"),
  p("Stan Store", "https://stan.store", /Stan Store|Stan\.store/),
  p("Upwork", "https://www.upwork.com"),
  p("Fiverr", "https://www.fiverr.com"),
  p("Contra", "https://contra.com"),
  p("LinkedIn", "https://www.linkedin.com"),
  // Suppliers and store apps
  p("AliExpress", "https://www.aliexpress.com"),
  p("Alibaba", "https://www.alibaba.com"),
  p("CJdropshipping", "https://cjdropshipping.com", /CJ ?[Dd]ropshipping/),
  p("DSers", "https://www.dsers.com"),
  p("AutoDS", "https://www.autods.com"),
  p("Zendrop", "https://www.zendrop.com"),
  p("Spocket", "https://www.spocket.co"),
  p("Printful", "https://www.printful.com"),
  p("Printify", "https://printify.com"),
  p("Gelato", "https://www.gelato.com"),
  p("Judge.me", "https://judge.me"),
  p("Veeqo", "https://www.veeqo.com"),
  p("ShipStation", "https://www.shipstation.com"),
  // Research
  p("Google Trends", "https://trends.google.com"),
  p("Helium 10", "https://www.helium10.com"),
  p("Jungle Scout", "https://www.junglescout.com"),
  p("SellerSprite", "https://www.sellersprite.com"),
  p("Sellerboard", "https://sellerboard.com"),
  p("Keepa", "https://keepa.com"),
  p("eRank", "https://erank.com"),
  p("Everbee", "https://everbee.io"),
  p("Publisher Rocket", "https://publisherrocket.com"),
  p("Book Bolt", "https://bookbolt.io"),
  p("vidIQ", "https://vidiq.com"),
  p("TubeBuddy", "https://www.tubebuddy.com"),
  p("USPTO Trademark Search", "https://tmsearch.uspto.gov", /\bUSPTO\b/),
  p("EUIPO", "https://euipo.europa.eu"),
  p("TMview", "https://www.tmdn.org/tmview/"),
  // Ads and social
  p(
    "Meta Ads Manager",
    "https://adsmanager.facebook.com",
    /Meta Ads|Facebook Ads|Meta's Ads Manager/,
  ),
  p(
    "Meta Business Suite",
    "https://business.facebook.com",
    /Meta Business (Suite|Manager)|Business Manager/,
  ),
  p("TikTok Ads Manager", "https://ads.tiktok.com", /TikTok Ads/),
  p("Google Ads", "https://ads.google.com"),
  p("TikTok", "https://www.tiktok.com"),
  p("Instagram", "https://www.instagram.com"),
  p("Pinterest", "https://www.pinterest.com"),
  p("YouTube Studio", "https://studio.youtube.com"),
  p("Linktree", "https://linktr.ee"),
  p("Collabstr", "https://collabstr.com"),
  p("Billo", "https://billo.app"),
  p("Insense", "https://insense.pro"),
  p("Behance", "https://www.behance.net"),
  p("Dribbble", "https://dribbble.com"),
  // Make and edit
  p("Canva", "https://www.canva.com"),
  p("CapCut", "https://www.capcut.com"),
  p("Descript", "https://www.descript.com"),
  p(
    "DaVinci Resolve",
    "https://www.blackmagicdesign.com/products/davinciresolve",
  ),
  p("OBS Studio", "https://obsproject.com"),
  p("ElevenLabs", "https://elevenlabs.io"),
  p("Higgsfield", "https://higgsfield.ai"),
  p("Midjourney", "https://www.midjourney.com"),
  p("Pexels", "https://www.pexels.com"),
  p("Pixabay", "https://pixabay.com"),
  p("Unsplash", "https://unsplash.com"),
  p("Epidemic Sound", "https://www.epidemicsound.com"),
  p("Artlist", "https://artlist.io"),
  p("Atticus", "https://www.atticus.io"),
  p("Vellum", "https://vellum.pub"),
  p("Reedsy", "https://reedsy.com"),
  p("BookFunnel", "https://bookfunnel.com"),
  p("Gamma", "https://gamma.app"),
  p("Grammarly", "https://www.grammarly.com"),
  p("ChatGPT", "https://chatgpt.com"),
  p("Claude", "https://claude.ai"),
  p("Gemini", "https://gemini.google.com"),
  // Websites and apps
  p("Carrd", "https://carrd.co"),
  p("Framer", "https://www.framer.com"),
  p("Webflow", "https://webflow.com"),
  p("Lovable", "https://lovable.dev"),
  p("Bolt", "https://bolt.new", /Bolt\.new/),
  p("Replit", "https://replit.com"),
  p("Cursor", "https://cursor.com"),
  p("v0", "https://v0.app", /\bv0(\.app|\.dev)?\b/),
  p("Base44", "https://base44.com"),
  // Email, money and admin
  p("Klaviyo", "https://www.klaviyo.com"),
  p("MailerLite", "https://www.mailerlite.com"),
  p("Beehiiv", "https://www.beehiiv.com", /\bBeehiiv\b|\bbeehiiv\b/),
  p("Mailchimp", "https://mailchimp.com"),
  p(
    "Kit",
    "https://kit.com",
    /\bKit\.com\b|\bKit \(formerly ConvertKit\)|ConvertKit/,
  ),
  p(
    "Make",
    "https://www.make.com",
    /\bMake\.com\b|\bMake \(formerly Integromat\)/,
  ),
  p("Zapier", "https://zapier.com"),
  p("n8n", "https://n8n.io"),
  p("Notion", "https://www.notion.com"),
  p("Trello", "https://trello.com"),
  p("Google Sheets", "https://sheets.google.com"),
  p("Google Docs", "https://docs.google.com"),
  p("Google Drive", "https://drive.google.com"),
  p("Google Analytics", "https://analytics.google.com"),
  p("Calendly", "https://calendly.com"),
  p("Cal.com", "https://cal.com"),
  p("Toggl Track", "https://toggl.com/track", /\bToggl\b/),
  p("PayPal", "https://www.paypal.com"),
  p("Stripe", "https://stripe.com"),
  p("Wise", "https://wise.com", /\bWise\b(?! (choice|move|idea))/),
  p("QuickBooks", "https://quickbooks.intuit.com"),
  p("Xero", "https://www.xero.com"),
  p("Wave", "https://www.waveapps.com", /\bWave (Accounting|app)|Waveapps/),
  p("1Password", "https://1password.com"),
  p("Bitwarden", "https://bitwarden.com"),
];

export type LessonLink = {
  name: string;
  url: string;
  /** "mentioned": a platform the lesson names; "link": a link in its text. */
  from: "mentioned" | "link";
};

const MAX_LINKS = 14;

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

const isVideo = (host: string) => /(^|\.)(youtube\.com|youtu\.be)$/.test(host);

/** Every rich-text tree in a lesson, plus the plain strings it holds. */
function collect(
  lesson: Pick<Lesson, "blocks" | "title" | "summary" | "whyItMatters">,
) {
  const trees: RichNode[] = [];
  const strings: string[] = [lesson.title ?? "", lesson.summary ?? ""];
  const links: { url: string; text: string }[] = [];
  const addTree = (v: unknown) => {
    const root = (v as { root?: RichNode } | null)?.root;
    if (root) trees.push(root);
  };
  addTree(lesson.whyItMatters);
  for (const b of lesson.blocks ?? []) {
    const block = b as Record<string, unknown>;
    for (const key of ["body", "instructions"]) addTree(block[key]);
    for (const key of ["title", "question", "caption", "columnA", "columnB"])
      if (typeof block[key] === "string") strings.push(block[key] as string);
    if (Array.isArray(block.items))
      for (const i of block.items as Record<string, unknown>[])
        for (const key of ["text", "label", "a", "b"])
          if (typeof i[key] === "string") strings.push(i[key] as string);
    const link = block.link as { url?: string; label?: string } | undefined;
    if (link?.url) links.push({ url: link.url, text: link.label ?? "" });
  }
  const walk = (n: RichNode) => {
    if (n.type === "link" || n.type === "autolink") {
      const url = (n.fields as { url?: string } | undefined)?.url;
      if (url) links.push({ url, text: plainText(n) });
    }
    if (typeof n.text === "string") strings.push(n.text);
    n.children?.forEach(walk);
  };
  trees.forEach(walk);
  return { text: strings.join("\n"), links };
}

/**
 * The platforms a lesson names (in the order of the directory, so similar
 * tools sit together) and the outside links in its text, without repeats
 * and without videos (those already have their own card).
 */
export function lessonLinks(
  lesson: Pick<Lesson, "blocks" | "title" | "summary" | "whyItMatters">,
): LessonLink[] {
  const { text, links } = collect(lesson);
  const out: LessonLink[] = [];
  const seen = new Set<string>();
  const add = (l: LessonLink) => {
    const key = l.url.replace(/\/+$/, "").toLowerCase();
    const host = hostOf(l.url);
    if (!host || seen.has(key) || isVideo(host) || host.endsWith("lanzo.io"))
      return;
    seen.add(key);
    out.push(l);
  };
  for (const platform of PLATFORMS)
    if (platform.match.test(text))
      add({ name: platform.name, url: platform.url, from: "mentioned" });
  // Hosts already covered by a platform's home page are skipped only when
  // the link is that same home page; a deep link (a help page, a form) adds
  // something and stays.
  for (const l of links)
    if (/^https:\/\//.test(l.url))
      add({
        name:
          l.text.trim() && l.text.trim() !== l.url
            ? l.text.trim()
            : hostOf(l.url),
        url: l.url,
        from: "link",
      });
  return out.slice(0, MAX_LINKS);
}
