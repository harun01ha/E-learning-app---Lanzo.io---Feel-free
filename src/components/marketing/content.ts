// Placeholder marketing copy for the pre-launch page.
// Final copy comes from the CMS once it exists (Milestone 1).

export const steps = [
  {
    title: "Find your route",
    body: "A 3-minute quiz matches your budget, time and skills to the business models that fit you, with honest costs and risks.",
  },
  {
    title: "Follow a clear roadmap",
    body: "Short, practical lessons tell you exactly what to do next, which tools you need and what each step may cost.",
  },
  {
    title: "Reach a real milestone",
    body: "Every phase ends with something real: a store that can take orders, a product listed, a first video live.",
  },
] as const;

export const tracks = [
  {
    name: "E-commerce",
    routes: [
      "Shopify dropshipping",
      "Amazon FBA",
      "Amazon FBM",
      "Print on demand",
    ],
  },
  {
    name: "Content creation",
    routes: ["UGC creator", "Faceless YouTube", "Short-form theme pages"],
  },
  {
    name: "Digital products",
    routes: ["Templates, printables and guides"],
  },
  {
    name: "Services",
    routes: ["Freelancing", "Social media management"],
  },
] as const;
