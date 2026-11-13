"use client";

import { readJson, useStored, writeJson } from "./local-store";
import { SETTINGS_KEY_NAME as SETTINGS_KEY } from "./settings-key";

/**
 * Reading settings. They are applied as data attributes on <html>, which
 * the CSS in globals.css reads. An inline script (SETTINGS_SCRIPT, in the
 * root layout) applies them before the first paint, so there's no flash.
 */

export type Settings = {
  theme: "system" | "light" | "dark";
  text: "normal" | "large" | "xl";
  font: "default" | "easy";
  motion: "system" | "reduce";
  focus: boolean;
  /** Show the shark mascot. */
  mascot: boolean;
};

export const defaultSettings: Settings = {
  theme: "system",
  text: "normal",
  font: "default",
  motion: "system",
  focus: false,
  mascot: true,
};

export function useSettings() {
  return useStored<Settings>(SETTINGS_KEY, defaultSettings);
}

export function updateSettings(change: Partial<Settings>) {
  const next = { ...readJson(SETTINGS_KEY, defaultSettings), ...change };
  writeJson(SETTINGS_KEY, next);
  applySettings(next);
}

export function applySettings(s: Settings) {
  const d = document.documentElement.dataset;
  d.theme = s.theme;
  d.text = s.text;
  d.font = s.font;
  d.motion = s.motion;
}
