import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";

import { NotFoundScreen } from "@/components/app/not-found-screen";
import { SETTINGS_SCRIPT } from "@/components/app/settings-script";

import "./(frontend)/globals.css";

// Any address that matches no page at all, for example /nope. The site has
// two separate layouts (the app and the content admin), so this page brings
// its own <html>, fonts and styles.

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const display = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Page not found | Lanzo",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${display.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SETTINGS_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <NotFoundScreen home="/" homeLabel="Go to the home page" />
      </body>
    </html>
  );
}
