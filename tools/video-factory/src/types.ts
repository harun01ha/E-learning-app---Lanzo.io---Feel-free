// A video "spec" is one JSON file in videos/. Claude writes these in batches.
// The make script adds `audio` and `frames` to each scene after it records
// the voice, so the video is always exactly as long as the voice-over.

import type { Art } from "./Figures";

export type Pose =
  | "hello"
  | "go"
  | "win"
  | "pack"
  | "new-order"
  | "encouraging"
  | "oops"
  | "thinking"
  | "welcome-back"
  | "rest"
  | "main";

type SceneBase = {
  /** What the voice says. Defaults to the on-screen text. */
  say?: string;
  /** Which Lanzo pose to show. Leave out for no mascot. */
  pose?: Pose;
  /** How long to show the scene when there is no voice. */
  seconds?: number;
  /** Filled in by the make script. */
  audio?: string;
  frames?: number;
  /** Word start times in seconds (from the voice), for exact subtitles. */
  words?: { w: string; t: number }[];
};

// On-screen text: wrap words in *stars* to colour them gold.
export type Scene =
  | (SceneBase & { kind: "hook"; text: string })
  | (SceneBase & { kind: "point"; label: string; text: string })
  | (SceneBase & { kind: "list"; title: string; items: string[] })
  | (SceneBase & { kind: "myth"; myth: string; truth: string })
  | (SceneBase & { kind: "number"; value: string; text: string })
  | (SceneBase & { kind: "cta"; text: string })
  // Runify-style meme: one picture, one short relatable line on top.
  // `image` is a file in assets/ (your own photo, a free stock photo, or an
  // AI picture with no real-looking people). Without it, Lanzo fills the frame.
  | (SceneBase & { kind: "meme"; text: string; image?: string })
  // App showcase: one big word over a phone showing a real app screenshot
  // (assets/app/...). Tall screenshots scroll slowly.
  | (SceneBase & { kind: "screen"; text: string; image: string })
  // Black-and-white stick-figure story (see Figures.tsx), with a line on top.
  // `labels` name the two sides / counters, e.g. ["Perfectionist", "Action taker"].
  | (SceneBase & {
      kind: "figure";
      art: Art;
      text?: string;
      labels?: string[];
      count?: number;
    })
  // Full-screen free stock footage (assets/footage/...), darkened, one line on top.
  | (SceneBase & { kind: "broll"; video: string; text?: string })
  // Lock-in timer: a big clock running from `from` to `to` (minutes) over
  // footage or the desk figure. `label` e.g. "Day 12 · lock in".
  | (SceneBase & {
      kind: "timer";
      label: string;
      from?: number;
      to: number;
      text?: string;
      video?: string;
    })
  // Ending: the latest app screens in a phone, the slogan and lanzo.io.
  | (SceneBase & { kind: "outro"; images: string[]; text?: string });

export type VideoSpec = {
  id: string;
  /** Kokoro voice, e.g. am_michael, af_heart, bf_emma. "none" = no voice
   * (add a trending sound inside TikTok instead). */
  voice?: string;
  speed?: number;
  /** "mono" = black and white, cinematic (no sound effects, no progress bar). */
  theme?: "dark" | "light" | "mono";
  /** Background music: "rise" | "night" | "focus" (made by scripts/music.py)
   * or a file name in assets/music/ (e.g. a free Pixabay track). */
  music?: string;
  /** Music loudness under the voice, 0 to 1. Default 0.12. */
  musicVolume?: number;
  /** Show burned-in captions (on by default). */
  captions?: boolean;
  scenes: Scene[];
};
