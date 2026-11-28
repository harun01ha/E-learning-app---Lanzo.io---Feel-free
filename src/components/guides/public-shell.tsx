import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { SOCIAL_PROFILES } from "@/lib/guides/site";
import { legalInfo } from "@/lib/legal";

const ring = "focus-visible:ring-ring/50 outline-none focus-visible:ring-[3px]";

/** Header and footer for the public, readable-without-an-account pages. */
export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-2 px-4 pt-4">
        <Link
          href="/"
          className={`-ml-1 inline-flex h-11 items-center gap-2 rounded-full px-1 ${ring}`}
        >
          <Image
            src="/brand/lanzo-icon-rounded.svg"
            alt=""
            width={32}
            height={32}
          />
          <span className="font-display text-xl font-bold tracking-tight">
            Lanzo
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          <Link
            href="/guides"
            className={`text-muted-foreground hover:text-foreground inline-flex h-11 items-center rounded-full px-2 text-sm font-medium sm:px-3 ${ring}`}
          >
            Guides
          </Link>
          <Link
            href="/answers"
            className={`text-muted-foreground hover:text-foreground inline-flex h-11 items-center rounded-full px-2 text-sm font-medium sm:px-3 ${ring}`}
          >
            Answers
          </Link>
          <Link
            href="/learn"
            className={`bg-primary text-primary-foreground inline-flex h-11 items-center rounded-full px-4 text-sm font-semibold ${ring}`}
          >
            Start free
          </Link>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-6 pb-16">
        {children}
      </main>
      <footer className="text-muted-foreground mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-2 border-t px-4 pt-6 pb-10 text-sm">
        <span>© 2026 Lanzo</span>
        <nav
          aria-label="Lanzo on social media"
          className="flex flex-wrap gap-x-1"
        >
          {SOCIAL_PROFILES.map((href) => (
            <a
              key={href}
              href={href}
              rel="me noopener noreferrer"
              target="_blank"
              className={`inline-flex h-11 items-center rounded-full px-2 ${ring}`}
            >
              {socialName(href)}
            </a>
          ))}
        </nav>
        <nav aria-label="More" className="flex flex-wrap gap-x-1">
          {[
            ["/about", "About"],
            ["/guides", "Guides"],
            ["/answers", "Answers"],
            ["/pricing", "Pricing"],
            ["/terms", "Terms"],
            ["/privacy", "Privacy"],
            [`mailto:${legalInfo(process.env).email}`, "Contact"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`inline-flex h-11 items-center rounded-full px-2 ${ring}`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}

/** The "start free" box at the end of a public page. */
export function StartFree({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-muted/50 mt-12 rounded-3xl border p-6">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <p className="text-muted-foreground mt-2 leading-relaxed">{text}</p>
      <Link
        href="/learn"
        className={`bg-primary text-primary-foreground mt-4 inline-flex h-12 items-center rounded-full px-6 font-semibold ${ring}`}
      >
        Start free, no card
      </Link>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <dl className="mt-4 space-y-5">
      {faqs.map((f) => (
        <div key={f.q}>
          <dt className="font-semibold">{f.q}</dt>
          <dd className="text-muted-foreground mt-1 leading-relaxed">{f.a}</dd>
        </div>
      ))}
    </dl>
  );
}

function socialName(href: string): string {
  const host = new URL(href).hostname.replace(/^www\./, "");
  return (
    {
      "tiktok.com": "TikTok",
      "instagram.com": "Instagram",
      "threads.com": "Threads",
      "x.com": "X",
    }[host] ?? host
  );
}
