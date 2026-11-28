"use client";

import {
  ArrowRight,
  Bell,
  BookOpen,
  BellRing,
  Box,
  Camera,
  Clock,
  File,
  Film,
  Gauge,
  Laptop,
  Package,
  Share2,
  Shirt,
  Store,
  ThumbsUp,
  Users,
  Video,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { haptic } from "./celebrate";
import type { ComingSoonRoute } from "./preview-data";
import { useT } from "@/components/app/i18n";

const icons = {
  box: Box,
  package: Package,
  shirt: Shirt,
  camera: Camera,
  video: Video,
  film: Film,
  file: File,
  book: BookOpen,
  laptop: Laptop,
  share: Share2,
};

export function OpenRouteCard({
  href,
  name,
  outcome,
  difficulty,
  time,
  cost,
  learners,
  progress,
}: {
  href: string;
  name: string;
  outcome: string;
  difficulty: string;
  time: string;
  cost: string;
  learners: string;
  progress: number;
}) {
  const t = useT();
  return (
    <Link
      href={href}
      className="group bg-card focus-visible:ring-ring/50 block rounded-3xl border p-5 transition-shadow duration-200 ease-out outline-none hover:shadow-md focus-visible:ring-[3px]"
    >
      <div className="flex items-start gap-4">
        <span className="bg-primary-soft text-primary-ink flex size-14 shrink-0 items-center justify-center rounded-2xl">
          <Store className="size-7" aria-hidden="true" />
        </span>
        <div className="min-w-0 space-y-1">
          <p className="text-success-ink text-xs font-semibold tracking-wide uppercase">
            Open · You&apos;re {progress}% in
          </p>
          <h3 className="font-display text-xl font-bold">{name}</h3>
          <p className="text-muted-foreground text-[15px] leading-snug">
            {outcome}
          </p>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-2 text-xs">
        {[
          { Icon: Gauge, label: t("Difficulty"), value: difficulty },
          { Icon: Clock, label: t("Time"), value: time },
          { Icon: Wallet, label: t("Start cost"), value: cost },
        ].map(({ Icon, label, value }) => (
          <div key={label} className="bg-muted rounded-xl p-2.5">
            <dt className="text-muted-foreground flex items-center gap-1">
              <Icon className="size-3.5" aria-hidden="true" />
              {label}
            </dt>
            <dd className="mt-0.5 leading-snug font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
          <Users className="size-3.5" aria-hidden="true" />
          {learners} learners
        </span>
        <span className="bg-primary text-primary-foreground inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap">
          {t("View roadmap")}
          <ArrowRight
            className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

/**
 * A route that isn't written yet, shown as a teaser. "Notify me" and "Vote"
 * are local toggles in the preview; vote counts are placeholders.
 */
export function ComingSoonCard({ route }: { route: ComingSoonRoute }) {
  const t = useT();
  const [notify, setNotify] = useState(false);
  const [voted, setVoted] = useState(false);
  const Icon = icons[route.icon];

  return (
    <article className="rounded-3xl border border-dashed p-4">
      <div className="flex items-start gap-3">
        <span className="bg-muted text-muted-foreground flex size-11 shrink-0 items-center justify-center rounded-xl grayscale">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold">{route.name}</h3>
            <span className="bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-[11px] font-semibold">
              {t("Coming soon")}
            </span>
          </div>
          <p className="text-muted-foreground mt-1 text-sm leading-snug">
            {route.outcome}
          </p>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          aria-pressed={notify}
          onClick={() => {
            setNotify(!notify);
            haptic();
          }}
          className={cn(
            "focus-visible:ring-ring/50 inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full border text-sm font-semibold outline-none focus-visible:ring-[3px]",
            notify && "border-primary bg-primary-soft text-primary-ink",
          )}
        >
          {notify ? (
            <BellRing className="size-4" aria-hidden="true" />
          ) : (
            <Bell className="size-4" aria-hidden="true" />
          )}
          {notify ? t("We'll tell you") : t("Notify me")}
        </button>
        <button
          type="button"
          aria-pressed={voted}
          onClick={() => {
            setVoted(!voted);
            haptic();
          }}
          className={cn(
            "focus-visible:ring-ring/50 inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full border text-sm font-semibold outline-none focus-visible:ring-[3px]",
            voted && "border-reward bg-reward-soft text-reward-ink",
          )}
        >
          <ThumbsUp className="size-4" aria-hidden="true" />
          {voted ? t("Voted") : t("Vote next")} · {route.votes}
        </button>
      </div>
    </article>
  );
}
