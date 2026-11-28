"use client";

import { WifiOff } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { useT } from "@/components/app/i18n";

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

/**
 * Lets the app open without a connection (see public/sw.js) and says so
 * plainly when the phone is offline, instead of taps that do nothing.
 */
export function OfflineSupport() {
  const t = useT();
  const online = useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .catch(() => {
        // The app still works online without it.
      });
  }, []);

  if (online) return null;
  return (
    <div
      role="status"
      className="bg-heads-up-soft text-foreground fixed inset-x-0 top-0 z-50 flex items-center justify-center gap-2 px-4 py-2 pt-[max(0.5rem,env(safe-area-inset-top))] text-center text-sm font-medium"
    >
      <WifiOff className="size-4 shrink-0" aria-hidden="true" />
      {t(
        "You're offline. Lessons you opened before still work, and your ticks are saved on this phone.",
      )}
    </div>
  );
}
