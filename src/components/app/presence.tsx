"use client";

import { useEffect } from "react";

import { stopCountingThisBrowser } from "@/lib/analytics";

const EVERY_MS = 60_000;

/**
 * Tells the server "still here" about once a minute while the app is on
 * screen and the learner is signed in, so the admin dashboard can show who
 * is using the app right now. Nothing is sent while the app is hidden.
 */
export function Presence() {
  useEffect(() => {
    let stopped = false;
    const ping = async () => {
      if (stopped || document.visibilityState !== "visible") return;
      const res = await fetch("/api/presence", {
        method: "POST",
        cache: "no-store",
      }).catch(() => null);
      // Offline: try again next minute.
      if (!res?.ok) return;
      // Not signed in: nothing to report until the next page load.
      if (res.status === 204) {
        stopped = true;
        return;
      }
      const body = (await res.json().catch(() => null)) as {
        staff?: boolean;
      } | null;
      if (body?.staff) stopCountingThisBrowser();
    };
    void ping();
    const timer = setInterval(() => void ping(), EVERY_MS);
    const onShow = () => {
      if (document.visibilityState === "visible") void ping();
    };
    document.addEventListener("visibilitychange", onShow);
    return () => {
      stopped = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onShow);
    };
  }, []);
  return null;
}
