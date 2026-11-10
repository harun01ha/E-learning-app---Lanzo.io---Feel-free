/**
 * Small rewards: a vibration, a chime and the reduced-motion check.
 *
 * - Vibration works in Android browsers only (iPhone browsers ignore it), and
 *   never when the device asks for reduced motion.
 * - Sound is OFF until the learner turns it on, and the choice is remembered.
 */

const SOUND_KEY = "obapp:sound";

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  // The app's own "Reduce motion" setting, or the device's.
  if (document.documentElement.dataset.motion === "reduce") return true;
  return (
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

export function haptic(pattern: number | number[] = 12) {
  if (typeof navigator === "undefined" || prefersReducedMotion()) return;
  navigator.vibrate?.(pattern);
}

export function soundOn() {
  try {
    return localStorage.getItem(SOUND_KEY) === "on";
  } catch {
    return false;
  }
}

export function setSoundOn(on: boolean) {
  try {
    localStorage.setItem(SOUND_KEY, on ? "on" : "off");
  } catch {
    // Storage blocked (private mode): the setting just isn't remembered.
  }
}

/** A short two-note chime, made in the browser, so there is no sound file. */
export function chime() {
  if (typeof window === "undefined" || !soundOn()) return;
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  [659.25, 987.77].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + i * 0.12;
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.35);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.4);
  });
  setTimeout(() => void ctx.close(), 800);
}

/** Read and write the learner's own work for the preview (browser only). */
export function loadSaved<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
