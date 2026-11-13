/**
 * Small rewards. Sound and vibration live in the app's feedback module; these
 * names stay for the older screens that import them from here.
 */
import { playSound } from "@/components/app/feedback";

export {
  haptic,
  prefersReducedMotion,
  setSoundOn,
  soundOn,
} from "@/components/app/feedback";

/** The "lesson done" sound. */
export function chime() {
  playSound("complete");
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
