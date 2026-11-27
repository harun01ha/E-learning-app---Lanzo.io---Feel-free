"use client";

import { Check, Flag, Flame, Lock, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/*
 * A phone that shows the app, screen by screen: the quiz result, the
 * roadmap, a lesson step and progress. Drawn in code (no screenshots), so it
 * is sharp, light to load and follows light and dark mode. The words are the
 * app's real ones: the Shopify dropshipping route and its Quick win lesson.
 */

const SCREENS = ["Match", "Roadmap", "Lesson", "Progress"] as const;
const EACH_MS = 4200;

const phases = [
  { title: "Your quick win", state: "done" },
  { title: "Find a product", state: "now" },
  { title: "Supplier and delivery", state: "free" },
  { title: "Build the store", state: "free" },
  { title: "Videos and organic TikTok", state: "later" },
  { title: "Paid ads on every major platform", state: "later" },
  { title: "Launch and read the numbers", state: "later" },
  { title: "Grow after your first test", state: "later" },
] as const;

export function PhoneDemo({ className }: { className?: string }) {
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true);
  const box = useRef<HTMLDivElement>(null);

  // Plays only while on screen and the tab is open; never with reduced motion.
  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.documentElement.dataset.motion === "reduce") return;
    let visible = true;
    const io =
      "IntersectionObserver" in window && box.current
        ? new IntersectionObserver(([e]) => {
            visible = Boolean(e?.isIntersecting);
          })
        : null;
    if (io && box.current) io.observe(box.current);
    const timer = window.setInterval(() => {
      if (visible && document.visibilityState === "visible")
        setAt((i) => (i + 1) % SCREENS.length);
    }, EACH_MS);
    return () => {
      window.clearInterval(timer);
      io?.disconnect();
    };
  }, [auto]);

  return (
    <div ref={box} className={cn("mx-auto w-[272px]", className)}>
      <div
        aria-hidden="true"
        className="bg-foreground relative rounded-[46px] p-2.5 shadow-[0_40px_80px_-30px_oklch(0.3_0.12_268/0.45)]"
      >
        <div className="bg-background relative h-[520px] overflow-hidden rounded-[38px]">
          <div className="bg-foreground absolute top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full" />
          {SCREENS.map((name, i) => (
            <div
              key={name}
              className={cn(
                "absolute inset-0 px-4 pt-10 pb-5 transition-[opacity,transform] duration-500 ease-out",
                i === at
                  ? "translate-x-0 opacity-100"
                  : i < at
                    ? "-translate-x-6 opacity-0"
                    : "translate-x-6 opacity-0",
              )}
            >
              {i === at && <Screen index={i} />}
            </div>
          ))}
        </div>
      </div>
      <div
        role="group"
        aria-label="Screens from the app"
        className="mt-4 flex justify-center gap-1.5"
      >
        {SCREENS.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === at}
            onClick={() => {
              setAuto(false);
              setAt(i);
            }}
            className={cn(
              "focus-visible:ring-ring/50 h-8 rounded-full px-2.5 text-xs font-semibold whitespace-nowrap transition-colors outline-none focus-visible:ring-[3px]",
              i === at
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-muted",
            )}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

function Screen({ index }: { index: number }) {
  if (index === 0) return <MatchScreen />;
  if (index === 1) return <RoadmapScreen />;
  if (index === 2) return <LessonScreen />;
  return <ProgressScreen />;
}

const kicker = "text-primary-ink text-[10px] font-bold tracking-wide uppercase";

function MatchScreen() {
  return (
    <div className="animate-rise-in">
      <p className={kicker}>Your plan is ready</p>
      <p className="font-display mt-1 text-[22px] leading-tight font-bold">
        Shopify dropshipping
      </p>
      <p className="text-muted-foreground mt-1 text-[12px] leading-snug">
        Your own online store. A supplier ships each order, so you never buy
        stock up front.
      </p>
      <div className="bg-card mt-3 rounded-2xl border p-3">
        <p className="text-[11px] font-semibold">Why it fits you</p>
        {[
          "It fits a small starting budget",
          "It can move forward in a few hours a week",
          "You enjoy finding products and selling them",
        ].map((r, i) => (
          <p
            key={r}
            style={{ animationDelay: `${200 + i * 250}ms` }}
            className="animate-rise-in mt-2 flex items-center gap-2 text-[12px]"
          >
            <span className="bg-success text-success-foreground flex size-4 shrink-0 items-center justify-center rounded-full">
              <Check className="size-2.5" strokeWidth={3.5} />
            </span>
            {r}
          </p>
        ))}
      </div>
      <p className="font-display mt-4 text-[13px] font-bold">
        Your first 3 steps
      </p>
      {["Set your limits", "Quick win: find 3 products", "First milestone"].map(
        (s, i) => (
          <p key={s} className="mt-2 flex items-center gap-2 text-[12px]">
            <span className="bg-primary-soft text-primary-ink flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold">
              {i + 1}
            </span>
            {s}
          </p>
        ),
      )}
      <div className="bg-primary text-primary-foreground mt-5 flex h-10 items-center justify-center rounded-full text-[13px] font-semibold">
        Get started
      </div>
    </div>
  );
}

function RoadmapScreen() {
  return (
    <div className="flex h-full flex-col">
      <p className={kicker}>Your roadmap · 20 phases</p>
      <p className="font-display mt-1 text-[18px] leading-tight font-bold">
        Shopify dropshipping
      </p>
      <div className="bg-muted mt-2 h-1.5 overflow-hidden rounded-full">
        <div className="bg-primary h-full w-[12%] rounded-full" />
      </div>
      {/* The list drifts up slowly, like scrolling the roadmap. */}
      <div className="relative mt-3 flex-1 overflow-hidden [mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
        <ol className="demo-drift grid gap-2">
          {phases.map((p, i) => (
            <li
              key={p.title}
              className={cn(
                "flex items-center gap-2.5 rounded-2xl border p-2.5",
                p.state === "now"
                  ? "border-primary bg-primary-soft"
                  : "bg-card",
              )}
            >
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                  p.state === "done"
                    ? "bg-success text-success-foreground"
                    : p.state === "now"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground",
                )}
              >
                {p.state === "done" ? (
                  <Check className="size-3.5" strokeWidth={3} />
                ) : p.state === "later" ? (
                  <Lock className="size-3" />
                ) : (
                  i + 1
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] leading-tight font-semibold">
                  {p.title}
                </span>
                <span className="text-muted-foreground block text-[10px]">
                  {p.state === "done"
                    ? "Done"
                    : p.state === "now"
                      ? "You are here"
                      : p.state === "free"
                        ? "Free"
                        : "Premium"}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function LessonScreen() {
  return (
    <div className="animate-rise-in">
      <p className="text-muted-foreground text-[10px] font-semibold tracking-wide uppercase">
        Phase 1 · Your quick win
      </p>
      <p className="font-display mt-1 text-[16px] leading-tight font-bold">
        Find 3 products people already buy
      </p>
      <div className="mt-2 flex gap-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={cn(
              "h-1.5 flex-1 rounded-full",
              i < 3 ? "bg-primary" : "bg-muted",
            )}
          />
        ))}
      </div>
      <p className="mt-3 flex items-center gap-1.5">
        <span className="bg-primary-soft text-primary-ink inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold">
          <Sparkles className="size-3" /> DO THIS
        </span>
        <span className="text-primary-ink text-[10px] font-semibold">
          Step 3 of 5
        </span>
      </p>
      <p className="font-display mt-2 text-[15px] leading-snug font-bold">
        Find ads that have run for weeks
      </p>
      <div className="bg-card mt-2 rounded-2xl border p-3 text-[12px] leading-snug">
        <p>
          Look at the top of each ad. It says{" "}
          <b>&ldquo;Started running on&rdquo;</b> and a date.
        </p>
        <p className="mt-2">
          <b>Three weeks or more:</b> a seller keeps paying for it. A good sign
          the product sells.
        </p>
        <p className="mt-2">
          <b>This week:</b> ignore it.
        </p>
      </div>
      <p className="bg-success-soft text-success-ink mt-3 rounded-2xl p-2.5 text-[11.5px] leading-snug">
        <b>You know it worked when</b> you have spotted three ads at least three
        weeks old.
      </p>
      <div className="bg-primary text-primary-foreground mt-4 flex h-10 items-center justify-center rounded-full text-[13px] font-semibold">
        Done, next step
      </div>
    </div>
  );
}

function ProgressScreen() {
  return (
    <div className="animate-rise-in">
      <p className={kicker}>Your progress</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <div className="bg-card rounded-2xl border p-3">
          <Flame className="text-reward-ink size-5" aria-hidden="true" />
          <p className="font-display mt-1 text-[22px] leading-none font-bold">
            5
          </p>
          <p className="text-muted-foreground text-[11px]">day streak</p>
        </div>
        <div className="bg-card rounded-2xl border p-3">
          <Check className="text-success-ink size-5" aria-hidden="true" />
          <p className="font-display mt-1 text-[22px] leading-none font-bold">
            12
          </p>
          <p className="text-muted-foreground text-[11px]">lessons done</p>
        </div>
      </div>
      <div className="bg-card mt-2 rounded-2xl border p-3">
        <div className="flex items-baseline justify-between">
          <p className="text-[12px] font-semibold">Level 4 · Builder</p>
          <p className="text-muted-foreground text-[10px]">340 / 500 XP</p>
        </div>
        <div className="bg-muted mt-2 h-2 overflow-hidden rounded-full">
          <div className="bg-primary demo-level h-full rounded-full" />
        </div>
      </div>
      <div className="demo-pop bg-reward-soft text-reward-ink mt-3 flex items-center gap-2 rounded-2xl p-3 text-[12px] font-semibold">
        <span className="bg-reward text-reward-foreground flex size-7 shrink-0 items-center justify-center rounded-full">
          <Flag className="size-3.5" />
        </span>
        Quick win badge unlocked
      </div>
      <p className="font-display mt-4 text-[13px] font-bold">Medals</p>
      <div className="mt-2 flex gap-2">
        {[
          ["bg-[#c7823f]", "Bronze"],
          ["bg-muted", "Silver"],
          ["bg-muted", "Gold"],
        ].map(([bg, name]) => (
          <div key={name} className="flex-1 text-center">
            <span
              className={cn(
                "mx-auto flex size-10 items-center justify-center rounded-full text-[10px] font-bold text-white",
                bg,
              )}
            >
              {name === "Bronze" ? "★" : ""}
            </span>
            <p className="text-muted-foreground mt-1 text-[10px]">{name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
