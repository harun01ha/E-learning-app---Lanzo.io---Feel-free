import type { Metadata } from "next";

import { JsonLd } from "@/components/guides/json-ld";
import { PreorderPage } from "@/components/preorder/preorder-page";
import { organizationJsonLd } from "@/lib/guides/site";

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
  alternates: { canonical: "/" },
};

// The home page: what Lanzo is, and a big "Start free" into the app.
export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <PreorderPage />
    </>
  );
}
