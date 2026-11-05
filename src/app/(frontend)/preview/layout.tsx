import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { parseServerEnv } from "@/lib/env";

export const metadata: Metadata = {
  title: "Design preview",
  robots: { index: false, follow: false },
};

/**
 * Design preview of the student pages, with labelled sample data.
 * Shown locally and on Vercel preview links, never on the live site.
 */
export default function PreviewLayout({ children }: LayoutProps<"/preview">) {
  if (parseServerEnv(process.env).VERCEL_ENV === "production") notFound();
  return (
    <>
      <p className="bg-reward-soft text-reward-ink px-4 py-2 text-center text-xs font-medium">
        Design preview · sample learner and placeholder numbers, not real data
      </p>
      {children}
    </>
  );
}
