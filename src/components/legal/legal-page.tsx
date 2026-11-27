import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { legalInfo } from "@/lib/legal";

export type LegalSection = { title: string; points: ReactNode[] };

/** The plain-language layout shared by Terms, Refunds, Pricing, Privacy. */
export function LegalPage({
  title,
  intro,
  sections,
  updated,
  children,
}: {
  title: string;
  intro: ReactNode;
  sections: LegalSection[];
  updated: string;
  children?: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-10">
      <Link
        href="/"
        className="text-muted-foreground focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-2 rounded-full px-2 text-sm outline-none focus-visible:ring-[3px]"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Lanzo
      </Link>
      <h1 className="font-display mt-4 text-3xl leading-tight font-bold">
        {title}
      </h1>
      <div className="text-muted-foreground mt-3 text-lg leading-relaxed">
        {intro}
      </div>
      {children}
      {sections.map((s) => (
        <section key={s.title} className="mt-8">
          <h2 className="font-display text-xl font-bold">{s.title}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            {s.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </section>
      ))}
      <nav
        aria-label="Legal pages"
        className="text-muted-foreground mt-10 flex flex-wrap gap-x-1 text-sm"
      >
        {[
          ["/pricing", "Pricing"],
          ["/terms", "Terms"],
          ["/refunds", "Refunds"],
          ["/privacy", "Privacy"],
          [`mailto:${legalInfo(process.env).email}`, "Contact"],
        ].map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className="focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-2 underline-offset-4 outline-none hover:underline focus-visible:ring-[3px]"
          >
            {label}
          </Link>
        ))}
      </nav>
      <p className="text-muted-foreground mt-2 text-sm">
        Last updated {updated}.
      </p>
    </main>
  );
}

/** "email us at x" as a link, or a fallback when no address is set. */
export function Contact({ email }: { email: string | null }) {
  return email ? (
    <a href={`mailto:${email}`} className="font-medium underline">
      {email}
    </a>
  ) : (
    <span>the email address on your receipt</span>
  );
}
