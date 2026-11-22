"use client";

import { useEffect } from "react";

import { isNativeApp } from "./native";

/**
 * Small things only the iPhone app needs: the clock and battery at the top
 * match the app's light or dark look (including the in-app theme setting).
 * Renders nothing; does nothing in a browser.
 */
export function NativeShell() {
  useEffect(() => {
    if (!isNativeApp()) return;
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = async () => {
      const theme = root.dataset.theme;
      const dark = theme === "dark" || (theme !== "light" && media.matches);
      try {
        const { StatusBar, Style } = await import("@capacitor/status-bar");
        await StatusBar.setStyle({ style: dark ? Style.Dark : Style.Light });
      } catch {
        // Cosmetic only.
      }
    };
    void apply();
    media.addEventListener("change", apply);
    const watch = new MutationObserver(apply);
    watch.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      media.removeEventListener("change", apply);
      watch.disconnect();
    };
  }, []);
  return null;
}
