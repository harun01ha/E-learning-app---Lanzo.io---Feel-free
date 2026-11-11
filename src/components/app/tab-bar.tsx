"use client";

import { BarChart3, Compass, Home, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const tabs = [
  { href: "/learn", label: "Home", Icon: Home },
  { href: "/learn/routes", label: "Routes", Icon: Compass },
  { href: "/learn/progress", label: "Progress", Icon: BarChart3 },
  { href: "/learn/profile", label: "Profile", Icon: UserRound },
];

/** Lesson pages and the quiz are focused flows, so they hide the tab bar. */
export function isLessonPath(path: string) {
  return (
    /^\/learn\/routes\/[^/]+\/[^/]+/.test(path) ||
    path.startsWith("/learn/quiz")
  );
}

function activeTab(path: string) {
  if (path.startsWith("/learn/routes") || path.startsWith("/learn/search"))
    return "/learn/routes";
  if (path.startsWith("/learn/progress")) return "/learn/progress";
  if (path.startsWith("/learn/profile")) return "/learn/profile";
  return "/learn";
}

/**
 * The same four tabs, in the same place, on every screen. Each has an icon
 * and a word, so nobody has to guess what an icon means.
 */
export function TabBar() {
  const path = usePathname();
  if (isLessonPath(path)) return null;
  const active = activeTab(path);
  return (
    <nav
      aria-label="Main"
      className="bg-background/95 fixed inset-x-0 bottom-0 z-20 border-t pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="mx-auto flex max-w-xl">
        {tabs.map(({ href, label, Icon }) => {
          const on = href === active;
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "focus-visible:ring-ring/50 flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-inset",
                  on ? "text-primary-ink" : "text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-14 items-center justify-center rounded-full transition-colors duration-200",
                    on && "bg-primary-soft",
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
