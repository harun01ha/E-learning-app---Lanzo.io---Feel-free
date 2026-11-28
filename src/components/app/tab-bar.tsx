"use client";

import {
  BarChart3,
  Compass,
  Home,
  ListChecks,
  Map,
  Search,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { SETUP_SLUG } from "@/lib/learn/route-math";
import { cn } from "@/lib/utils";

import { haptic } from "./feedback";
import { useT } from "./i18n";
import { useJourney } from "./journey";
import { useProgress } from "./progress";

const ROUTES = "/learn/routes";

/**
 * The middle of the app is the learner's own route: once they have one, the
 * second tab opens its map directly ("Route"). Before that it lists all the
 * routes ("Explore"). All routes stay one tap away from the map.
 */
function tabsFor(route: string | null) {
  return [
    { key: "/learn", href: "/learn", label: "Home", Icon: Home },
    route
      ? { key: ROUTES, href: `${ROUTES}/${route}`, label: "Route", Icon: Map }
      : { key: ROUTES, href: ROUTES, label: "Explore", Icon: Compass },
    {
      key: "/learn/todo",
      href: "/learn/todo",
      label: "To-do",
      Icon: ListChecks,
    },
    {
      key: "/learn/progress",
      href: "/learn/progress",
      label: "Progress",
      Icon: BarChart3,
    },
    {
      key: "/learn/profile",
      href: "/learn/profile",
      label: "Profile",
      Icon: UserRound,
    },
  ];
}

/** Lesson pages and the quiz are focused flows, so they hide the tab bar. */
export function isLessonPath(path: string) {
  return (
    /^\/learn\/routes\/[^/]+\/[^/]+/.test(path) ||
    path.startsWith("/learn/quiz") ||
    path.startsWith("/learn/premium")
  );
}

function activeTab(path: string) {
  if (path.startsWith("/learn/todo")) return "/learn/todo";
  if (path.startsWith("/learn/routes") || path.startsWith("/learn/search"))
    return "/learn/routes";
  if (
    path.startsWith("/learn/progress") ||
    path.startsWith("/learn/achievements")
  )
    return "/learn/progress";
  if (path.startsWith("/learn/profile")) return "/learn/profile";
  return "/learn";
}

/**
 * The same five tabs, in the same place, on every screen. Each has an icon
 * and a word, so nobody has to guess what an icon means. Phones get a bar at
 * the bottom; laptops get the same five as a menu on the left.
 */
export function TabBar() {
  const path = usePathname();
  const journey = useJourney();
  const progress = useProgress();
  const t = useT();
  if (isLessonPath(path)) return null;
  const active = activeTab(path);
  // The route of the last lesson opened (not the setup), else the chosen one.
  const last = progress?.last?.route;
  const route = last && last !== SETUP_SLUG ? last : (journey?.chosen ?? null);
  const tabs = tabsFor(route);
  return (
    <>
      <nav
        aria-label={t("Main")}
        data-tabbar
        className="bg-background/95 fixed inset-x-0 bottom-0 z-20 border-t pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      >
        <ul className="mx-auto flex max-w-xl">
          {tabs.map(({ key, href, label, Icon }) => {
            const on = key === active;
            return (
              <li key={key} className="min-w-0 flex-1">
                <Link
                  href={href}
                  aria-current={on ? "page" : undefined}
                  onClick={() => !on && haptic("select")}
                  className={cn(
                    "focus-visible:ring-ring/50 flex h-16 min-w-0 flex-col items-center justify-center gap-1 text-xs font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-inset",
                    on ? "text-primary-ink" : "text-muted-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-full max-w-14 items-center justify-center rounded-full transition-colors duration-200",
                      on && "bg-primary-soft animate-tab-pop",
                    )}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="max-w-full truncate px-0.5">{t(label)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <SideMenu active={active} path={path} tabs={tabs} />
    </>
  );
}

/** Laptop and desktop: a fixed menu on the left with the same five tabs. */
function SideMenu({
  active,
  path,
  tabs,
}: {
  active: string;
  path: string;
  tabs: ReturnType<typeof tabsFor>;
}) {
  const t = useT();
  const item =
    "focus-visible:ring-ring/50 flex h-11 items-center gap-3 rounded-xl px-3 text-[0.95rem] font-medium outline-none transition-colors duration-150 focus-visible:ring-[3px]";
  return (
    <nav
      aria-label={t("Main")}
      data-sidebar
      data-tabbar
      className="bg-card fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r px-4 py-6 lg:flex"
    >
      <Link
        href="/learn"
        className="focus-visible:ring-ring/50 flex items-center gap-2.5 rounded-xl px-2 py-1 outline-none focus-visible:ring-[3px]"
      >
        <Image
          src="/brand/lanzo-icon-192.png"
          alt=""
          width={36}
          height={36}
          className="size-9 rounded-xl"
        />
        <span className="font-display text-lg leading-tight font-bold">
          Lanzo
        </span>
      </Link>

      <Link
        href="/learn/search"
        aria-current={path.startsWith("/learn/search") ? "page" : undefined}
        className="bg-muted/60 text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 mt-6 flex h-11 items-center gap-2.5 rounded-xl border px-3 text-sm outline-none focus-visible:ring-[3px]"
      >
        <Search className="size-4" aria-hidden="true" />
        {t("Search lessons")}
      </Link>

      <ul className="mt-6 space-y-1">
        {tabs.map(({ key, href, label, Icon }) => {
          const on = key === active && !path.startsWith("/learn/search");
          return (
            <li key={key}>
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  item,
                  on
                    ? "bg-primary-soft text-primary-ink font-semibold"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {t(label)}
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="text-muted-foreground mt-auto px-2 text-xs leading-relaxed">
        {t("Your progress is saved to your account.")}
      </p>
    </nav>
  );
}
