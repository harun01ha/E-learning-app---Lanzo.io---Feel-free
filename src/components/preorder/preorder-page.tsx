import { Compass, ListChecks, ShieldCheck, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { LAUNCH_WHEN, REGULAR_MONTHLY, REGULAR_YEARLY } from "./offer";
import { PreorderForm } from "./preorder-form";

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
    q: "When does Lanzo open?",
    a: `On iPhone in ${LAUNCH_WHEN}. Android follows in early 2027.`,
  },
  {
    q: "Will I be charged if I reserve a founding spot?",
    a: "No. There is no card and no payment on this page. On launch day you get a private link to start your year through the App Store, and only then do you decide.",
  },
  {
    q: "What will Lanzo cost after launch?",
    a: `The first part of every route is free. Full access is ${REGULAR_MONTHLY}/month or ${REGULAR_YEARLY}/year. Founding members keep their price for as long as they stay.`,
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
          Beta tester? Open app
        </Link>
      </header>

      <main className="mx-auto grid w-full max-w-5xl flex-1 gap-10 px-4 pt-8 pb-16 sm:px-6 sm:pt-14 lg:grid-cols-[1fr_440px] lg:items-start lg:gap-14">
        <section aria-labelledby="hero-title" className="animate-rise-in">
          <p className="bg-card text-muted-foreground inline-flex items-center gap-2 rounded-full border py-1 pr-3 pl-1.5 text-xs font-semibold">
            <span className="bg-foreground text-background flex size-5 items-center justify-center rounded-full">
              <Smartphone className="size-3" aria-hidden="true" />
            </span>
            Coming to iPhone · {LAUNCH_WHEN}
          </p>
          <h1
            id="hero-title"
            className="font-display mt-5 text-[2.6rem] leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl"
          >
            Stop consuming content.{" "}
            <span className="text-primary">Start building.</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-lg text-lg leading-relaxed text-pretty">
            Lanzo finds the online business that fits your budget and time, then
            walks you to your first launch in short, practical steps.
          </p>

          <ul className="mt-8 hidden gap-5 lg:grid">
            {inside.map(({ Icon, title, body }) => (
              <Feature key={title} Icon={Icon} title={title} body={body} />
            ))}
          </ul>
        </section>

        <section
          aria-label="Join Lanzo before launch"
          className="relative mt-16 lg:sticky lg:top-28 lg:mt-24"
        >
          <Image
            src="/mascot/shark-go.webp"
            alt="Lanzo the shark, pointing at you"
            width={112}
            height={112}
            priority
            className="absolute -top-[86px] right-2 drop-shadow-sm sm:-top-24 sm:size-[124px]"
          />
          <PreorderForm />
        </section>

        <section aria-labelledby="inside-title" className="lg:hidden">
          <h2 id="inside-title" className="sr-only">
            What&apos;s inside Lanzo
          </h2>
          <ul className="grid gap-5">
            {inside.map(({ Icon, title, body }) => (
              <Feature key={title} Icon={Icon} title={title} body={body} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="faq-title" className="lg:col-span-2">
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
        </section>
      </main>

      <footer className="text-muted-foreground mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 border-t px-4 py-6 text-sm sm:px-6">
        <span>© 2026 Lanzo</span>
        <Link
          href="/privacy"
          className="focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-2 outline-none focus-visible:ring-[3px]"
        >
          Privacy
        </Link>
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
