"use client";

import { type Cue, HAPTICS } from "@/lib/mascot/mascot";

/**
 * Sound and vibration for real moments (a tick, a right answer, a finished
 * lesson). One place for both, so the iPhone and Android apps can swap in
 * native haptics later without touching any screen.
 *
 * - Sounds are short files in /public/sounds, loaded once and cached, so they
 *   also work offline inside the app.
 * - Sound is on unless the learner turns it off. On iPhone it's "ambient":
 *   it follows the silent switch and never stops their music.
 * - Vibration never runs when the learner asked for less motion.
 */

const SOUND_KEY = "obapp:sound";
// The files are already balanced against each other (see
// scripts/sounds/make_sounds.py), so they play at their own level.
const VOLUME = 1;

export function soundOn() {
  try {
    return localStorage.getItem(SOUND_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSoundOn(on: boolean) {
  try {
    localStorage.setItem(SOUND_KEY, on ? "on" : "off");
  } catch {
    // Storage blocked (private mode): the setting just isn't remembered.
  }
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  if (document.documentElement.dataset.motion === "reduce") return true;
  return (
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

/** The native app (Capacitor) exposes its plugins here; the web has none. */
type NativeHaptics = {
  impact?: (o: { style: "LIGHT" | "MEDIUM" | "HEAVY" }) => Promise<void>;
  notification?: (o: { type: "SUCCESS" | "WARNING" }) => Promise<void>;
};
function nativeHaptics(): NativeHaptics | null {
  const cap = (
    window as unknown as {
      Capacitor?: {
        isNativePlatform?: () => boolean;
        Plugins?: { Haptics?: NativeHaptics };
      };
    }
  ).Capacitor;
  return cap?.isNativePlatform?.() ? (cap.Plugins?.Haptics ?? null) : null;
}

export function haptic(cueOrPattern: Cue | number | number[] = 12) {
  if (typeof window === "undefined" || prefersReducedMotion()) return;
  const native = typeof cueOrPattern === "string" ? nativeHaptics() : null;
  if (native && typeof cueOrPattern === "string") {
    const cue = cueOrPattern;
    if (cue === "wrong") void native.notification?.({ type: "WARNING" });
    else if (cue === "complete" || cue === "unlock" || cue === "milestone")
      void native.notification?.({ type: "SUCCESS" });
    else
      void native.impact?.({ style: cue === "correct" ? "MEDIUM" : "LIGHT" });
    return;
  }
  const pattern =
    typeof cueOrPattern === "string" ? HAPTICS[cueOrPattern] : cueOrPattern;
  navigator.vibrate?.(pattern);
}

let ctx: AudioContext | null = null;
const buffers = new Map<Cue, Promise<AudioBuffer | null>>();

function audio(): AudioContext | null {
  if (ctx) return ctx;
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  // iPhone (Safari 17+): follow the silent switch and mix with music.
  const session = (navigator as unknown as { audioSession?: { type: string } })
    .audioSession;
  if (session) session.type = "ambient";
  ctx = new Ctx();
  return ctx;
}

function load(cue: Cue) {
  let p = buffers.get(cue);
  if (!p) {
    const c = audio();
    p = c
      ? fetch(`/sounds/${cue}.mp3`)
          .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
          .then((b) => c.decodeAudioData(b))
          .catch(() => null)
      : Promise.resolve(null);
    buffers.set(cue, p);
  }
  return p;
}

/** Fetch sounds ahead of time so the first one plays without a delay. */
export function preloadSounds(cues: Cue[]) {
  if (typeof window === "undefined" || !soundOn()) return;
  cues.forEach((c) => void load(c));
}

/** Play a sound (if sound is on). Never throws, never blocks. */
export function playSound(cue: Cue) {
  if (typeof window === "undefined" || !soundOn()) return;
  const c = audio();
  if (!c) return;
  if (c.state === "suspended") void c.resume();
  void load(cue).then((buf) => {
    if (!buf) return;
    const src = c.createBufferSource();
    const gain = c.createGain();
    gain.gain.value = VOLUME;
    src.buffer = buf;
    src.connect(gain).connect(c.destination);
    src.start();
  });
}

/**
 * Phones only allow sound and vibration after the learner has tapped the
 * page. Before that (a medal shown as Home opens), stay quiet instead of
 * trying and failing.
 */
function mayPlay() {
  const activation = (
    navigator as unknown as { userActivation?: { hasBeenActive: boolean } }
  ).userActivation;
  return activation ? activation.hasBeenActive : true;
}

/** A moment: its sound and its vibration together. */
export function feedback(cue: Cue) {
  if (typeof window === "undefined" || !mayPlay()) return;
  playSound(cue);
  haptic(cue);
}
