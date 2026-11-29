// A reel spec after scripts/reel.mjs has timed it (all times in seconds).

export type Word = {
  /** The word as written, without *stars*. */
  w: string;
  t: number;
  e: number;
  /** Key word: drawn in the red serif italic. */
  key: boolean;
  scene: number;
};

export type Stamp = { text: string; t: number; x?: number; y?: number };

export type Prop =
  | {
      kind: "counter";
      from: number;
      to: number;
      prefix?: string;
      suffix?: string;
      label: string;
      sub?: string;
    }
  | { kind: "crowd"; you?: string; count?: number; question?: boolean; youAt?: number }
  | {
      kind: "versus";
      left: { label: string; tiles: string[] };
      right: { label: string; rows: string[]; sticker?: string };
      rightAt?: number;
    }
  | { kind: "explode"; title: string; sub?: string; chips: string[]; burstAt?: number }
  | { kind: "phone"; image: string; ratio?: number; tag?: string; scroll?: number }
  | { kind: "checklist"; title: string; rows: string[]; badge?: string }
  | { kind: "card"; title: string; sub?: string; tags?: string[] }
  | { kind: "chart"; label: string; pin?: string; note?: string }
  | { kind: "steps"; title?: string; steps: { name: string; value: string }[] }
  | { kind: "prompt"; text: string; tabs?: string[]; rows?: string[] }
  | { kind: "cta"; word: string; url: string; line?: string }
  | {
      kind: "bvp";
      /** Round header, e.g. "round 1 · the product". */
      round: string;
      beginner: string;
      pro: string;
      /** Small extra line under the pro move (a tool, a number). */
      tip?: string;
      /** When the pro card lands (cue word). */
      proAt?: number;
    }
  | { kind: "vstitle"; route: string; sub?: string }
  | {
      kind: "lanes";
      /** Each lane: a package travels across its nodes, starting at `at` (cue word). */
      lanes: { label: string; sub?: string; accent?: boolean; at?: number; nodes: { label: string; icon: string }[] }[];
    }
  | {
      kind: "proof";
      /** Real dashboard screenshot (assets/...). */
      image: string;
      /** Width of the image in px and height / width (filled in by reel.mjs). */
      imageWidth?: number;
      ratio?: number;
      /** Where the key number is on the screenshot: [x, y, w, h] in image px. */
      box: number[];
      /** Text in the fake address bar, e.g. "Shopify · Analytics". */
      source: string;
      value: number;
      decimals?: number;
      prefix?: string;
      suffix?: string;
      label: string;
      note?: string;
      tag?: string;
      dark?: boolean;
      zoomAt?: number;
      numberAt?: number;
    };

export type ReelScene = {
  start: number;
  end: number;
  hud?: string;
  stat?: { label: string; from?: number; to?: number; text?: string };
  prop: Prop;
  /** Presenter poses with the time each one starts. */
  poses: { t: number; pose: string }[];
  stamp?: Stamp;
  transition?: "dots" | "whip";
  bg?: "rays" | "dots" | "none";
};

export type ReelSpec = {
  id: string;
  voice: string;
  duration: number;
  words: Word[];
  scenes: ReelScene[];
  accent?: string;
  /** Folder in assets/presenters/ with one PNG per pose; empty = Lanzo. */
  presenter?: string;
  /** Mouth per video frame: "0" closed, "1" half open, "2" open (from the voice). */
  mouth?: string;
  /** Mouth patch boxes per pose in 1024 px pose coordinates: [x, y, w, h]. */
  mouths?: Record<string, { mid: number[]; open: number[] }>;
  music?: string;
  musicVolume?: number;
};
