import {
  ArrowRight,
  Compass,
  ListChecks,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { legalInfo } from "@/lib/legal";

import {
  FOUNDING_PRICE,
  LAUNCH_WHEN,
  REGULAR_MONTHLY,
  REGULAR_YEARLY,
} from "./offer";
import { PhoneDemo } from "./phone-demo";
import { PlansCard } from "./plans-card";
import { Reveal } from "./reveal";
import { showcaseRoutes } from "./routes";
import { RoutesShowcase } from "./routes-showcase";
import { WordRotator } from "./word-rotator";

const inside = [
  {
    Icon: Compass,
    title: "Find your business",
    body: "A 2-minute quiz matches your budget, time and skills to one of 9 proven online business routes.",
  },
  {
    Icon: ListChecks,
    title: "Build it step by step",
    body: "900+ short lessons that end in a real action, from your first idea to your first launch.",
  },
  {
    Icon: ShieldCheck,
    title: "Honest from day one",
    body: "Real costs before you spend, stop rules before you buy ads. No income promises, no hype.",
  },
];

const faqs = [
  {
    q: "Is Lanzo free?",
    a: "Yes, to start. The quiz and the first part of every route are free, with no card and no time limit. Use it in any browser, on your phone or computer.",
  },
  {
    q: "What does Premium cost?",
    a: `${REGULAR_MONTHLY}/month or ${REGULAR_YEARLY}/year (3 days free on yearly). Founding members (limited spots) pay ${FOUNDING_PRICE}/year for as long as they stay. Cancel any time, with a 14-day money-back guarantee.`,
  },
  {
    q: "Is there an app?",
    a: `Lanzo works in any phone browser today. The iPhone app comes in ${LAUNCH_WHEN}, and Android in early 2027. Your account and progress carry over.`,
  },
];

export function PreorderPage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-x-clip">
      {/* A quiet grid behind the top of the page. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 pt-4 sm:px-6">
        <Link
          href="/"
          className="focus-visible:ring-ring/50 -ml-1 inline-flex h-11 items-center gap-2 rounded-full px-1 outline-none focus-visible:ring-[3px]"
        >
          <Image
            src="/brand/lanzo-icon-rounded.svg"
            alt=""
            width={32}
            height={32}
            priority
          />
          <span className="font-display text-xl font-bold tracking-tight">
            Lanzo
          </span>
        </Link>
        <Link
          href="/learn"
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          Sign in
        </Link>
      </header>

      <main className="mx-auto grid w-full max-w-5xl flex-1 grid-cols-[minmax(0,1fr)] gap-10 px-4 pt-8 pb-16 sm:px-6 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-14">
        <section aria-labelledby="hero-title" className="animate-rise-in">
          <p className="bg-card text-muted-foreground inline-flex items-center gap-2 rounded-full border py-1 pr-3 pl-1.5 text-xs font-semibold">
            <span className="bg-foreground text-background flex size-5 items-center justify-center rounded-full">
              <Smartphone className="size-3" aria-hidden="true" />
            </span>
            Free to start · iPhone app in {LAUNCH_WHEN}
          </p>
          <h1
            id="hero-title"
            className="font-display mt-5 text-[2.1rem] leading-[1.04] font-bold tracking-tight min-[360px]:text-[2.4rem] sm:text-[3.5rem]"
          >
            Stop consuming content.{" "}
            <span className="block">Start building your</span>
            <WordRotator />
          </h1>
          <p className="text-muted-foreground mt-4 max-w-lg text-lg leading-relaxed text-pretty">
            Lanzo finds the online business that fits your budget and time, then
            walks you to your first launch in short, practical steps.
          </p>

          <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
            <Link
              href="/learn"
              className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50 shadow-primary/25 inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 text-lg font-semibold shadow-lg transition-colors outline-none focus-visible:ring-[3px]"
            >
              Start free
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <Link
              href="/pricing"
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center justify-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
            >
              No card needed · See plans
            </Link>
          </div>

          <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {[
              {
                value: String(showcaseRoutes.length),
                label: "business routes",
              },
              { value: "900+", label: "short lessons" },
              { value: "US + EU", label: "real examples" },
            ].map((s) => (
              <div key={s.label} className="flex items-baseline gap-1.5">
                <dd className="font-display text-2xl font-bold">{s.value}</dd>
                <dt className="text-muted-foreground text-sm">{s.label}</dt>
              </div>
            ))}
          </dl>
        </section>

        <section
          id="join"
          aria-label="Start with Lanzo"
          className="relative mt-16 scroll-mt-28 lg:mt-24"
        >
          <Image
            src="/mascot/shark-go.webp"
            alt="Lanzo the shark, pointing at you"
            width={112}
            height={112}
            priority
            className="absolute -top-[86px] right-2 drop-shadow-sm sm:-top-24 sm:size-[124px]"
          />
          <PlansCard />
        </section>

        <section
          aria-labelledby="routes-title"
          className="scroll-mt-6 lg:col-span-2"
          id="routes"
        >
          <Reveal>
            <p className="text-primary-ink text-xs font-semibold tracking-wide uppercase">
              The routes
            </p>
            <h2
              id="routes-title"
              className="font-display mt-1 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              {showcaseRoutes.length} ways to start. One fits you.
            </h2>
            <p className="text-muted-foreground mt-2 max-w-2xl text-lg leading-relaxed">
              Each route takes you from zero to your first launch, then on to
              running and growing it. Not sure which one? A 2-minute quiz picks
              it with you.
            </p>
            <div className="mt-6">
              <RoutesShowcase />
            </div>
          </Reveal>
        </section>

        <section aria-labelledby="inside-title" className="lg:col-span-2">
          <Reveal className="bg-card/60 grid grid-cols-[minmax(0,1fr)] items-center gap-10 rounded-[32px] border p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div>
              <p className="text-primary-ink text-xs font-semibold tracking-wide uppercase">
                How it works
              </p>
              <h2
                id="inside-title"
                className="font-display mt-1 text-3xl font-bold tracking-tight text-balance"
              >
                Less watching. More doing.
              </h2>
              <ul className="mt-6 grid gap-5">
                {inside.map(({ Icon, title, body }) => (
                  <Feature key={title} Icon={Icon} title={title} body={body} />
                ))}
              </ul>
            </div>
            <PhoneDemo />
          </Reveal>
        </section>

        <section aria-labelledby="faq-title" className="lg:col-span-2">
          <Reveal>
            <h2
              id="faq-title"
              className="font-display text-2xl font-bold tracking-tight"
            >
              Questions
            </h2>
            <dl className="mt-4 grid gap-3 lg:grid-cols-3">
              {faqs.map((f) => (
                <div key={f.q} className="bg-card rounded-3xl border p-5">
                  <dt className="font-semibold">{f.q}</dt>
                  <dd className="text-muted-foreground mt-1.5 text-[15px] leading-relaxed">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        <section className="lg:col-span-2">
          <Reveal className="flex flex-col items-center gap-4 py-4 text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Your business won&apos;t build itself.
            </h2>
            <Link
              href="/learn"
              className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50 inline-flex h-14 items-center gap-2 rounded-full px-8 text-lg font-semibold transition-colors outline-none focus-visible:ring-[3px]"
            >
              Start free
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </Reveal>
        </section>
      </main>

      <footer className="text-muted-foreground mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 border-t px-4 py-6 text-sm sm:px-6">
        <span>© 2026 Lanzo</span>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-1">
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
              className="focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-2 outline-none focus-visible:ring-[3px]"
            >
              {label}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}

function Feature({
  Icon,
  title,
  body,
}: {
  Icon: typeof Compass;
  title: string;
  body: string;
}) {
  return (
    <li className="flex gap-4">
      <span className="bg-primary-soft text-primary-ink flex size-11 shrink-0 items-center justify-center rounded-2xl">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span>
        <span className="font-display block text-lg font-bold">{title}</span>
        <span className="text-muted-foreground mt-0.5 block text-[15px] leading-relaxed">
          {body}
        </span>
      </span>
    </li>
  );
}
