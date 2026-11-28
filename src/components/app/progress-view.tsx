"use client";

import {
  BookOpen,
  Check,
  Compass,
  Flame,
  Hammer,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ProgressRing } from "@/components/learn/progress";
import { outlineSlugs, percentDone } from "@/lib/learn/route-math";
import { lessonsDoneIn } from "@/lib/learn/profile";
import type { Badge } from "@/lib/learn/rewards";
import { RANKS, XP, type Level, type XpBreakdown } from "@/lib/learn/xp";
import type { PackData, RouteOutline } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

import { useJourney } from "./journey";
import { useProgress } from "./progress";
import { Medal } from "./medal";
import { RouteArt } from "./route-art";
import { Shark } from "./shark";
import { Toolkit } from "./toolkit";
import { useRewards } from "./use-rewards";
import { useLocale, useT } from "@/components/app/i18n";
import { INTL_LOCALE } from "@/lib/i18n/locales";

/**
 * Progress: everything the learner has done, in one place and in the same
 * words as the rest of the app (lessons, actions, phases, packs, badges).
 * Home only shows the next step and this week.
 */
export function ProgressView({
  routes,
  setup,
  packs,
}: {
  routes: RouteOutline[];
  setup: RouteOutline | null;
  packs: PackData[];
}) {
  const t = useT();
  const locale = useLocale();
  const r = useRewards(routes, setup);
  const progress = useProgress();
  const journey = useJourney();
  if (!r || !progress)
    return <div className="bg-muted mt-6 h-48 animate-pulse rounded-3xl" />;

  const done = progress.done;
  // Most active route first.
  const started = routes
    .filter((x) => progress.routes[x.slug])
    .sort((a, b) => lessonsDoneIn(b, done) - lessonsDoneIn(a, done));
  const earned = r.badges.filter((b) => b.earned).length;
  const medals = r.routeMedals.map((m) => ({
    ...m.medal,
    how: m.medal.earned ? m.medal.how : t("Finish the free part for bronze."),
  }));
  const built = Object.entries(progress.built)
    .sort((a, b) => b[1].day.localeCompare(a[1].day))
    .slice(0, 5);

  if (!started.length && r.record.lessons === 0)
    return (
      <div className="mt-6 rounded-3xl border border-dashed p-6 text-center">
        <Shark moment="empty" size="md" layout="stack" />
        <p className="text-muted-foreground mt-4 text-base">
          {t(
            "Your level, medals and toolkit show up here after your first lesson.",
          )}
        </p>
        <Link
          href="/learn"
          className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-5 inline-flex h-12 items-center gap-2 rounded-full px-5 font-semibold outline-none focus-visible:ring-[3px]"
        >
          <Compass className="size-5" aria-hidden="true" />
          {t("Take my first step")}
        </Link>
      </div>
    );

  return (
    <>
      <LevelCard level={r.level} xp={r.xp} />

      <section aria-labelledby="recap" className="mt-4">
        <h2 id="recap" className="sr-only">
          {t("Your recap")}
        </h2>
        <ul className="grid grid-cols-3 gap-3">
          <RecapTile
            Icon={BookOpen}
            value={r.record.lessons}
            label={r.record.lessons === 1 ? t("lesson") : t("lessons")}
            tone="bg-sky-500"
          />
          <RecapTile
            Icon={Hammer}
            value={r.record.actions}
            label={
              r.record.actions === 1 ? t("real action") : t("real actions")
            }
            tone="bg-orange-500"
          />
          <RecapTile
            Icon={Flame}
            value={r.streak.weeks}
            label={
              r.streak.weeks === 1 ? t("week on plan") : t("weeks on plan")
            }
            tone="bg-rose-500"
          />
        </ul>
      </section>

      {built.length > 0 && (
        <section aria-labelledby="wins" className="mt-8">
          <h2 id="wins" className="font-display text-lg font-bold">
            {t("Latest wins")}
          </h2>
          <ol className="mt-3">
            {built.slice(0, 3).map(([slug, b], i, list) => (
              <li key={slug} className="relative flex gap-3 pb-4 last:pb-0">
                {i < list.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="bg-border absolute top-8 bottom-0 left-[0.875rem] w-0.5"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="bg-success text-success-foreground flex size-7 shrink-0 items-center justify-center rounded-full"
                >
                  <Check className="size-4" strokeWidth={3} />
                </span>
                <span className="min-w-0 pt-0.5">
                  <span className="block leading-snug font-semibold">
                    {b.outcome || b.title}
                  </span>
                  <span className="text-muted-foreground block text-sm">
                    {shortDay(b.day, INTL_LOCALE[locale])}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {started.length > 0 && (
        <section aria-labelledby="routes" className="mt-8">
          <h2 id="routes" className="font-display text-lg font-bold">
            {started.length === 1 ? t("Your route") : t("Your routes")}
          </h2>
          <ul className="mt-3 space-y-3">
            {started.map((route) => {
              const percent = percentDone(outlineSlugs(route), done);
              const medal = r.routeMedals.find(
                (m) => m.route === route.slug,
              )?.medal;
              return (
                <li key={route.slug}>
                  <Link
                    href={`/learn/routes/${route.slug}`}
                    className="bg-card focus-visible:ring-ring/50 flex items-center gap-3 rounded-2xl border p-3 outline-none focus-visible:ring-[3px]"
                  >
                    <RouteArt slug={route.slug} className="size-14 shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{route.name}</span>
                      <span className="text-reward-ink block text-sm font-semibold">
                        {medal?.tier
                          ? t(`${TIER_NAMES[medal.tier]} medal`)
                          : t("Medal: finish the free part")}
                      </span>
                    </span>
                    <ProgressRing
                      value={percent}
                      size={52}
                      stroke={5}
                      label={t("{route} progress", { route: route.name })}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {medals.length > 0 && (
        <section aria-labelledby="medals" className="mt-8">
          <h2 id="medals" className="font-display text-lg font-bold">
            {t("Route medals")}
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            {t(
              "One per route. Bronze for the free part, silver for half the route, gold for all of it.",
            )}
          </p>
          <BadgeGrid badges={medals} />
        </section>
      )}

      <section aria-labelledby="badges" className="mt-8">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="badges" className="font-display text-lg font-bold">
            {t("Badges")}
          </h2>
          <span className="text-muted-foreground text-sm tabular-nums">
            {t("{n} of {total}", { n: earned, total: r.badges.length })}
          </span>
        </div>
        <p className="text-muted-foreground mt-1 text-sm">
          {t("Hard on purpose. Each level takes real, steady work.")}
        </p>
        <BadgeGrid badges={r.badges} />
      </section>

      <Toolkit
        done={done}
        packs={packs}
        built={r.built}
        route={journey?.chosen}
        routes={routes}
      />
    </>
  );
}

const MEDALS_SHOWN = 6;

function BadgeGrid({ badges }: { badges: Badge[] }) {
  const t = useT();
  const [all, setAll] = useState(false);
  const tierName = TIER_NAMES;
  // Earned first, then the ones still to win, in their usual order.
  const sorted = [
    ...badges.filter((b) => b.earned),
    ...badges.filter((b) => !b.earned),
  ];
  const shown = all ? sorted : sorted.slice(0, MEDALS_SHOWN);
  return (
    <>
      <ul className="mt-3 grid grid-cols-3 gap-2.5">
        {shown.map((b) => (
          <li
            key={b.id}
            className={cn(
              "flex flex-col items-center rounded-2xl border px-2 py-3 text-center",
              b.earned ? "bg-reward-soft border-transparent" : "bg-card",
            )}
          >
            <Medal
              id={b.id}
              earned={b.earned}
              tier={b.tier}
              preview={!b.earned}
              size={56}
              className={b.earned ? undefined : "opacity-45 grayscale-[.3]"}
            />
            <p className="mt-1.5 text-sm leading-tight font-semibold">
              {t(b.title)}
              <span className="sr-only">
                {b.earned ? t(" (earned)") : t(" (not yet)")}
              </span>
            </p>
            {b.tier ? (
              <p className="text-reward-ink mt-0.5 text-[0.65rem] font-bold tracking-wide uppercase">
                {t(tierName[b.tier])}
              </p>
            ) : null}
            <p className="text-muted-foreground mt-1 line-clamp-3 text-xs leading-snug">
              {t(b.earned && b.next ? b.next : b.how)}
            </p>
          </li>
        ))}
      </ul>
      {sorted.length > MEDALS_SHOWN && (
        <button
          type="button"
          onClick={() => setAll(!all)}
          className="text-primary-ink focus-visible:ring-ring/50 mt-2 inline-flex h-11 items-center rounded-full text-sm font-semibold outline-none focus-visible:ring-[3px]"
        >
          {all ? t("Show fewer") : t("Show all {n}", { n: sorted.length })}
        </button>
      )}
    </>
  );
}

function RecapTile({
  Icon,
  value,
  label,
  tone,
}: {
  Icon: LucideIcon;
  value: number;
  label: string;
  tone: string;
}) {
  return (
    <li className="bg-card flex flex-col items-center rounded-2xl border px-2 py-4 text-center">
      <span
        aria-hidden="true"
        className={cn(
          "flex size-10 items-center justify-center rounded-full text-white",
          tone,
        )}
      >
        <Icon className="size-5" />
      </span>
      <span className="font-display mt-2 text-2xl leading-none font-bold tabular-nums">
        {value}
      </span>
      <span className="text-muted-foreground mt-1 text-xs leading-tight">
        {label}
      </span>
    </li>
  );
}

const TIER_NAMES = ["", "Bronze", "Silver", "Gold"];

/** One colour per rank, for the level emblem and the rank ladder. */
const RANK_TONES = [
  "#38BDF8",
  "#818CF8",
  "#A78BFA",
  "#F472B6",
  "#FB923C",
  "#F59E0B",
  "#10B981",
  "#14B8A6",
  "#EF4444",
  "#EAB308",
];

/** The learner's level: XP bar to the next level, and the ranks ahead. */
function LevelCard({ level, xp }: { level: Level; xp: XpBreakdown }) {
  const t = useT();
  const locale = useLocale();
  const rankIndex = RANKS.findIndex((x) => x.name === level.rank.name);
  const [open, setOpen] = useState(false);
  const earn = [
    { label: t("Lesson finished"), xp: XP.lesson },
    { label: t("Real action confirmed"), xp: XP.action },
    { label: t("Phase finished"), xp: XP.phase },
    { label: t("Week on plan"), xp: XP.week },
    { label: t("Quick check right first try"), xp: 5 },
  ];
  return (
    <section
      aria-labelledby="level"
      className="bg-primary text-primary-foreground mt-6 rounded-3xl p-5"
    >
      <div className="flex items-center gap-4">
        <LevelEmblem n={level.level} tone={RANK_TONES[rankIndex]} />
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-wide uppercase opacity-85">
            {t("Level {n} of 100", { n: level.level })}
          </p>
          <h2
            id="level"
            className="font-display text-3xl leading-tight font-bold"
          >
            {t(level.rank.name)}
          </h2>
          <p className="text-sm opacity-90">{t(level.rank.about)}</p>
        </div>
      </div>
      <div
        role="progressbar"
        aria-label={t("Progress to level {n}", { n: level.level + 1 })}
        aria-valuenow={level.percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-5 h-4 overflow-hidden rounded-full bg-white/25"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-300 to-amber-400 transition-[width] duration-500 ease-out"
          style={{ width: `${Math.max(4, level.percent)}%` }}
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2 text-sm">
        <span className="font-semibold tabular-nums">
          {xp.total.toLocaleString(INTL_LOCALE[locale])} XP
        </span>
        <span className="tabular-nums opacity-90">
          {level.toNext !== null
            ? t("{xp} XP to level {n}", {
                xp: level.toNext.toLocaleString(INTL_LOCALE[locale]),
                n: level.level + 1,
              })
            : t("Top level reached")}
        </span>
      </div>
      {level.nextRank && (
        <p className="mt-3 text-sm opacity-90">
          {t("Next rank:")}{" "}
          <span className="font-semibold">{t(level.nextRank.name)}</span>{" "}
          {t("at level {n}.", { n: level.nextRank.from })}
        </p>
      )}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="focus-visible:ring-ring/50 mt-3 inline-flex h-11 items-center rounded-full text-sm font-semibold underline underline-offset-4 outline-none focus-visible:ring-[3px]"
      >
        {open ? t("Hide how levels work") : t("How to earn XP")}
      </button>
      {open && (
        <div className="mt-2 space-y-4">
          <ul className="space-y-1.5 text-sm">
            {earn.map((e) => (
              <li key={e.label} className="flex justify-between gap-3">
                <span>{e.label}</span>
                <span className="font-semibold tabular-nums">+{e.xp} XP</span>
              </li>
            ))}
          </ul>
          <ol
            className="grid grid-cols-2 gap-1.5 text-sm"
            aria-label={t("Ranks")}
          >
            {RANKS.map((x, i) => (
              <li
                key={x.name}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-2 py-1.5",
                  i === rankIndex ? "bg-white/20 font-semibold" : "opacity-90",
                )}
              >
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-full"
                  style={{ background: RANK_TONES[i] }}
                />
                <span className="min-w-0 flex-1">{t(x.name)}</span>
                <span className="tabular-nums opacity-85">
                  {x.from === 100 ? "100" : `${x.from}+`}
                </span>
                {i === rankIndex && (
                  <span className="sr-only">{t("(you)")}</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

/** A round emblem with the level number, in the rank's colour. */
function LevelEmblem({ n, tone }: { n: number; tone: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={76}
      height={76}
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx={50} cy={50} r={47} fill="#fff" opacity={0.95} />
      <circle cx={50} cy={50} r={39} fill={tone} />
      <ellipse
        cx={42}
        cy={30}
        rx={20}
        ry={8}
        fill="#fff"
        opacity={0.3}
        transform="rotate(-18 42 30)"
      />
      <text
        x={50}
        y={52}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={n >= 100 ? 32 : 42}
        fontWeight={800}
        fill="#fff"
      >
        {n}
      </text>
    </svg>
  );
}

function shortDay(day: string, intl: string) {
  const d = new Date(`${day}T12:00:00Z`);
  return Number.isNaN(d.getTime())
    ? day
    : d.toLocaleDateString(intl, { month: "short", day: "numeric" });
}
