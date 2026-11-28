import { Search } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Tr } from "./i18n";

/** The frame of every tab screen: same width, same header, same spacing. */
export function Screen({
  title,
  eyebrow,
  search = false,
  wide = false,
  children,
}: {
  title: ReactNode;
  eyebrow?: ReactNode;
  search?: boolean;
  /** Laptop only: use the full width (for grids and two columns). */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <main
      className={cn(
        "mx-auto w-full max-w-xl flex-1 px-4 pt-5 pb-[calc(7rem+env(safe-area-inset-bottom))] lg:px-10 lg:pt-10 lg:pb-16",
        wide ? "lg:max-w-6xl" : "lg:max-w-3xl",
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
        <div className="min-w-0">
          {eyebrow && (
            <p className="text-muted-foreground text-sm">{eyebrow}</p>
          )}
          <h1 className="font-display text-2xl leading-tight font-bold lg:text-3xl">
            {title}
          </h1>
        </div>
        {search && (
          <Link
            href="/learn/search"
            className="focus-visible:ring-ring/50 -mr-2 inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-[3px] lg:hidden"
          >
            <Search className="size-5" aria-hidden="true" />
            <Tr>Search</Tr>
          </Link>
        )}
      </header>
      <div className="animate-screen-in">{children}</div>
    </main>
  );
}
