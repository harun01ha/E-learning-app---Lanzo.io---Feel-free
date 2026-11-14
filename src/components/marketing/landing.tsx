import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Flag,
  Gauge,
  Lightbulb,
  ListChecks,
  Map as MapIcon,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Store,
  Wallet,
  X,
} from "lucide-react";
import Link from "next/link";

import { course, faqs, firstRoute, steps, tracks } from "./content";

const stepIcons = [Compass, MapIcon, Flag];

const features = [
  {
    Icon: ListChecks,
    title: "One small step at a time",
    body: "Each lesson is split into short steps with a clear time left, so you always know what to do next.",
  },
  {
    Icon: Lightbulb,
    title: "Tips, heads-ups and common mistakes",
    body: "Boxes that flag what usually goes wrong before it costs you money.",
  },
  {
    Icon: NotebookPen,
    title: "Your plan builds as you go",
    body: "Checklists and short notes in each lesson add up to your own business plan.",
  },
  {
    Icon: Sparkles,
    title: "Progress you can feel",
    body: "Milestones, badges and streaks for real steps done. Reminders only if you turn them on.",
  },
];

const promises = [
  "Real costs shown before you spend anything",
  "Stop rules set before you spend on ads",
  "Lessons checked and dated, reviewed every 6 months",
];

const notPromises = [
  "Income promises or “passive income” hype",
  "Fake timers, fake reviews or fake scarcity",
  "Guilt trips when you take a day off",
];

const buttonBase =
  "focus-visible:ring-ring/50 inline-flex h-13 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold outline-none transition-colors duration-200 ease-out focus-visible:ring-[3px]";

export function Landing() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="mx-auto w-full max-w-5xl px-4 pt-12 pb-10 sm:px-6 sm:pt-20 lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
        <div className="animate-rise-in flex flex-col items-start gap-5">
          <span className="bg-primary-soft text-primary-ink rounded-full px-3 py-1 text-xs font-semibold">
            Private beta · {course.routes} routes · invite only
          </span>
          <h1 className="font-display text-[2.6rem] leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl">
            Stop consuming content. Start building.
          </h1>
          <p className="text-muted-foreground max-w-xl text-lg leading-relaxed text-pretty">
            Pick the online business that fits your budget and time, then follow
            short, practical lessons all the way to your first launch. Honest
            costs, no income hype.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/learn"
              className={`${buttonBase} bg-primary text-primary-foreground hover:bg-primary/90`}
            >
              Open the app
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href="#how-it-works"
              className={`${buttonBase} bg-card hover:bg-muted border`}
            >
              See how it works
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
          <p className="text-muted-foreground -mt-2 text-sm">
            Got an invite link? Open it on your phone, or tap “Open the app” and
            paste it.
          </p>
          <dl className="mt-1 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {[
              { value: course.routes, label: "business routes" },
              { value: course.lessons, label: "short lessons" },
              { value: "US + EU", label: "examples" },
            ].map((s) => (
              <div key={s.label} className="flex items-baseline gap-1.5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold">{s.value}</dd>
                <span className="text-muted-foreground" aria-hidden="true">
                  {s.label}
                </span>
              </div>
            ))}
          </dl>
        </div>
        <HeroPreview />
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-title"
        className="mx-auto w-full max-w-5xl scroll-mt-6 px-4 py-12 sm:px-6"
      >
        <h2
          id="how-it-works-title"
          className="font-display text-3xl font-bold tracking-tight"
        >
          How it works
        </h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = stepIcons[index];
            return (
              <li key={step.title} className="bg-card rounded-3xl border p-5">
                <div className="flex items-center gap-3">
                  <span className="bg-primary-soft text-primary-ink flex size-11 items-center justify-center rounded-2xl">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                    Step {index + 1}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-xl font-bold">
                  {step.title}
                </h3>
                <p className="text-muted-foreground mt-1.5 text-[15px] leading-relaxed">
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* First route */}
      <section
        id="first-route"
        aria-labelledby="first-route-title"
        className="mx-auto w-full max-w-5xl scroll-mt-6 px-4 py-12 sm:px-6"
      >
        <p className="text-success-ink text-xs font-semibold tracking-wide uppercase">
          Look inside a route · one of {course.routes}
        </p>
        <h2
          id="first-route-title"
          className="font-display mt-1 text-3xl font-bold tracking-tight"
        >
          {firstRoute.name}
        </h2>
        <p className="text-muted-foreground mt-2 text-lg">
          {firstRoute.outcome} From zero to your first test campaign, in{" "}
          {firstRoute.phases.length} phases.
        </p>

        <dl className="mt-5 grid grid-cols-3 gap-2 text-sm sm:max-w-xl">
          {[
            { Icon: Gauge, label: "Difficulty", value: firstRoute.difficulty },
            {
              Icon: Clock,
              label: "Time",
              value: `~${firstRoute.hours} h`,
            },
            {
              Icon: Wallet,
              label: "Budget*",
              value: firstRoute.exampleBudget,
            },
          ].map(({ Icon, label, value }) => (
            <div key={label} className="bg-muted rounded-2xl p-3">
              <dt className="text-muted-foreground flex items-center gap-1 text-xs">
                <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                {label}
              </dt>
              <dd className="mt-0.5 leading-snug font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-muted-foreground mt-2 text-xs sm:max-w-xl">
          *Example only: the worked example from the lesson on start-up costs,
          for a first test of about three months. Your costs depend on your
          product and country.
        </p>

        <ol className="mt-6 grid gap-3 lg:grid-cols-3">
          {firstRoute.phases.map((p) => (
            <li
              key={p.n}
              className={`bg-card flex gap-3 rounded-3xl border p-4 ${
                p.n === 8 ? "border-reward ring-reward/30 ring-2" : ""
              }`}
            >
              <span
                className={`font-display flex size-10 shrink-0 items-center justify-center rounded-full font-bold ${
                  p.n === 8
                    ? "bg-reward text-reward-foreground"
                    : "bg-primary-soft text-primary-ink"
                }`}
              >
                {p.n === 8 ? (
                  <Flag className="size-5" aria-hidden="true" />
                ) : (
                  p.n
                )}
              </span>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-semibold">
                  Phase {p.n} · {p.lessons} lessons
                  {p.n === 9 && " · optional"}
                </p>
                <h3 className="leading-snug font-semibold">{p.title}</h3>
                <p className="text-muted-foreground mt-0.5 text-sm leading-snug">
                  {p.milestone}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* What a lesson feels like */}
      <section
        aria-labelledby="features-title"
        className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6"
      >
        <h2
          id="features-title"
          className="font-display text-3xl font-bold tracking-tight"
        >
          Built for finishing, not just watching
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {features.map(({ Icon, title, body }) => (
            <li key={title} className="flex gap-4">
              <span className="bg-reward-soft text-reward-ink flex size-11 shrink-0 items-center justify-center rounded-2xl">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-muted-foreground mt-1 text-[15px] leading-relaxed">
                  {body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Honest promise */}
      <section
        aria-labelledby="promise-title"
        className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6"
      >
        <div className="bg-card rounded-3xl border p-5 sm:p-8">
          <ShieldCheck className="text-primary size-8" aria-hidden="true" />
          <h2
            id="promise-title"
            className="font-display mt-3 text-3xl font-bold tracking-tight"
          >
            What we promise, and what we don&apos;t
          </h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-success-ink text-sm font-semibold">
                You get
              </h3>
              <ul className="mt-2 space-y-2.5">
                {promises.map((x) => (
                  <li key={x} className="flex gap-2.5 text-[15px]">
                    <Check
                      className="text-success-ink mt-0.5 size-5 shrink-0"
                      aria-hidden="true"
                    />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-mistake-ink text-sm font-semibold">
                You won&apos;t get
              </h3>
              <ul className="mt-2 space-y-2.5">
                {notPromises.map((x) => (
                  <li key={x} className="flex gap-2.5 text-[15px]">
                    <X
                      className="text-mistake-ink mt-0.5 size-5 shrink-0"
                      aria-hidden="true"
                    />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Coming next */}
      <section
        aria-labelledby="routes-title"
        className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6"
      >
        <h2
          id="routes-title"
          className="font-display text-3xl font-bold tracking-tight"
        >
          All {course.routes} routes
        </h2>
        <p className="text-muted-foreground mt-2">
          Each one gets the same treatment: real costs, time and risks before
          you start. A short quiz in the app helps you pick.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {tracks.map((t) => (
            <div key={t.name}>
              <h3 className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                {t.name}
              </h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {t.routes.map((route) => (
                  <li
                    key={route}
                    className="bg-card rounded-full border px-4 py-2 text-sm font-medium"
                  >
                    {route}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="faq-title"
        className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6"
      >
        <h2
          id="faq-title"
          className="font-display text-3xl font-bold tracking-tight"
        >
          Questions
        </h2>
        <div className="mt-5 max-w-3xl divide-y rounded-3xl border">
          {faqs.map((f) => (
            <details key={f.q} className="group px-5">
              <summary className="focus-visible:ring-ring/50 flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3 font-semibold outline-none focus-visible:ring-[3px] [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  className="text-muted-foreground size-5 shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-muted-foreground pb-4 text-[15px] leading-relaxed">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="mx-auto w-full max-w-5xl px-4 pt-4 pb-16 sm:px-6">
        <div className="bg-primary text-primary-foreground rounded-3xl p-6 text-center sm:p-10">
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance">
            Your first business starts with one small step.
          </h2>
          <p className="mx-auto mt-2 max-w-md opacity-90">
            We&apos;re testing all {course.routes} routes with a small group of
            invited friends now. Public sign-up opens after that.
          </p>
          <Link
            href="/learn"
            className={`${buttonBase} bg-card text-foreground hover:bg-muted mt-5`}
          >
            Open the app
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <footer className="mt-auto border-t">
        <div className="text-muted-foreground mx-auto w-full max-w-5xl px-4 py-6 text-sm sm:px-6">
          We&apos;re building this now. Lessons teach skills; results depend on
          your own work and choices.{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            Privacy
          </Link>
        </div>
      </footer>
    </main>
  );
}

/** Decorative sketch of the roadmap screen. Hidden from screen readers. */
function HeroPreview() {
  const rows = firstRoute.phases.slice(0, 4);
  return (
    <div
      aria-hidden="true"
      className="animate-rise-in bg-card mt-10 rounded-[2rem] border p-4 shadow-sm lg:mt-0"
    >
      <div className="flex items-center gap-3">
        <span className="bg-primary-soft text-primary-ink flex size-11 items-center justify-center rounded-2xl">
          <Store className="size-5" />
        </span>
        <div>
          <p className="text-muted-foreground text-xs">Your route</p>
          <p className="font-display font-bold">{firstRoute.name}</p>
        </div>
      </div>
      <div className="bg-muted mt-4 h-2 overflow-hidden rounded-full">
        <div className="bg-primary h-full w-[18%] rounded-full" />
      </div>
      <ul className="mt-4 space-y-2">
        {rows.map((p, i) => (
          <li
            key={p.n}
            className={`flex items-center gap-3 rounded-2xl p-2.5 ${
              i === 1 ? "bg-primary-soft" : ""
            }`}
          >
            <span
              className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                i === 0
                  ? "bg-success text-success-foreground"
                  : i === 1
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {i === 0 ? <Check className="size-4" /> : p.n}
            </span>
            <span
              className={`text-sm leading-snug ${
                i > 1 ? "text-muted-foreground" : "font-semibold"
              }`}
            >
              {p.title}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground mt-3 text-center text-[11px]">
        Example screen
      </p>
    </div>
  );
}
