"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import { useState } from "react";

import { saveAnswer } from "@/components/app/journey";
import { track } from "@/lib/analytics";
import { QUIZ } from "@/lib/learn/quiz";
import { cn } from "@/lib/utils";

/** Where an answer goes: the quiz in the app, at question 2. */
export const QUIZ_HREF = "/learn/quiz";

/**
 * The quiz's first question, right on the home page. Answering it is the
 * start: it keeps the answer, makes the free account (or keeps the one this
 * browser already has) and continues the quiz in the app at question 2.
 * Answering a question about yourself is an easier first step than deciding
 * to "sign up".
 */
export function HeroQuiz({ id }: { id?: string }) {
  const q = QUIZ[0];
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pick = async (option: string) => {
    if (busy) return;
    setBusy(option);
    setError(null);
    saveAnswer(q.id, option);
    track("start_free_tapped", { from: "hero_quiz", answer: option });
    try {
      const r = await fetch("/api/start", { method: "POST" });
      if (r.status === 429) {
        setError(
          "Lots of people just started from this network. Wait a few minutes and try again.",
        );
        setBusy(null);
        return;
      }
      // Sign-up closed on this site: the app's own start screen explains.
      window.location.assign(r.ok ? QUIZ_HREF : "/learn");
    } catch {
      setError("That didn't work. Check your connection and try again.");
      setBusy(null);
    }
  };

  return (
    <div
      id={id}
      className="bg-card shadow-primary/10 rounded-[28px] border p-5 shadow-xl sm:p-6"
    >
      <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">
        Find your business · 1 of {QUIZ.length}
      </p>
      <h2
        id="hero-quiz-title"
        className="font-display mt-1.5 text-xl leading-snug font-bold text-balance sm:text-2xl"
      >
        {q.question}
      </h2>
      {q.hint && <p className="text-muted-foreground mt-1 text-sm">{q.hint}</p>}
      <ul
        aria-labelledby="hero-quiz-title"
        className="mt-4 grid gap-2.5 sm:grid-cols-2"
      >
        {q.options.map((o) => (
          <li key={o.id}>
            <button
              type="button"
              onClick={() => pick(o.id)}
              disabled={busy !== null}
              aria-pressed={busy === o.id}
              className={cn(
                "tap-box focus-visible:ring-ring/50 flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl px-4 py-2 text-left text-base font-semibold outline-none focus-visible:ring-[3px] disabled:cursor-wait",
                busy === o.id
                  ? "bg-primary-soft text-primary-ink"
                  : "bg-background hover:bg-muted",
                busy && busy !== o.id && "opacity-60",
              )}
            >
              {o.label}
              {busy === o.id ? (
                <LoaderCircle
                  className="size-5 shrink-0 animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <ArrowRight
                  className="text-muted-foreground size-4 shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>
          </li>
        ))}
      </ul>
      {error && (
        <p role="alert" className="text-mistake-ink mt-3 text-sm">
          {error}
        </p>
      )}
      <p className="text-muted-foreground mt-4 text-sm">
        2 minutes · free · no card. Your answers find the route that fits you.
      </p>
    </div>
  );
}
