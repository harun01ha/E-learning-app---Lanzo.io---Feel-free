import { ArrowDown, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { steps, tracks } from "./content";

export function Landing() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 px-4 pt-16 pb-12 sm:px-6 sm:pt-24">
        <span className="bg-accent text-accent-foreground rounded-full px-3 py-1 text-xs font-medium">
          In development
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Stop consuming content. Start building.
        </h1>
        <p className="text-muted-foreground max-w-xl text-lg text-pretty">
          The easiest way for a beginner to start a first online business: pick
          the right model for your budget and time, then follow clear, practical
          steps to a real launch.
        </p>
        <Button asChild size="lg">
          <a href="#how-it-works">
            See how it works
            <ArrowDown aria-hidden="true" />
          </a>
        </Button>
      </section>

      <section
        id="how-it-works"
        aria-labelledby="how-it-works-title"
        className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6"
      >
        <h2
          id="how-it-works-title"
          className="text-2xl font-semibold tracking-tight"
        >
          How it works
        </h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="bg-card text-card-foreground rounded-xl border p-5"
            >
              <span className="text-primary text-sm font-medium">
                Step {index + 1}
              </span>
              <h3 className="mt-1 font-semibold">{step.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="routes-title"
        className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6"
      >
        <h2 id="routes-title" className="text-2xl font-semibold tracking-tight">
          Routes we&apos;re building
        </h2>
        <p className="text-muted-foreground mt-2">
          No income promises. Every route shows real costs, time and risks
          before you start.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {tracks.map((track) => (
            <div key={track.name} className="bg-card rounded-xl border p-5">
              <h3 className="font-semibold">{track.name}</h3>
              <ul className="mt-3 space-y-2">
                {track.routes.map((route) => (
                  <li
                    key={route}
                    className="text-muted-foreground flex items-center gap-2 text-sm"
                  >
                    <ArrowRight
                      aria-hidden="true"
                      className="text-primary size-4"
                    />
                    {route}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-auto border-t">
        <div className="text-muted-foreground mx-auto w-full max-w-3xl px-4 py-6 text-sm sm:px-6">
          We&apos;re building this now. It launches once every route is ready.
        </div>
      </footer>
    </main>
  );
}
