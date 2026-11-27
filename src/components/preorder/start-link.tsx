"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

import { track } from "@/lib/analytics";

/** Where "Start free" goes. Every start button on the home page uses it. */
export const START_HREF = "/learn";

/**
 * The home page's "Start free" link. Every way into the app on this page
 * (the big buttons, the sticky bar and each route card) goes through it, so
 * they all do exactly the same thing. `from` says which one was tapped.
 */
export function StartLink({
  from,
  route,
  onClick,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & {
  from: string;
  route?: string;
}) {
  return (
    <Link
      {...props}
      href={START_HREF}
      onClick={(e) => {
        track("start_free_tapped", route ? { from, route } : { from });
        onClick?.(e);
      }}
    />
  );
}
