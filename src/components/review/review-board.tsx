"use client";

import { ChevronUp, MessageSquarePlus } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import type { ReviewItem, Sort } from "@/lib/reviews";
import { cn } from "@/lib/utils";

const MAX_TEXT = 500;
const MAX_USERNAME = 30;

function ago(iso: string, now = Date.now()) {
  const mins = Math.max(0, Math.round((now - Date.parse(iso)) / 60000));
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} ${days === 1 ? "day" : "days"} ago`;
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function ReviewBoard({
  initial,
  signedIn,
  suggestedName,
}: {
  initial: ReviewItem[];
  signedIn: boolean;
  suggestedName: string;
}) {
  const [items, setItems] = useState(initial);
  const [sort, setSort] = useState<Sort>("top");
  const [text, setText] = useState("");
  const [username, setUsername] = useState(suggestedName);
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "invalid" | "too-many" | "error"
  >("idle");

  async function load(next: Sort) {
    setSort(next);
    const res = await fetch(`/api/reviews?sort=${next}`, { cache: "no-store" });
    if (res.ok) setItems((await res.json()).items);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text, username }),
    }).catch(() => null);
    if (!res) return setStatus("error");
    if (res.status === 400) return setStatus("invalid");
    if (res.status === 429) return setStatus("too-many");
    if (!res.ok) return setStatus("error");
    setText("");
    setStatus("sent");
    await load("new");
  }

  async function vote(id: number) {
    // Show the vote at once, then settle on the server's count.
    setItems((all) =>
      all.map((r) =>
        r.id === id
          ? { ...r, voted: !r.voted, votes: r.votes + (r.voted ? -1 : 1) }
          : r,
      ),
    );
    const res = await fetch(`/api/reviews/${id}/vote`, { method: "POST" });
    if (res.ok) {
      const { votes, voted } = await res.json();
      setItems((all) =>
        all.map((r) => (r.id === id ? { ...r, votes, voted } : r)),
      );
    }
  }

  return (
    <>
      {signedIn ? (
        <form
          onSubmit={submit}
          className="bg-card mt-6 rounded-2xl border p-4 shadow-sm"
        >
          <label htmlFor="review-text" className="font-display font-bold">
            Your request or review
          </label>
          <textarea
            id="review-text"
            required
            minLength={3}
            maxLength={MAX_TEXT}
            rows={4}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (status !== "sending") setStatus("idle");
            }}
            placeholder="For example: a lesson on pricing for Etsy, or what helped you most so far."
            className="border-input bg-background focus-visible:ring-ring/50 mt-2 w-full resize-y rounded-xl border px-3 py-2 text-base outline-none focus-visible:ring-[3px]"
          />
          <p className="text-muted-foreground mt-1 text-right text-xs">
            {text.length}/{MAX_TEXT}
          </p>
          <label htmlFor="review-name" className="mt-2 block font-bold">
            Username
          </label>
          <input
            id="review-name"
            required
            minLength={2}
            maxLength={MAX_USERNAME}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="nickname"
            placeholder="How we show your name"
            className="border-input bg-background focus-visible:ring-ring/50 mt-2 h-12 w-full rounded-xl border px-3 text-base outline-none focus-visible:ring-[3px]"
          />
          <p className="text-muted-foreground mt-1 text-sm">
            Shown publicly next to your post. Use a nickname if you like.
          </p>
          <Button
            type="submit"
            size="lg"
            className="mt-4 h-12 w-full rounded-full text-base font-semibold"
            disabled={status === "sending"}
          >
            <MessageSquarePlus aria-hidden="true" />
            {status === "sending" ? "Posting..." : "Post"}
          </Button>
          <p role="status" className="mt-2 min-h-5 text-sm">
            {status === "sent" && "Thanks! Your post is up."}
            {status === "invalid" &&
              "Please write at least a few words, and a username of letters or numbers."}
            {status === "too-many" &&
              "That's 5 posts today. Come back tomorrow for more."}
            {status === "error" &&
              "Couldn't post. Check your connection and try again."}
          </p>
        </form>
      ) : (
        <div className="bg-primary-soft mt-6 rounded-2xl p-4">
          <p className="font-medium">
            Open Lanzo to post and vote. Your Lanzo account keeps it to one vote
            per person.
          </p>
          <Button asChild className="mt-3 h-11 rounded-full px-5 font-semibold">
            <Link href="/learn">Open Lanzo</Link>
          </Button>
        </div>
      )}

      <div
        role="tablist"
        aria-label="Order"
        className="bg-muted mt-8 inline-flex rounded-full p-1"
      >
        {(["top", "new"] as const).map((s) => (
          <button
            key={s}
            role="tab"
            type="button"
            aria-selected={sort === s}
            onClick={() => load(s)}
            className={cn(
              "focus-visible:ring-ring/50 h-10 rounded-full px-5 text-sm font-semibold outline-none focus-visible:ring-[3px]",
              sort === s
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground",
            )}
          >
            {s === "top" ? "Most voted" : "Newest"}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="text-muted-foreground mt-6">
          No posts yet. Be the first to tell us what you want.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((r) => (
            <li
              key={r.id}
              className="bg-card flex gap-3 rounded-2xl border p-4 shadow-sm"
            >
              <button
                type="button"
                onClick={() => vote(r.id)}
                disabled={!signedIn}
                aria-pressed={r.voted}
                aria-label={`${r.voted ? "Remove your vote" : "Agree"}: ${r.votes} ${r.votes === 1 ? "vote" : "votes"}`}
                className={cn(
                  "focus-visible:ring-ring/50 flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-xl border text-sm font-bold outline-none focus-visible:ring-[3px] disabled:opacity-70",
                  r.voted
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-background text-foreground",
                )}
              >
                <ChevronUp className="size-5" aria-hidden="true" />
                {r.votes}
              </button>
              <div className="min-w-0 flex-1">
                <p className="leading-relaxed break-words whitespace-pre-line">
                  {r.text}
                </p>
                <p className="text-muted-foreground mt-2 text-sm">
                  <span className="text-foreground font-semibold">
                    {r.username}
                  </span>
                  {r.mine && " (you)"} · {ago(r.createdAt)}
                </p>
                {r.reply && (
                  <p className="bg-primary-soft text-primary-ink mt-3 rounded-xl px-3 py-2 text-sm">
                    <span className="font-bold">Lanzo team:</span> {r.reply}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
