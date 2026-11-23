// The 9 routes shown on the pre-order page. Names, groups and phase counts
// come from content/routes/*/outline.yaml (checked by routes.test.ts).

export type Track =
  "E-commerce" | "Digital products" | "Content creation" | "Services";

export type ShowcaseRoute = {
  slug: string;
  name: string;
  track: Track;
  line: string;
  phases: number;
};

export const showcaseRoutes: ShowcaseRoute[] = [
  {
    slug: "shopify-dropshipping",
    name: "Shopify dropshipping",
    track: "E-commerce",
    line: "Your own online store. A supplier ships each order, so you never buy stock up front.",
    phases: 20,
  },
  {
    slug: "print-on-demand",
    name: "Print on demand",
    track: "E-commerce",
    line: "Your designs on t-shirts, mugs and posters. Each order is printed and shipped for you.",
    phases: 20,
  },
  {
    slug: "amazon-fba",
    name: "Amazon FBA",
    track: "E-commerce",
    line: "Your own branded product on Amazon. Amazon stores, packs and ships every order.",
    phases: 23,
  },
  {
    slug: "amazon-fbm",
    name: "Amazon FBM",
    track: "E-commerce",
    line: "Your own product on Amazon, packed and shipped by you, from home at first.",
    phases: 25,
  },
  {
    slug: "amazon-kdp",
    name: "Amazon KDP",
    track: "Digital products",
    line: "Publish ebooks and paperbacks. Each paperback is printed only when someone orders it.",
    phases: 23,
  },
  {
    slug: "digital-products-ai",
    name: "Digital products with AI",
    track: "Digital products",
    line: "Guides, templates and simple tools made with AI, sold as downloads from your own shop.",
    phases: 23,
  },
  {
    slug: "faceless-youtube",
    name: "Faceless YouTube",
    track: "Content creation",
    line: "A YouTube channel in one niche, without ever showing your face.",
    phases: 19,
  },
  {
    slug: "ugc-creator",
    name: "UGC creator",
    track: "Content creation",
    line: "Short videos that brands use in their ads and social media. Their channels, not yours.",
    phases: 17,
  },
  {
    slug: "freelancing",
    name: "Freelancing",
    track: "Services",
    line: "Sell a skill that's in demand in the AI era to clients online.",
    phases: 21,
  },
];

export const tracks: Track[] = [
  "E-commerce",
  "Digital products",
  "Content creation",
  "Services",
];
