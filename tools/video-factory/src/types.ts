// A video "spec" is one JSON file in videos/. Claude writes these in batches.
// The make script adds `audio` and `frames` to each scene after it records
// the voice, so the video is always exactly as long as the voice-over.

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
};

// On-screen text: wrap words in *stars* to colour them gold.
export type Scene =
  | (SceneBase & { kind: "hook"; text: string })
  | (SceneBase & { kind: "point"; label: string; text: string })
  | (SceneBase & { kind: "list"; title: string; items: string[] })
  | (SceneBase & { kind: "myth"; myth: string; truth: string })
  | (SceneBase & { kind: "number"; value: string; text: string })
  | (SceneBase & {
      kind: "cta";
      text: string;
      /** Button text. Defaults to "Free on Lanzo · link in bio". */
      badge?: string;
    })
  // Lanzo talks: big mascot, the captions carry the words.
  | (SceneBase & { kind: "talk" })
  // Runify-style meme: one picture, one short relatable line on top.
  // `image` is a file in assets/ (your own photo, a free stock photo, or an
  // AI picture with no real-looking people). Without it, Lanzo fills the frame.
  | (SceneBase & { kind: "meme"; text: string; image?: string })
  // App showcase: one big word over a phone showing a real app screenshot
  // (assets/app/...). Tall screenshots scroll slowly.
  | (SceneBase & { kind: "screen"; text: string; image: string });

export type VideoSpec = {
  id: string;
  /** Kokoro voice, e.g. am_michael, af_heart, bf_emma. "none" = no voice
   * (add a trending sound inside TikTok instead). */
  voice?: string;
  speed?: number;
  theme?: "dark" | "light";
  /** Show burned-in captions (on by default). */
  captions?: boolean;
  scenes: Scene[];
};
