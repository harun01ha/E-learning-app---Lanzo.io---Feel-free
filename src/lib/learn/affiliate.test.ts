import { describe, expect, it } from "vitest";

import {
  affiliateLinks,
  affiliateUrl,
  matchAffiliate,
  withAffiliateLinks,
} from "./affiliate";

const tools = [
  {
    url: "https://www.shopify.com",
    affiliate: true,
    affiliateUrl: "https://shopify.pxf.io/ref",
  },
  // Link filled in but switched off: not used yet.
  {
    url: "https://www.etsy.com",
    affiliate: false,
    affiliateUrl: "https://etsy.me/x",
  },
  // Switched on but empty: nothing to use.
  { url: "https://payhip.com", affiliate: true, affiliateUrl: "" },
];

describe("affiliate links", () => {
  it("uses a referral link only when it is switched on and filled in", () => {
    expect(affiliateUrl(tools[0])).toBe("https://shopify.pxf.io/ref");
    expect(affiliateUrl(tools[1])).toBeNull();
    expect(affiliateUrl(tools[2])).toBeNull();
    expect(
      affiliateUrl({ affiliate: true, affiliateUrl: "javascript:alert(1)" }),
    ).toBeNull();
    expect(affiliateLinks(tools)).toEqual([
      { host: "shopify.com", path: "/", url: "https://shopify.pxf.io/ref" },
    ]);
  });

  it("matches the tool's home page only, never help pages or other subdomains", () => {
    const links = affiliateLinks(tools);
    expect(matchAffiliate("https://www.shopify.com", links)).toBe(
      "https://shopify.pxf.io/ref",
    );
    expect(matchAffiliate("https://shopify.com/", links)).toBe(
      "https://shopify.pxf.io/ref",
    );
    // The learner wants these pages, not a sign-up page.
    expect(matchAffiliate("https://help.shopify.com/en", links)).toBeNull();
    expect(matchAffiliate("https://www.shopify.com/blog/x", links)).toBeNull();
    expect(matchAffiliate("https://notshopify.com", links)).toBeNull();
    expect(matchAffiliate("https://www.etsy.com", links)).toBeNull();
    expect(matchAffiliate("not a url", links)).toBeNull();
  });

  it("rewrites and marks matching links inside lesson rich text", () => {
    const lesson = {
      title: "Open your store",
      body: {
        root: {
          children: [
            {
              type: "paragraph",
              children: [
                {
                  type: "link",
                  fields: { url: "https://www.shopify.com" },
                  children: [{ type: "text", text: "Shopify" }],
                },
                {
                  type: "link",
                  fields: { url: "https://www.etsy.com" },
                  children: [{ type: "text", text: "Etsy" }],
                },
              ],
            },
          ],
        },
      },
    };
    const out = withAffiliateLinks(lesson, affiliateLinks(tools));
    const [shop, etsy] = out.body.root.children[0].children;
    expect(shop.fields).toEqual({
      url: "https://shopify.pxf.io/ref",
      affiliate: true,
    });
    expect(etsy.fields).toEqual({ url: "https://www.etsy.com" });
    // The original is left untouched.
    expect(lesson.body.root.children[0].children[0].fields.url).toBe(
      "https://www.shopify.com",
    );
  });

  it("uses the exact page set as the tool's website", () => {
    const links = affiliateLinks([
      {
        url: "https://payhip.com/signup",
        affiliate: true,
        affiliateUrl: "https://payhip.com/ref/x",
      },
    ]);
    expect(matchAffiliate("https://payhip.com/signup/", links)).toBe(
      "https://payhip.com/ref/x",
    );
    expect(matchAffiliate("https://payhip.com/pricing", links)).toBeNull();
  });

  it("rewrites a step's page button too", () => {
    const step = {
      blockType: "instructionStep",
      link: { url: "https://shopify.com", label: "Open Shopify" },
    };
    expect(withAffiliateLinks(step, affiliateLinks(tools)).link).toEqual({
      url: "https://shopify.pxf.io/ref",
      label: "Open Shopify",
      affiliate: true,
    });
  });
});
