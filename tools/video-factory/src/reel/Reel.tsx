// "AI-animated reel" style: paper background, word-by-word caption at the
// top, an animated prop in the middle, Lanzo the shark presenting at the
// bottom. Spec format and rules: tools/video-factory/REELS.md.
import { loadFont } from "@remotion/fonts";
import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Img,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import { GREY, INK, MONO, PAPER, PropView, SANS, SERIF, type PropCtx } from "./props";
import type { ReelScene, ReelSpec, Word } from "./types";

loadFont({ family: SANS, url: staticFile("fonts/geist.woff2"), weight: "100 900" });
loadFont({ family: SERIF, url: staticFile("fonts/instrument-serif-italic.woff2"), style: "italic" });
loadFont({ family: MONO, url: staticFile("fonts/jetbrains-mono.woff2") });

export const REEL_FPS = 30;
/** The next word shows this many seconds before it is said. */
const LEAD = 0.15;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const reelFrames = (spec: ReelSpec) => Math.ceil(spec.duration * REEL_FPS);

// ------------------------------------------------------------ caption pages
type Page = { from: number; to: number; words: Word[] };

const MAX_CHARS = 58;

export const pages = (words: Word[]): Page[] => {
  const out: Page[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (cur.length) out.push({ from: cur[0].t, to: 0, words: cur });
    cur = [];
  };
  words.forEach((w, i) => {
    const chars = cur.reduce((n, x) => n + x.w.length + 1, 0);
    const newScene = i > 0 && w.scene !== words[i - 1].scene;
    if (newScene || chars + w.w.length > MAX_CHARS) flush();
    cur.push(w);
    if (/[.!?]$/.test(w.w) && words[i + 1]?.scene === w.scene && chars > 18) flush();
  });
  flush();
  out.forEach((p, i) => {
    p.to = out[i + 1]?.from ?? Infinity;
  });
  return out;
};

const Caption: React.FC<{ words: Word[]; t: number; accent: string }> = ({ words, t, accent }) => {
  const page = pages(words).find((p) => t >= p.from - LEAD && t < p.to - LEAD);
  if (!page) return null;
  let ghostShown = false;
  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        top: 228,
        width: 840,
        fontFamily: SANS,
        fontWeight: 500,
        fontSize: 64,
        lineHeight: 1.12,
        letterSpacing: -1.2,
        color: INK,
      }}
    >
      {page.words.map((w, i) => {
        const shown = t >= w.t - LEAD;
        let ghost = false;
        if (!shown && !ghostShown) {
          ghostShown = true;
          ghost = i === 0 ? false : t >= page.words[i - 1].t - LEAD + 0.05;
        }
        const a = interpolate(t, [w.t - LEAD, w.t - LEAD + 0.13], [0, 1], clamp);
        const pop = w.key ? 1 + 0.18 * Math.max(0, 1 - (t - (w.t - LEAD)) / 0.25) * a : 1;
        const style: React.CSSProperties = w.key
          ? { fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, fontSize: 76, color: accent, letterSpacing: 0 }
          : {};
        return (
          <React.Fragment key={i}>
            <span
              style={{
                ...style,
                display: "inline-block",
                opacity: shown ? a : ghost ? 0.2 : 0,
                transform: `translateY(${shown ? (1 - a) * 12 : 0}px) scale(${pop})`,
                transformOrigin: "left bottom",
              }}
            >
              {w.w}
            </span>{" "}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ------------------------------------------------------------ HUD
const Hud: React.FC<{ scene: ReelScene; index: number; t: number; accent: string }> = ({ scene, index, t, accent }) => {
  const local = t - scene.start;
  const st = scene.stat;
  let value = st?.text ?? "";
  if (st && st.from !== undefined && st.to !== undefined) {
    const k = interpolate(local, [0, Math.max(0.5, (scene.end - scene.start) * 0.8)], [0, 1], clamp);
    value = Math.round(st.from + (st.to - st.from) * (1 - Math.pow(1 - k, 3))).toLocaleString("en-US");
  }
  const flicker = local < 0.25 && random(`h${index}${Math.floor(local * 30)}`) < 0.5 ? 0.3 : 1;
  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: 128, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 26, color: GREY, letterSpacing: 1.5, opacity: flicker }}>
      <span>{`// ${String(index + 1).padStart(2, "0")} · ${scene.hud ?? ""}`}</span>
      {st ? (
        <span style={{ textTransform: "uppercase" }}>
          {st.label} <span style={{ color: accent }}>{value}</span>
        </span>
      ) : null}
    </div>
  );
};

// ------------------------------------------------------------ background
const Paper: React.FC<{ bg?: string; t: number }> = ({ bg, t }) => (
  <AbsoluteFill style={{ background: PAPER }}>
    {bg === "rays" ? (
      <AbsoluteFill
        style={{
          background: `repeating-conic-gradient(from ${t * 8}deg at 50% 46%, rgba(0,0,0,0.055) 0deg 7deg, transparent 7deg 22deg)`,
          maskImage: "radial-gradient(circle at 50% 46%, black 0%, black 30%, transparent 62%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 46%, black 0%, black 30%, transparent 62%)",
        }}
      />
    ) : null}
    {bg === "dots" ? (
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.13) 3px, transparent 3.5px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(ellipse at 50% 46%, black 10%, transparent 60%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 46%, black 10%, transparent 60%)",
        }}
      />
    ) : null}
    <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "multiply" }}>
      <svg width="1080" height="1920">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(t * 12) % 6} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>
);

/** Halftone dot wipe: dots grow from one corner until they cover the screen, then shrink away. */
const DotWipe: React.FC<{ p: number }> = ({ p }) => {
  if (p <= 0 || p >= 1) return null;
  const step = 54;
  const dots: React.ReactNode[] = [];
  for (let y = 0; y <= 1920 + step; y += step) {
    for (let x = 0; x <= 1080 + step; x += step) {
      const d = (x / 1080) * 0.35 + (y / 1920) * 0.65;
      const k = Math.sin(Math.PI * Math.min(1, Math.max(0, p * 1.6 - d * 0.6)));
      const r = k * step * 0.76;
      if (r > 0.5) dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={INK} />);
    }
  }
  return (
    <AbsoluteFill>
      <svg width="1080" height="1920">{dots}</svg>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ stamp
const StampView: React.FC<{ text: string; t: number; accent: string; x?: number; y?: number }> = ({ text, t, accent, x = 540, y = 760 }) => {
  if (t < 0) return null;
  const s = spring({ frame: Math.round(t * 30), fps: 30, config: { damping: 14, stiffness: 320 } });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(-12deg) scale(${interpolate(s, [0, 1], [2.4, 1])})`, opacity: interpolate(s, [0, 0.25], [0, 0.93], clamp) }}>
      <div
        style={{
          border: `9px double ${accent}`,
          color: accent,
          fontFamily: SANS,
          fontWeight: 900,
          fontSize: 104,
          letterSpacing: -2,
          padding: "4px 30px",
          borderRadius: 14,
          whiteSpace: "nowrap",
          textTransform: "uppercase",
          background: "rgba(241,240,238,0.55)",
          maskImage: "radial-gradient(circle at 30% 40%, black 60%, rgba(0,0,0,0.75) 100%)",
        }}
      >
        {text}
      </div>
      {Array.from({ length: 10 }, (_, i) => {
        const a = random(`sa${text}${i}`) * Math.PI * 2;
        const d = 120 + 160 * Math.min(1, t / 0.4);
        return (
          <div key={i} style={{ position: "absolute", left: "50%", top: "50%", width: 12, height: 12, background: accent, opacity: Math.max(0, 1 - t / 0.5), transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d * 0.5}px) rotate(${a}rad)` }} />
        );
      })}
    </div>
  );
};

// ------------------------------------------------------------ presenter
const Presenter: React.FC<{
  scenes: ReelScene[];
  t: number;
  frame: number;
  dir: string;
  mouth?: string;
  mouths?: ReelSpec["mouths"];
}> = ({ scenes, t, frame, dir, mouth, mouths }) => {
  const all = scenes.flatMap((s) => s.poses).sort((a, b) => a.t - b.t);
  let cur = all[0];
  for (const p of all) if (p.t <= t) cur = p;
  if (!cur) return null;
  const since = t - cur.t;
  const s = spring({ frame: Math.round(since * 30), fps: 30, config: { damping: 11, stiffness: 200 } });
  const bob = Math.sin(frame / 11) * 7;
  const tilt = Math.sin(frame / 23) * 1.3;
  const burst = Math.max(0, 1 - since / 0.35);
  const level = mouth?.[frame] ?? "0";
  const state = level === "2" ? "open" : "mid";
  const box = level !== "0" ? mouths?.[cur.pose]?.[state] : undefined;
  const k = 880 / 1024;
  return (
    <div style={{ position: "absolute", left: 300, top: 1290, width: 880, height: 880 }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${bob + (1 - s) * 40}px) rotate(${tilt}deg) scale(${0.94 + 0.06 * s})`,
          transformOrigin: "50% 100%",
          filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.12))",
        }}
      >
        <Img src={staticFile(`${dir}/${cur.pose}.png`)} style={{ width: 880, height: 880 }} />
        {/* Lip sync: a feathered mouth patch over the closed-mouth pose. */}
        {box ? (
          <Img
            src={staticFile(`${dir}/${cur.pose}-${state}.png`)}
            style={{ position: "absolute", left: box[0] * k, top: box[1] * k, width: box[2] * k, height: box[3] * k }}
          />
        ) : null}
      </div>
      {burst > 0 && since > 0.02 ? (
        <svg width="880" height="400" style={{ position: "absolute", left: 0, top: -40 }}>
          {[-60, -25, 15, 200, 235].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const r0 = 250 + (1 - burst) * 60;
            const cx = 400;
            const cy = 330;
            return (
              <line key={i} x1={cx + Math.cos(rad) * r0} y1={cy + Math.sin(rad) * r0 - 150} x2={cx + Math.cos(rad) * (r0 + 46)} y2={cy + Math.sin(rad) * (r0 + 46) - 150} stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={burst} />
            );
          })}
        </svg>
      ) : null}
    </div>
  );
};

/** Last 1.3 s: the screen dims and the Lanzo icon + address sit on top. */
const Outro: React.FC<{ t: number; accent: string; url: string }> = ({ t, accent, url }) => {
  const k = interpolate(t, [0.9, 1.3], [1, 0], clamp);
  if (k <= 0) return null;
  const s = spring({ frame: Math.round((1.3 - t) * 30), fps: 30, config: { damping: 11, stiffness: 180 } });
  return (
    <AbsoluteFill style={{ background: `rgba(20,20,20,${0.78 * k})`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${s})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <Img src={staticFile("brand/lanzo-icon-512.png")} style={{ width: 230, height: 230, borderRadius: 52 }} />
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 84, color: "#fff", letterSpacing: -1 }}>{url}</div>
        <div style={{ fontFamily: MONO, fontSize: 30, color: accent, letterSpacing: 2 }}>STOP WATCHING · START BUILDING</div>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ main
export const Reel: React.FC<ReelSpec> = (spec) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const accent = spec.accent ?? "#E3262E";
  const index = Math.max(0, spec.scenes.findIndex((s) => t >= s.start && t < s.end));
  const idx = t >= spec.duration - 0.01 ? spec.scenes.length - 1 : index;
  const scene = spec.scenes[idx];
  const local = t - scene.start;
  const dur = scene.end - scene.start;
  const sceneWords = spec.words.filter((w) => w.scene === idx);
  const c: PropCtx = {
    t: local,
    dur,
    cues: sceneWords.map((w) => w.t - scene.start),
    keys: sceneWords.filter((w) => w.key).map((w) => w.t - scene.start),
    accent,
    fps,
  };
  // Camera: slow push in, a kick on every key word, a shake on the stamp.
  const kick = c.keys.reduce((k, at) => {
    const d = local - at;
    return d >= 0 && d < 0.3 ? Math.max(k, 1 - d / 0.3) : k;
  }, 0);
  const stampLocal = scene.stamp ? t - scene.stamp.t : -1;
  const shake = stampLocal >= 0 && stampLocal < 0.2 ? (random(`s${frame}`) - 0.5) * 22 : 0;
  // Whip pan in: the stage slides in from the right with blur.
  const whip = scene.transition === "whip" ? interpolate(local, [0, 0.22], [1, 0], clamp) : 0;
  // Exit: quick shrink in the last 0.15 s unless a dot wipe hides the cut.
  const next = spec.scenes[idx + 1];
  const exit = next && next.transition !== "dots" ? interpolate(t, [scene.end - 0.15, scene.end], [0, 1], clamp) : 0;
  const stageScale = (1 + 0.035 * Math.min(1, local / Math.max(dur, 1)) + 0.05 * kick) * (1 - 0.25 * exit);
  // Dot wipes centred on the cut.
  const wipe = spec.scenes.find((s) => s.transition === "dots" && Math.abs(t - s.start) < 0.36);
  const wipeP = wipe ? (t - wipe.start + 0.36) / 0.72 : 0;

  const sfx: { at: number; src: string; vol: number }[] = [];
  spec.scenes.forEach((s, i) => {
    if (s.transition === "dots") sfx.push({ at: s.start - 0.3, src: "reel-sfx/whoosh.wav", vol: 0.5 });
    else if (s.transition === "whip") sfx.push({ at: s.start - 0.05, src: "reel-sfx/whoosh.wav", vol: 0.35 });
    else sfx.push({ at: s.start + (i ? 0 : 0.05), src: "reel-sfx/pop.wav", vol: 0.45 });
    if (s.stamp) sfx.push({ at: s.stamp.t, src: "reel-sfx/thud.wav", vol: 0.7 });
  });

  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <Paper bg={scene.bg ?? (scene.prop.kind === "card" || scene.prop.kind === "counter" ? "rays" : "none")} t={t} />
      <Hud scene={scene} index={idx} t={t} accent={accent} />
      <Caption words={spec.words} t={t} accent={accent} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 470,
          height: 900,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translate(${whip * 900 + shake}px, ${shake * 0.6}px) scale(${stageScale})`,
          filter: whip > 0.05 ? `blur(${whip * 18}px)` : undefined,
          opacity: 1 - exit,
        }}
      >
        <PropView key={idx} prop={scene.prop} c={c} />
      </div>
      {scene.stamp ? <StampView text={scene.stamp.text} t={stampLocal} accent={accent} x={scene.stamp.x} y={scene.stamp.y} /> : null}
      <Presenter scenes={spec.scenes} t={t} frame={frame} mouth={spec.mouth} mouths={spec.mouths} dir={spec.presenter ? `assets/presenters/${spec.presenter}` : "reel-mascot"} />
      <Outro t={spec.duration - t} accent={accent} url={spec.scenes.at(-1)?.prop.kind === "cta" ? (spec.scenes.at(-1)?.prop as { url: string }).url : "lanzo.io"} />
      <DotWipe p={wipeP} />
      <Html5Audio src={staticFile(spec.voice)} />
      {spec.music ? <Html5Audio src={staticFile(spec.music)} volume={spec.musicVolume ?? 0.12} loop /> : null}
      {sfx.map((e, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(e.at * fps))} durationInFrames={30}>
          <Html5Audio src={staticFile(e.src)} volume={e.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const reelPreview: ReelSpec = {
  id: "reel-preview",
  voice: "reel-sfx/pop.wav",
  duration: 3,
  words: [{ w: "Preview", t: 0.2, e: 0.6, key: true, scene: 0 }],
  scenes: [{ start: 0, end: 3, prop: { kind: "card", title: "preview" }, poses: [{ t: 0, pose: "hello" }] }],
};

