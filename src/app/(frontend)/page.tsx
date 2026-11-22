import type { Metadata } from "next";

import { PreorderPage } from "@/components/preorder/preorder-page";

const description =
  "Find the online business that fits your budget and time, then build it step by step. Coming to iPhone. Join the list or reserve a founding spot.";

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

// The pre-order page (before launch the website is only this page).
export default function Home() {
  return <PreorderPage />;
}
