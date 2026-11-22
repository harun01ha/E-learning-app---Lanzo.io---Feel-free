"use client";

import { MoreVertical, Share, SquarePlus, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { localDay } from "@/lib/learn/local-day";
import { isNativeApp } from "./native";

const DISMISS_KEY = "obapp:install-dismissed";

type Platform = "ios" | "android" | "other";

// Chrome on Android offers its own install button through this event.
type InstallPrompt = Event & { prompt: () => Promise<void> };

function detect(): { installed: boolean; platform: Platform } {
  const ua = navigator.userAgent;
  const installed =
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  const ios =
    /iPhone|iPad|iPod/.test(ua) ||
    (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
  return {
    installed,
    platform: ios ? "ios" : /Android/.test(ua) ? "android" : "other",
  };
}

function Steps({ platform }: { platform: Platform }) {
  if (platform === "ios")
    return (
      <ol className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>1. Open this page in Safari.</li>
        <li>
          2. Tap Share{" "}
          <Share
            className="inline size-4 align-text-bottom"
            aria-label="(the square with an arrow)"
          />{" "}
          at the bottom of the screen.
        </li>
        <li>
          3. Scroll down, tap{" "}
          <SquarePlus
            className="inline size-4 align-text-bottom"
            aria-hidden="true"
          />{" "}
          <span className="font-semibold">Add to Home Screen</span>, then tap
          Add.
        </li>
        <li>
          4. Open Lanzo from your home screen. The first time, copy your invite
          link from your message and paste it there to sign in. Your progress
          comes with you.
        </li>
      </ol>
    );
  return (
    <ol className="mt-3 space-y-2 text-sm leading-relaxed">
      <li>
        1. In Chrome, tap the menu{" "}
        <MoreVertical
          className="inline size-4 align-text-bottom"
          aria-label="(three dots)"
        />{" "}
        at the top right.
      </li>
      <li>
        2. Tap <span className="font-semibold">Add to Home screen</span> (or{" "}
        <span className="font-semibold">Install app</span>), then Install.
      </li>
      <li>3. Open Lanzo from your home screen.</li>
    </ol>
  );
}

/**
 * Shows friends how to put Lanzo on their home screen, so it opens full
 * screen like an app. Hidden once it runs from the home screen, or when
 * dismissed. `always` keeps it visible (for Profile).
 */
export function InstallCard({ always = false }: { always?: boolean }) {
  const [state, setState] = useState<{
    installed: boolean;
    platform: Platform;
    dismissed: boolean;
  } | null>(null);
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(DISMISS_KEY) !== null;
    } catch {
      // Storage blocked: show it.
    }
    // Reads the browser once after the first paint, which the server can't.
    // Inside the iPhone app it's already an app: nothing to install.
    const d = detect();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({ ...d, installed: d.installed || isNativeApp(), dismissed });
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPrompt(e as InstallPrompt);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (!state || state.installed || (!always && state.dismissed)) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, localDay());
    } catch {
      // Storage blocked: it shows again next time.
    }
    setState({ ...state, dismissed: true });
  };

  return (
    <section
      aria-labelledby="install-title"
      className="bg-card relative mt-6 rounded-3xl border p-4"
    >
      {!always && (
        <button
          type="button"
          onClick={dismiss}
          aria-label="Hide this tip"
          className="text-muted-foreground focus-visible:ring-ring/50 absolute top-2 right-2 flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px]"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      )}
      <div className="flex items-center gap-3 pr-10">
        <Image
          src="/brand/lanzo-icon-192.png"
          alt=""
          width={48}
          height={48}
          className="size-12 shrink-0 rounded-xl"
        />
        <div className="min-w-0">
          <h2 id="install-title" className="font-display font-bold">
            Add Lanzo to your home screen
          </h2>
          <p className="text-muted-foreground text-sm">
            It opens full screen, like an app.
          </p>
        </div>
      </div>
      {prompt ? (
        <button
          type="button"
          onClick={async () => {
            await prompt.prompt().catch(() => undefined);
            setPrompt(null);
          }}
          className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-4 inline-flex h-12 w-full items-center justify-center rounded-full font-semibold outline-none focus-visible:ring-[3px]"
        >
          Add to home screen
        </button>
      ) : open || always ? (
        <Steps platform={state.platform} />
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          className="focus-visible:ring-ring/50 mt-4 inline-flex h-12 w-full items-center justify-center rounded-full border font-semibold outline-none focus-visible:ring-[3px]"
        >
          Show me how
        </button>
      )}
    </section>
  );
}
