"use client";

import {
  ArrowRight,
  ClipboardCheck,
  Download,
  FileText,
  Lock,
  Sheet,
  type LucideIcon,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { lessonsDoneIn } from "@/lib/learn/profile";
import { lessonHref, outlineSlugs } from "@/lib/learn/route-math";
import type { PackData, PackItem, RouteOutline } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

import { routeTone } from "./route-art";
import { useT } from "@/components/app/i18n";
import { plural } from "@/lib/i18n/translate";

const kindIcon: Record<PackItem["kind"], LucideIcon> = {
  spreadsheet: Sheet,
  template: FileText,
  checklist: ClipboardCheck,
  guide: FileText,
};
const kindLabel: Record<PackItem["kind"], string> = {
  spreadsheet: "Spreadsheet",
  template: "Template",
  checklist: "Checklist",
  guide: "Guide",
};

function fileType(name: string) {
  const ext = name.split(".").pop()?.toUpperCase();
  return ext && ext.length <= 4 ? ext : "";
}

function fileSize(bytes: number | null) {
  if (!bytes) return "";
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/** Whether the learner unlocked a pack: they confirmed its lesson's action. */
export const isUnlocked = (pack: PackData, built: Record<string, unknown>) =>
  Boolean(built[pack.unlockedBy.slug]);

/**
 * Where "Go to the lesson" leads: the route that really contains the lesson
 * (its own route first). If the lesson isn't in any published route yet, the
 * pack's route roadmap instead, so the link never ends on "page not found".
 */
export function packLink(
  pack: PackData,
  routes?: RouteOutline[],
): { href: string; label: string } | null {
  const slug = pack.unlockedBy.slug;
  if (!routes) {
    return pack.route
      ? { href: lessonHref(pack.route, slug), label: "Go to the lesson" }
      : null;
  }
  const holder =
    routes.find(
      (r) => r.slug === pack.route && outlineSlugs(r).includes(slug),
    ) ?? routes.find((r) => outlineSlugs(r).includes(slug));
  if (holder)
    return { href: lessonHref(holder.slug, slug), label: "Go to the lesson" };
  if (pack.route && routes.some((r) => r.slug === pack.route))
    return { href: `/learn/routes/${pack.route}`, label: "Go to the route" };
  return null;
}

/**
 * "Your toolkit": the packs a learner unlocks by doing real steps. Unlocked
 * packs list their files to download; locked ones say exactly which step
 * opens them.
 */
export function Toolkit({
  packs,
  built,
  route,
  routes,
  done,
}: {
  packs: PackData[];
  /** Lessons done, to put the packs of the most active routes first. */
  done?: Record<string, unknown>;
  /** Published routes, to link each locked pack to where its lesson is. */
  routes?: RouteOutline[];
  built: Record<string, unknown>;
  /** The learner's main route: its packs come first. */
  route?: string | null;
}) {
  const t = useT();
  if (!packs.length) return null;
  const unlocked = packs.filter((p) => isUnlocked(p, built));
  const locked = packs.filter((p) => !isUnlocked(p, built));
  // Locked packs of the learner's own route (and shared ones) first; other
  // routes' packs fold away so the list stays short.
  // Most active routes first (by lessons done), then the rest.
  const activity = (p: PackData) => {
    const r = routes?.find((x) => x.slug === p.route);
    return r && done ? lessonsDoneIn(r, done) : 0;
  };
  const active = locked.filter((p) => activity(p) > 0);
  const mine = [
    ...active.sort((a, b) => activity(b) - activity(a)),
    ...locked.filter(
      (p) => !active.includes(p) && (!route || !p.route || p.route === route),
    ),
  ];
  const others = locked.filter((p) => !mine.includes(p));
  const open = unlocked.length;
  return (
    <section aria-labelledby="toolkit" className="mt-8">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="toolkit" className="font-display text-lg font-bold">
          {t("Your toolkit")}
        </h2>
        <span className="text-muted-foreground text-sm tabular-nums">
          {t("{n} of {total} unlocked", { n: open, total: packs.length })}
        </span>
      </div>
      <p className="text-muted-foreground mt-1 text-base">
        {t(
          "Real templates and spreadsheets. Each pack opens when you do a real step.",
        )}
      </p>
      <ul className="mt-3 grid grid-cols-1 gap-3 min-[300px]:grid-cols-2 sm:grid-cols-3">
        {[...unlocked, ...mine].map((p) => (
          <PackTile
            key={p.slug}
            pack={p}
            open={isUnlocked(p, built)}
            routes={routes}
          />
        ))}
      </ul>
      {others.length > 0 && (
        <details className="group mt-3 rounded-2xl border">
          <summary className="focus-visible:ring-ring/50 flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 font-semibold outline-none focus-visible:ring-[3px]">
            {t("Packs for other routes ({n})", { n: others.length })}
            <ArrowRight
              className="text-muted-foreground size-4 transition-transform group-open:rotate-90"
              aria-hidden="true"
            />
          </summary>
          <ul className="grid grid-cols-2 gap-3 px-3 pb-3 sm:grid-cols-3">
            {others.map((p) => (
              <PackTile key={p.slug} pack={p} open={false} routes={routes} />
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}

/** A gift box in the route's colours: open with a glow, or shut and grey. */
function PackBox({ route, open }: { route: string | null; open: boolean }) {
  const [light, dark] = routeTone(route);
  const id = useId().replace(/:/g, "");
  const body = open ? `url(#b${id})` : "var(--muted)";
  const lid = open ? dark : "var(--border)";
  const ribbon = open ? "#FBBF24" : "var(--muted-foreground)";
  return (
    <svg viewBox="0 0 100 84" className="h-20 w-auto" aria-hidden="true">
      <defs>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      {open && (
        <>
          <circle cx={50} cy={34} r={30} fill={light} opacity={0.25} />
          <path d="M50 4 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" fill="#FBBF24" />
          <path
            d="M80 18 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z"
            fill="#FBBF24"
          />
        </>
      )}
      <rect
        x={22}
        y={44}
        width={56}
        height={36}
        rx={4}
        fill={body}
        opacity={open ? 1 : 0.9}
      />
      <g transform={open ? "rotate(-14 22 38)" : undefined}>
        <rect x={18} y={32} width={64} height={14} rx={3} fill={lid} />
        <rect x={46} y={32} width={8} height={14} fill={ribbon} />
      </g>
      <rect
        x={46}
        y={46}
        width={8}
        height={34}
        fill={ribbon}
        opacity={open ? 1 : 0.6}
      />
      {!open && (
        <g transform="translate(40 52)">
          <rect
            x={4}
            y={8}
            width={12}
            height={10}
            rx={2}
            fill="var(--muted-foreground)"
          />
          <path
            d="M6.5 8 V5 a3.5 3.5 0 0 1 7 0 V8"
            fill="none"
            stroke="var(--muted-foreground)"
            strokeWidth={2}
          />
        </g>
      )}
    </svg>
  );
}

/** One pack as a tile; tap it to see its files, or how to unlock it. */
function PackTile({
  pack: p,
  open,
  routes,
}: {
  pack: PackData;
  open: boolean;
  routes?: RouteOutline[];
}) {
  const t = useT();
  const [show, setShow] = useState(false);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (show) close.current?.focus();
  }, [show]);
  const link = open ? null : packLink(p, routes);
  return (
    <li>
      <button
        type="button"
        onClick={() => setShow(true)}
        className={cn(
          "focus-visible:ring-ring/50 flex h-full w-full flex-col items-center rounded-2xl border p-3 text-center outline-none focus-visible:ring-[3px]",
          open ? "bg-card" : "bg-card/60 border-dashed",
        )}
      >
        <PackBox route={p.route} open={open} />
        <span className="mt-1 text-sm leading-snug font-semibold">
          {p.title}
        </span>
        <span
          className={cn(
            "mt-1 text-xs font-bold tracking-wide uppercase",
            open ? "text-success-ink" : "text-muted-foreground",
          )}
        >
          {open
            ? `Open · ${p.items.length} file${p.items.length === 1 ? "" : "s"}`
            : t("Locked")}
        </span>
      </button>
      {show && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`pack-${p.slug}`}
          onKeyDown={(e) => e.key === "Escape" && setShow(false)}
          className="bg-background/80 fixed inset-0 z-50 flex items-end justify-center backdrop-blur-sm sm:items-center sm:p-4"
        >
          <div className="bg-card animate-rise-in max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:rounded-3xl">
            <div className="flex items-start justify-between gap-3">
              <PackBox route={p.route} open={open} />
              <button
                ref={close}
                type="button"
                onClick={() => setShow(false)}
                aria-label={t("Close")}
                className="text-muted-foreground focus-visible:ring-ring/50 -mt-1 -mr-2 flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px]"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <h3
              id={`pack-${p.slug}`}
              className="font-display mt-2 text-xl font-bold"
            >
              {p.title}
            </h3>
            {p.summary && (
              <p className="text-muted-foreground mt-1 text-base leading-snug">
                {p.summary}
              </p>
            )}
            {open ? (
              <ul className="mt-4 divide-y rounded-xl border">
                {p.items.map((item) => {
                  const Icon = kindIcon[item.kind];
                  const meta = [
                    t(kindLabel[item.kind]),
                    fileType(item.filename),
                    fileSize(item.size),
                  ].filter(Boolean);
                  return (
                    <li key={item.url}>
                      <a
                        href={item.url}
                        download={item.filename}
                        className="focus-visible:ring-ring/50 flex min-h-14 items-center gap-3 px-3 py-2 outline-none focus-visible:ring-[3px]"
                      >
                        <Icon
                          className="text-primary-ink size-5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-base leading-snug font-medium">
                            {item.title}
                          </span>
                          <span className="text-muted-foreground block text-sm">
                            {meta.join(" · ")}
                          </span>
                        </span>
                        <Download
                          className="text-muted-foreground size-5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="sr-only">{t("Download")}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <>
                <p className="bg-muted mt-4 rounded-2xl p-4 text-base leading-snug">
                  <Lock
                    className="text-muted-foreground mr-1.5 inline size-4 align-text-bottom"
                    aria-hidden="true"
                  />
                  {plural(
                    t,
                    p.items.length,
                    "{n} file inside. To open it, do the real action in “{lesson}” and tick it.",
                    "{n} files inside. To open it, do the real action in “{lesson}” and tick it.",
                    { lesson: p.unlockedBy.title },
                  )}
                </p>
                {link && (
                  <Link
                    href={link.href}
                    className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-4 flex h-12 items-center justify-center gap-2 rounded-full font-semibold outline-none focus-visible:ring-[3px]"
                  >
                    {t(link.label)}
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </li>
  );
}
