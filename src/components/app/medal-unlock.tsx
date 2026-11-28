"use client";

import { useEffect, useRef, useState } from "react";

import type { RouteOutline } from "@/lib/learn/types";

import { feedback } from "./feedback";
import { Medal } from "./medal";
import { Shark } from "./shark";
import { useRewards } from "./use-rewards";
import { useT } from "@/components/app/i18n";

/** Badges and route medals already shown to the learner on this phone. */
export const MEDALS_KEY = "obapp:medals";

/** Bumped when badges change, so old "seen" marks don't hide new ones. */
const VERSION = "v2";

type Won = {
  key: string;
  id: string;
  title: string;
  sub: string;
  tier: number;
};

function readSeen(): string[] | null {
  try {
    const raw = localStorage.getItem(MEDALS_KEY);
    if (!raw) return null;
    const keys: unknown = JSON.parse(raw);
    return Array.isArray(keys) ? keys.filter((k) => typeof k === "string") : [];
  } catch {
    return [];
  }
}

function writeSeen(keys: string[]) {
  try {
    localStorage.setItem(MEDALS_KEY, JSON.stringify(keys));
  } catch {
    // Storage blocked: it may show again, nothing else changes.
  }
}

const TIER = ["", "Bronze", "Silver", "Gold"];

/** What each route medal level was earned for. */
const ROUTE_TIER = [
  "",
  "You finished the free part of the route.",
  "You're through half the route.",
  "You finished the whole route.",
];

/**
 * The unlock moment: when a new badge or medal (or a new level of one) is earned,
 * it pops up once, with a sound, the next time Home or Progress opens.
 */
export function MedalUnlock({
  routes,
  setup,
}: {
  routes: RouteOutline[];
  setup: RouteOutline | null;
}) {
  const t = useT();
  const r = useRewards(routes, setup);
  const [shown, setShown] = useState<Won | null>(null);
  const button = useRef<HTMLButtonElement>(null);

  const won: Won[] = r
    ? [
        ...r.badges.map((b) => ({ ...b, sub: b.how })),
        ...r.routeMedals.map((m) => ({
          ...m.medal,
          title: t("{route} medal", { route: m.name }),
          sub: ROUTE_TIER[m.medal.tier ?? 0],
        })),
      ]
        .filter((b) => b.earned)
        .map((b) => ({
          key: `${VERSION}:${b.id}@${b.tier ?? 1}`,
          id: b.id,
          title: b.title,
          sub: b.sub,
          tier: b.tier ?? 0,
        }))
    : [];
  const keys = won.map((w) => w.key).join("|");

  useEffect(() => {
    if (!r || shown) return;
    const seen = readSeen();
    // First time on this phone, or first time with the harder medals of
    // 2026-11-25: what's already earned isn't news.
    if (seen === null || !seen.includes(VERSION)) {
      writeSeen([VERSION, ...won.map((w) => w.key)]);
      return;
    }
    const fresh = won.find((w) => !seen.includes(w.key));
    if (!fresh) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- earned medals are only known in the browser
    setShown(fresh);
    feedback("unlock");
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `keys` stands for the earned list
  }, [keys, shown, r === null]);

  useEffect(() => {
    if (shown) button.current?.focus();
  }, [shown]);

  if (!shown) return null;
  const close = () => {
    writeSeen([...(readSeen() ?? []), shown.key]);
    setShown(null);
  };
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="medal-title"
      className="bg-background/80 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="bg-card animate-rise-in w-full max-w-sm rounded-3xl border p-6 text-center shadow-xl">
        <p className="text-reward-ink text-xs font-bold tracking-wide uppercase">
          {shown.id.endsWith(":medal") ? t("New medal") : t("New badge")}
          {shown.tier > 0 ? ` · ${t(TIER[shown.tier])}` : ""}
        </p>
        <div className="mt-4 flex justify-center">
          <span className="animate-shark-pop rounded-full">
            <Medal id={shown.id} earned tier={shown.tier} size={132} />
          </span>
        </div>
        <h2
          id="medal-title"
          className="font-display mt-4 text-2xl leading-tight font-bold"
        >
          {t(shown.title)}
        </h2>
        <p className="text-muted-foreground mt-1 text-base">{t(shown.sub)}</p>
        <Shark
          moment="milestone"
          pose="win"
          line="You earned that one. On to the next."
          size="sm"
          className="mt-4 justify-center text-left"
        />
        <button
          ref={button}
          type="button"
          onClick={close}
          className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-5 inline-flex h-12 w-full items-center justify-center rounded-full font-semibold outline-none focus-visible:ring-[3px]"
        >
          {t("Nice!")}
        </button>
      </div>
    </div>
  );
}
