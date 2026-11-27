import {
  ArrowRight,
  Check,
  Compass,
  Flame,
  ListChecks,
  ShieldCheck,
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
import { StartLink } from "./start-link";
import { StickyStart } from "./sticky-start";
import { WordRotator } from "./word-rotator";

const steps = [
  {
    Icon: Compass,
    title: "Take the 2-minute quiz",
    body: "Tell Lanzo your budget, your free time and what you're good at. It matches you to the route that fits.",
  },
  {
    Icon: ListChecks,
    title: "Follow your roadmap",
    body: "900+ short lessons, each ending in one real action. From your first idea to your first launch, then growing it.",
  },
  {
    Icon: Flame,
    title: "Do one small step a day",
    body: "Ten minutes is enough. Your streak, medals and Lanzo keep you going until it's live.",
  },
];

const honest = [
  "Real costs before you spend a cent",
  "Stop rules before you buy ads",
  "No income promises, no hype",
  "Examples from the US and EU",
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

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 pt-4 sm:px-6">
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
        <nav aria-label="Main" className="flex items-center gap-1">
          <a
            href="#routes"
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 hidden h-11 items-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px] sm:inline-flex"
          >
            Routes
          </a>
          <Link
            href="/pricing"
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 hidden h-11 items-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px] sm:inline-flex"
          >
            Pricing
          </Link>
          <Link
            href="/learn"
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
          >
            Sign in
          </Link>
          <StartLink
            from="header"
            className="bg-foreground text-background focus-visible:ring-ring/50 hidden h-11 items-center rounded-full px-5 text-sm font-semibold outline-none focus-visible:ring-[3px] sm:inline-flex"
          >
            Start free
          </StartLink>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 px-4 pt-8 pb-16 sm:px-6 sm:pt-14 lg:gap-28">
        <section
          aria-labelledby="hero-title"
          className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16"
        >
          <div className="animate-rise-in">
            <p className="bg-card text-muted-foreground inline-flex items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-xs font-semibold">
              <Image
                src="/mascot/shark-hello.webp"
                alt=""
                width={24}
                height={24}
                className="rounded-full"
              />
              Free to start · {showcaseRoutes.length} business routes
            </p>
            <h1
              id="hero-title"
              className="font-display mt-5 text-[2.1rem] leading-[1.04] font-bold tracking-tight min-[360px]:text-[2.4rem] sm:text-[3.5rem] lg:text-[3.9rem]"
            >
              Stop consuming content.{" "}
              <span className="block">Start building your</span>
              <WordRotator />
            </h1>
            <p className="text-muted-foreground mt-4 max-w-xl text-lg leading-relaxed text-pretty">
              Lanzo finds the online business that fits your budget and time,
              then walks you to your first launch in short, practical steps.
            </p>

            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
              <StartLink
                id="hero-cta"
                from="hero"
                className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50 shadow-primary/25 inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 text-lg font-semibold shadow-lg transition-colors outline-none focus-visible:ring-[3px] active:scale-[0.98]"
              >
                Start free
                <ArrowRight className="size-5" aria-hidden="true" />
              </StartLink>
              <a
                href="#routes"
                className="text-foreground bg-card hover:bg-muted focus-visible:ring-ring/50 inline-flex h-14 items-center justify-center rounded-full border px-6 text-base font-semibold outline-none focus-visible:ring-[3px]"
              >
                See the routes
              </a>
            </div>
            <ul className="text-muted-foreground mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {["Free", "No card needed", "Phone or computer"].map((x) => (
                <li key={x} className="inline-flex items-center gap-1.5">
                  <Check
                    className="text-primary-ink size-4"
                    aria-hidden="true"
                  />
                  {x}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden lg:block">
            <Image
              src="/mascot/shark-go.webp"
              alt="Lanzo the shark, pointing at you"
              width={132}
              height={132}
              priority
              className="absolute -top-10 -left-16 z-10 drop-shadow-md"
            />
            <PhoneDemo />
          </div>
        </section>

        <section
          aria-labelledby="routes-title"
          className="scroll-mt-6"
          id="routes"
        >
          <Reveal>
            <p className="text-primary-ink text-xs font-semibold tracking-wide uppercase">
              Pick a route
            </p>
            <h2
              id="routes-title"
              className="font-display mt-1 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              {showcaseRoutes.length} ways to start. One fits you.
            </h2>
            <p className="text-muted-foreground mt-2 max-w-2xl text-lg leading-relaxed">
              Tap any route to start free. Not sure which one? The 2-minute quiz
              picks it with you.
            </p>
            <div className="mt-6">
              <RoutesShowcase />
            </div>
          </Reveal>
        </section>

        <section aria-labelledby="how-title">
          <Reveal className="bg-card/60 grid grid-cols-[minmax(0,1fr)] items-center gap-10 rounded-[32px] border p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div>
              <p className="text-primary-ink text-xs font-semibold tracking-wide uppercase">
                How it works
              </p>
              <h2
                id="how-title"
                className="font-display mt-1 text-3xl font-bold tracking-tight text-balance"
              >
                Less watching. More doing.
              </h2>
              <ol className="mt-6 grid gap-5">
                {steps.map(({ Icon, title, body }, i) => (
                  <Step
                    key={title}
                    n={i + 1}
                    Icon={Icon}
                    title={title}
                    body={body}
                  />
                ))}
              </ol>
              <StartLink
                from="how_it_works"
                className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50 shadow-primary/25 mt-8 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-8 text-lg font-semibold shadow-lg transition-colors outline-none focus-visible:ring-[3px] active:scale-[0.98] sm:w-auto"
              >
                Take the quiz, free
                <ArrowRight className="size-5" aria-hidden="true" />
              </StartLink>
            </div>
            <div className="lg:hidden">
              <PhoneDemo />
            </div>
            <div className="hidden justify-center lg:flex">
              <Image
                src="/mascot/shark-main.webp"
                alt="Lanzo the shark"
                width={260}
                height={260}
                className="drop-shadow-md"
              />
            </div>
          </Reveal>
        </section>

        <section
          id="join"
          aria-labelledby="free-title"
          className="grid scroll-mt-6 grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16"
        >
          <Reveal>
            <p className="text-primary-ink text-xs font-semibold tracking-wide uppercase">
              Free, for real
            </p>
            <h2
              id="free-title"
              className="font-display mt-1 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Start today. Pay only if you want to go further.
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl text-lg leading-relaxed">
              The quiz and the first part of every route are free, with no time
              limit. Premium opens the full roadmap when you&apos;re ready.
            </p>
            <div className="mt-6 flex items-start gap-4">
              <span className="bg-primary-soft text-primary-ink flex size-11 shrink-0 items-center justify-center rounded-2xl">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg font-bold">
                  Honest from day one
                </p>
                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2 sm:gap-x-6">
                  {honest.map((x) => (
                    <li key={x} className="flex gap-2 text-[15px]">
                      <Check
                        className="text-primary-ink mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <PlansCard />
          </Reveal>
        </section>

        <section aria-labelledby="faq-title">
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

        <section id="end" aria-labelledby="end-title">
          <Reveal className="flex flex-col items-center gap-4 py-4 text-center">
            <Image
              src="/mascot/shark-win.webp"
              alt=""
              width={120}
              height={120}
              className="drop-shadow-sm"
            />
            <h2
              id="end-title"
              className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Your business won&apos;t build itself.
            </h2>
            <p className="text-muted-foreground max-w-md text-lg">
              Two minutes from now you could know which one to start.
            </p>
            <StartLink
              from="closing"
              className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50 shadow-primary/25 inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 text-lg font-semibold shadow-lg transition-colors outline-none focus-visible:ring-[3px] active:scale-[0.98]"
            >
              Start free
              <ArrowRight className="size-5" aria-hidden="true" />
            </StartLink>
          </Reveal>
        </section>
      </main>

      <footer className="text-muted-foreground mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 border-t px-4 pt-6 pb-28 text-sm sm:px-6 lg:pb-6">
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

      <StickyStart heroId="hero-cta" endId="end" />
    </div>
  );
}

function Step({
  n,
  Icon,
  title,
  body,
}: {
  n: number;
  Icon: typeof Compass;
  title: string;
  body: string;
}) {
  return (
    <li className="flex gap-4">
      <span className="bg-primary-soft text-primary-ink relative flex size-11 shrink-0 items-center justify-center rounded-2xl">
        <Icon className="size-5" aria-hidden="true" />
        <span className="bg-primary text-primary-foreground absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full text-[11px] font-bold">
          {n}
        </span>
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
