import type { Metadata } from "next";

import { PreorderPage } from "@/components/preorder/preorder-page";

const description =
  "Find the online business that fits your budget and time, then build it step by step. Free to start, no card needed.";

export const metadata: Metadata = {
  title: { absolute: "Lanzo · Start building your online business" },
  description,
  openGraph: {
    title: "Lanzo · Stop consuming content. Start building.",
    description,
    siteName: "Lanzo",
    type: "website",
    images: [{ url: "/brand/lanzo-icon-512.png", width: 512, height: 512 }],
  },
  twitter: { card: "summary" },
};

// The home page: what Lanzo is, and a big "Start free" into the app.
export default function Home() {
  return <PreorderPage />;
}
