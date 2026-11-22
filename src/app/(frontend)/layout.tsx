import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
  Lexend,
} from "next/font/google";

import { SETTINGS_SCRIPT } from "@/components/app/settings-script";
import { publicEnv } from "@/lib/env";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Display face for headings only. Body text stays Geist Sans.
const display = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["600", "700"],
});

// Only for code in a few lessons: not preloaded, so it never competes with
// the first screen on a slow connection.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

// "Easy-read font" setting. Lexend was designed to make reading easier,
// including for many dyslexic readers. Only downloaded when switched on.
const easyRead = Lexend({
  variable: "--font-easy-read",
  subsets: ["latin"],
  preload: false,
});

// The brand name, decided 2026-11-13 (see docs/decisions.md).
const siteName = "Lanzo";

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.NEXT_PUBLIC_SITE_URL),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description:
    "Find the online business that fits your budget and time, then follow a clear, step-by-step roadmap to your first real launch.",
  applicationName: siteName,
  appleWebApp: { title: siteName, capable: true, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  // Draw under the iPhone's notch and home bar; screens pad themselves with
  // the safe-area insets (body top, tab bar bottom).
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfb" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1b20" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} ${easyRead.variable} h-full antialiased`}
      // The settings script below sets data attributes before React loads.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SETTINGS_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col pt-[env(safe-area-inset-top)] font-sans">
        {children}
      </body>
    </html>
  );
}
