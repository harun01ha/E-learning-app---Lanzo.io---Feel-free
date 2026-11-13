"use client";

import {
  ArrowRight,
  ClipboardCheck,
  Download,
  FileText,
  Gift,
  Lock,
  Sheet,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { lessonsDoneIn } from "@/lib/learn/profile";
import { lessonHref, outlineSlugs } from "@/lib/learn/route-math";
import type { PackData, PackItem, RouteOutline } from "@/lib/learn/types";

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
          Your toolkit
        </h2>
        <span className="text-muted-foreground text-sm tabular-nums">
          {open} of {packs.length} unlocked
        </span>
      </div>
      <p className="text-muted-foreground mt-1 text-base">
        Templates, spreadsheets and checklists. Each pack opens when you confirm
        a real step in a lesson.
      </p>
      <ul className="mt-3 space-y-3">
        {[...unlocked, ...mine].map((p) => (
          <PackCard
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
            Packs for other routes ({others.length})
            <ArrowRight
              className="text-muted-foreground size-4 transition-transform group-open:rotate-90"
              aria-hidden="true"
            />
          </summary>
          <ul className="space-y-3 px-3 pb-3">
            {others.map((p) => (
              <PackCard key={p.slug} pack={p} open={false} routes={routes} />
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}

/** One pack: its files to download once unlocked, or what unlocks it. */
function PackCard({
  pack: p,
  open,
  routes,
}: {
  pack: PackData;
  open: boolean;
  routes?: RouteOutline[];
}) {
  const link = open ? null : packLink(p, routes);
  if (open)
    return (
      <li className="bg-card rounded-2xl border p-4">
        <p className="text-success-ink flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase">
          <Gift className="size-4" aria-hidden="true" />
          Unlocked
        </p>
        <h3 className="mt-1 font-semibold">{p.title}</h3>
        {p.summary && (
          <p className="text-muted-foreground mt-0.5 text-base leading-snug">
            {p.summary}
          </p>
        )}
        <ul className="mt-3 divide-y rounded-xl border">
          {p.items.map((item) => {
            const Icon = kindIcon[item.kind];
            const meta = [
              kindLabel[item.kind],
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
                  <span className="sr-only">Download</span>
                </a>
              </li>
            );
          })}
        </ul>
      </li>
    );
  return (
    <li className="flex items-start gap-3 rounded-2xl border border-dashed p-4">
      <span
        aria-hidden="true"
        className="bg-muted text-muted-foreground flex size-10 shrink-0 items-center justify-center rounded-full"
      >
        <Lock className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">
          {p.title}
          <span className="sr-only"> (locked)</span>
        </h3>
        <p className="text-muted-foreground mt-0.5 text-sm leading-snug">
          {p.items.length} file{p.items.length === 1 ? "" : "s"}. Unlock it:
          confirm the action in &ldquo;{p.unlockedBy.title}&rdquo;.
        </p>
        {link && (
          <Link
            href={link.href}
            className="text-primary-ink focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold outline-none focus-visible:ring-[3px]"
          >
            {link.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </li>
  );
}
