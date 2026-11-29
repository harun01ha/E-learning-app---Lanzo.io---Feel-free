// The animated "props" in the middle of a reel: flat UI cards that move on
// the words (see docs in tools/video-factory/REELS.md).
import React from "react";
import { Img, interpolate, random, spring, staticFile } from "remotion";

import type { Prop } from "./types";

export const INK = "#141414";
export const PAPER = "#F1F0EE";
export const GREY = "#9A9A9A";
export const SANS = "Geist";
export const SERIF = "Instrument Serif";
export const MONO = "JetBrains Mono";

export type PropCtx = {
  /** Seconds since this scene started. */
  t: number;
  /** Scene length in seconds. */
  dur: number;
  /** Start of every spoken word in this scene (scene seconds). */
  cues: number[];
  /** Start of the key words (scene seconds). */
  keys: number[];
  accent: string;
  fps: number;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Spring from 0 to 1 starting at `at` seconds. */
export const sp = (
  c: PropCtx,
  at: number,
  config: { damping?: number; stiffness?: number; mass?: number } = {},
) =>
  spring({
    frame: Math.round((c.t - at) * c.fps),
    fps: c.fps,
    config: { damping: 12, stiffness: 170, ...config },
  });

const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

/** Pop in: scale 0.6 -> overshoot -> 1. */
const popStyle = (s: number): React.CSSProperties => ({
  opacity: interpolate(s, [0, 0.3], [0, 1], clamp),
  transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`,
});

const card: React.CSSProperties = {
  background: "#FFFFFF",
  borderRadius: 30,
  border: "2px solid #E4E3E0",
  boxShadow: "0 30px 70px rgba(0,0,0,0.13), 0 4px 12px rgba(0,0,0,0.06)",
};
const darkCard: React.CSSProperties = {
  background: "#111111",
  borderRadius: 30,
  boxShadow: "0 30px 70px rgba(0,0,0,0.28)",
  color: "#fff",
};
const mono = (size: number, color = GREY): React.CSSProperties => ({
  fontFamily: MONO,
  fontSize: size,
  color,
  letterSpacing: 1,
});

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

/** Small corner crop marks around a box (the reference's "viewfinder"). */
const Corners: React.FC<{ w: number; h: number; s: number }> = ({ w, h, s }) => {
  const k = 46;
  const st = { position: "absolute", width: k, height: k, borderColor: INK } as const;
  const o = interpolate(s, [0, 1], [30, -18]);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, opacity: s }}>
      <div style={{ ...st, left: -o, top: -o, borderLeft: "5px solid", borderTop: "5px solid" }} />
      <div style={{ ...st, right: -o, top: -o, borderRight: "5px solid", borderTop: "5px solid" }} />
      <div style={{ ...st, left: -o, bottom: -o, borderLeft: "5px solid", borderBottom: "5px solid" }} />
      <div style={{ ...st, right: -o, bottom: -o, borderRight: "5px solid", borderBottom: "5px solid" }} />
    </div>
  );
};

// ---------------------------------------------------------------- counter
const Counter: React.FC<{ p: Extract<Prop, { kind: "counter" }>; c: PropCtx }> = ({ p, c }) => {
  const s = sp(c, 0);
  const t0 = c.cues[0] ?? 0;
  const t1 = Math.max(t0 + 0.6, c.dur * 0.75);
  const v = p.from + (p.to - p.from) * ease((c.t - t0) / (t1 - t0));
  const bars = 14;
  return (
    <div style={{ ...card, position: "relative", width: 820, padding: "44px 56px 52px", ...popStyle(s) }}>
      <div style={{ display: "flex", justifyContent: "space-between", ...mono(26) }}>
        <span>{`// ${p.label}`}</span>
        <span style={{ color: c.accent }}>● LIVE</span>
      </div>
      <div
        style={{
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 230,
          lineHeight: 1.05,
          color: c.accent,
          marginTop: 18,
          whiteSpace: "nowrap",
        }}
      >
        {p.prefix ?? ""}
        {fmt(v)}
        {p.suffix ?? ""}
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 150, marginTop: 20 }}>
        {Array.from({ length: bars }, (_, i) => {
          const grow = ease((c.t - t0 - i * 0.06) / 0.5);
          const h = 20 + 130 * Math.pow((i + 1) / bars, 1.6) * grow;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: h,
                borderRadius: 8,
                background: i === bars - 1 ? c.accent : INK,
                opacity: i === bars - 1 ? 1 : 0.85,
              }}
            />
          );
        })}
      </div>
      {p.sub ? <div style={{ ...mono(26), marginTop: 26 }}>{p.sub}</div> : null}
      {c.cues.slice(1, 6).map((at, i) => {
        const k = sp(c, at, { damping: 10, stiffness: 240 });
        const life = interpolate(c.t - at, [0.6, 1.0], [1, 0], clamp);
        return (
          <div key={i} style={{ position: "absolute", right: -30 + (i % 2) * 40, top: 40 + i * 70 - (c.t - at) * 60, background: c.accent, color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: "6px 18px", borderRadius: 30, opacity: Math.min(k, life), transform: `scale(${k})` }}>
            {`+${Math.round(((p.to - p.from) / 6) * (i + 1))}${p.suffix ?? ""}`}
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- crowd
const Person: React.FC<{ x: number; y: number; r: number; fill: string; face: string; q?: boolean }> = ({
  x,
  y,
  r,
  fill,
  face,
  q,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${-r * 1.5} ${r * 2.6} Q${-r * 1.5} ${r * 1.1} 0 ${r * 1.1} Q${r * 1.5} ${r * 1.1} ${r * 1.5} ${r * 2.6} Z`} fill={fill} stroke={INK} strokeWidth={2.5} />
    <circle r={r} fill={fill} stroke={INK} strokeWidth={2.5} />
    <circle cx={-r * 0.35} cy={-r * 0.1} r={r * 0.09} fill={face} />
    <circle cx={r * 0.35} cy={-r * 0.1} r={r * 0.09} fill={face} />
    <path d={`M${-r * 0.3} ${r * 0.4} H${r * 0.3}`} stroke={face} strokeWidth={2.5} strokeLinecap="round" />
    {q ? (
      <text x={r * 0.9} y={-r * 0.9} fontSize={r * 0.9} fontFamily={SANS} fontWeight={800} fill={INK}>
        ?
      </text>
    ) : null}
  </g>
);

const Crowd: React.FC<{ p: Extract<Prop, { kind: "crowd" }>; c: PropCtx }> = ({ p, c }) => {
  const cols = 9;
  const rows = Math.ceil((p.count ?? 63) / cols);
  const youAt = p.youAt ?? c.keys[0] ?? c.dur * 0.5;
  const you = sp(c, youAt, { damping: 9, stiffness: 220 });
  const youIndex = (rows - 1) * cols + Math.floor(cols / 2);
  const W = 900;
  const H = rows * 104 + 120;
  return (
    <div style={{ position: "relative", width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
        {Array.from({ length: rows * cols }, (_, i) => {
          const row = Math.floor(i / cols);
          const col = i % cols;
          const x = 60 + col * 97 + (row % 2) * 30;
          const y = 70 + row * 104;
          const s = sp(c, row * 0.05 + col * 0.015, { damping: 14 });
          const isYou = i === youIndex;
          const fill = isYou ? (you > 0.5 ? c.accent : "#DADAD7") : "#DADAD7";
          return (
            <g key={i} opacity={interpolate(s, [0, 0.4], [0, 1], clamp)} transform={`translate(0 ${interpolate(s, [0, 1], [40, 0])})`}>
              <g transform={isYou ? `translate(${x} ${y}) scale(${1 + 0.35 * you}) translate(${-x} ${-y})` : undefined}>
                <Person x={x} y={y} r={30} fill={fill} face={isYou && you > 0.5 ? "#fff" : INK} q={p.question !== false && random(`q${i}`) < 0.22 && !isYou} />
              </g>
            </g>
          );
        })}
      </svg>
      {p.you ? (
        <div
          style={{
            position: "absolute",
            left: W / 2 + 60,
            top: H - 210,
            background: INK,
            color: "#fff",
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 40,
            padding: "10px 24px",
            borderRadius: 14,
            transform: `rotate(-8deg) scale(${you})`,
          }}
        >
          {p.you}
        </div>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------- versus
const Versus: React.FC<{ p: Extract<Prop, { kind: "versus" }>; c: PropCtx }> = ({ p, c }) => {
  const rightAt = p.rightAt ?? c.dur * 0.45;
  const r = sp(c, rightAt, { damping: 11 });
  const fadeLeft = interpolate(c.t, [rightAt - 0.1, rightAt + 0.3], [1, 0.45], clamp);
  return (
    <div style={{ position: "relative", width: 940, height: 860 }}>
      <div style={{ position: "absolute", left: 0, top: 60, width: 560, opacity: fadeLeft, filter: `grayscale(1)` }}>
        <div style={{ ...mono(26), marginBottom: 16 }}>{`// ${p.left.label}`}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {p.left.tiles.map((tile, i) => {
            const s = sp(c, 0.05 * i);
            return (
              <div
                key={i}
                style={{
                  ...popStyle(s),
                  height: 200,
                  borderRadius: 20,
                  background: "#CFCFCC",
                  border: "2px solid #BDBDBA",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", left: "50%", top: 62, width: 0, height: 0, borderLeft: "34px solid #fff", borderTop: "22px solid transparent", borderBottom: "22px solid transparent", transform: "translateX(-40%)", opacity: 0.9 }} />
                <div style={{ position: "absolute", left: 14, bottom: 12, right: 14, ...mono(20, "#555"), whiteSpace: "nowrap", overflow: "hidden" }}>{tile}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: 470,
          ...card,
          padding: "36px 34px",
          opacity: interpolate(r, [0, 0.3], [0, 1], clamp),
          transform: `translateX(${interpolate(r, [0, 1], [260, 0])}px) rotate(${interpolate(r, [0, 1], [8, 2])}deg)`,
        }}
      >
        <div style={{ ...mono(24), marginBottom: 18 }}>{`// ${p.right.label}`}</div>
        {p.right.rows.map((row, i) => {
          const s = sp(c, rightAt + 0.25 + i * 0.18);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 0", borderTop: i ? "2px solid #EEE" : undefined, opacity: s }}>
              <div style={{ width: 44, height: 44, borderRadius: 22, background: INK, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 24 }}>{i + 1}</div>
              <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 34, color: INK }}>{row}</div>
            </div>
          );
        })}
        {p.right.sticker ? (
          <div
            style={{
              position: "absolute",
              right: -30,
              top: -34,
              background: c.accent,
              color: "#fff",
              fontFamily: SANS,
              fontWeight: 900,
              fontSize: 44,
              padding: "6px 22px",
              borderRadius: 10,
              transform: `rotate(10deg) scale(${sp(c, rightAt + 0.5, { damping: 8, stiffness: 260 })})`,
            }}
          >
            {p.right.sticker}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- explode
const Explode: React.FC<{ p: Extract<Prop, { kind: "explode" }>; c: PropCtx }> = ({ p, c }) => {
  const s = sp(c, 0);
  const burst = p.burstAt ?? c.keys[0] ?? c.dur * 0.35;
  const b = sp(c, burst, { damping: 15, stiffness: 120 });
  const shake = c.t > burst - 0.25 && c.t < burst ? Math.sin(c.t * 120) * 8 : 0;
  const n = p.chips.length;
  const count = Math.round(n * ease((c.t - burst) / 0.8));
  return (
    <div style={{ position: "relative", width: 960, height: 900 }}>
      {p.chips.map((chip, i) => {
        // Half the chips land above the card, half below, in two columns.
        const half = Math.ceil(n / 2);
        const below = i >= half;
        const j = below ? i - half : i;
        const col = j % 2;
        const row = Math.floor(j / 2);
        const tx = (col ? 490 : 30) + (random(`x${i}`) - 0.5) * 60;
        const ty = below ? 600 + row * 92 : 250 - row * 92 - (half > 4 ? 0 : 40);
        const x = interpolate(b, [0, 1], [330, tx]);
        const y = interpolate(b, [0, 1], [400, ty]);
        const rot = interpolate(b, [0, 1], [0, (random(`r${i}`) - 0.5) * 10]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              opacity: interpolate(b, [0, 0.15], [0, 1], clamp),
              transform: `rotate(${rot}deg)`,
              ...card,
              borderRadius: 14,
              padding: "14px 22px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              whiteSpace: "nowrap",
            }}
          >
            <div style={{ width: 18, height: 18, borderRadius: 4, background: i % 3 ? INK : c.accent }} />
            <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 32, color: INK }}>{chip}</span>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 230,
          top: 320,
          width: 500,
          ...darkCard,
          padding: "34px 40px",
          ...popStyle(s),
          transform: `${popStyle(s).transform} translateX(${shake}px)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", ...mono(22, "#888") }}>
          <span>{"// lanzo"}</span>
          <span style={{ color: c.accent }}>● ●</span>
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 54, marginTop: 10 }}>{p.title}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 8 }}>
          <span style={{ fontFamily: MONO, fontSize: 96, color: c.accent }}>{String(count).padStart(2, "0")}</span>
          <span style={{ ...mono(26, "#888") }}>{p.sub ?? ""}</span>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- phone
const Phone: React.FC<{ p: Extract<Prop, { kind: "phone" }>; c: PropCtx }> = ({ p, c }) => {
  const s = sp(c, 0, { damping: 13 });
  const W = 470;
  const H = 960;
  const inner = W - 28;
  const imgH = inner * (p.ratio ?? 2.16);
  const maxScroll = Math.max(0, imgH - (H - 28)) * (p.scroll ?? 1);
  const y = -maxScroll * ease(interpolate(c.t, [0.6, Math.max(1.2, c.dur - 0.3)], [0, 1], clamp));
  return (
    <div
      style={{
        position: "relative",
        width: W,
        height: H,
        transform: `scale(${interpolate(s, [0, 1], [0.7, 0.92])}) rotate(${interpolate(s, [0, 1], [-10, -3])}deg)`,
        opacity: interpolate(s, [0, 0.3], [0, 1], clamp),
      }}
    >
      <Corners w={W} h={H} s={sp(c, 0.25)} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 70, background: INK, boxShadow: "0 40px 80px rgba(0,0,0,0.3)" }} />
      <div style={{ position: "absolute", inset: 14, borderRadius: 58, overflow: "hidden", background: "#fff" }}>
        <Img src={staticFile(p.image)} style={{ width: inner, transform: `translateY(${y}px)` }} />
      </div>
      <div style={{ position: "absolute", left: W / 2 - 70, top: 28, width: 140, height: 38, borderRadius: 20, background: INK }} />
      {p.tag ? (
        <div
          style={{
            position: "absolute",
            right: -60,
            top: 120,
            background: c.accent,
            color: "#fff",
            fontFamily: SANS,
            fontWeight: 900,
            fontSize: 46,
            padding: "6px 24px",
            borderRadius: 10,
            transform: `rotate(12deg) scale(${sp(c, 0.45, { damping: 8, stiffness: 260 })})`,
          }}
        >
          {p.tag}
        </div>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------- checklist
const Checklist: React.FC<{ p: Extract<Prop, { kind: "checklist" }>; c: PropCtx }> = ({ p, c }) => {
  const s = sp(c, 0);
  const n = p.rows.length;
  const slots = c.keys.length >= n ? c.keys : c.cues;
  const tickAt = (i: number) =>
    slots.length ? slots[Math.min(slots.length - 1, Math.round(((i + 1) * slots.length) / (n + 1)))] : (c.dur * (i + 1)) / (n + 1);
  const done = p.rows.filter((_, i) => c.t >= tickAt(i)).length;
  return (
    <div style={{ ...card, width: 860, padding: "34px 40px 30px", ...popStyle(s) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 10 }}>
        <div style={{ width: 34, height: 42, border: `3px solid ${INK}`, borderRadius: 6 }} />
        <span style={{ fontFamily: MONO, fontSize: 32, color: INK }}>{p.title}</span>
        <span style={{ marginLeft: "auto", ...mono(26, c.accent) }}>{`${p.badge ?? "steps"} ${done}/${n}`}</span>
      </div>
      {p.rows.map((row, i) => {
        const a = sp(c, Math.max(0, tickAt(i) - 0.5));
        const tick = sp(c, tickAt(i), { damping: 9, stiffness: 260 });
        const on = c.t >= tickAt(i);
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              padding: "20px 18px",
              marginTop: 12,
              borderRadius: 18,
              background: on ? "rgba(227,38,46,0.07)" : "#F6F6F4",
              opacity: interpolate(a, [0, 0.4], [0.25, 1], clamp),
              transform: `translateX(${interpolate(a, [0, 1], [40, 0])}px)`,
            }}
          >
            <div style={{ width: 54, height: 54, borderRadius: 12, background: on ? c.accent : INK, color: "#fff", fontFamily: MONO, fontSize: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>{String(i + 1).padStart(2, "0")}</div>
            <div style={{ flex: 1, fontFamily: SANS, fontWeight: 600, fontSize: 38, color: INK }}>{row}</div>
            <div style={{ width: 46, height: 46, borderRadius: 23, border: `3px solid ${INK}`, background: on ? INK : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${on ? 0.8 + 0.2 * tick : 1})` }}>
              {on ? <span style={{ color: "#fff", fontSize: 28, fontWeight: 900, fontFamily: SANS }}>✓</span> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- card
const Card: React.FC<{ p: Extract<Prop, { kind: "card" }>; c: PropCtx }> = ({ p, c }) => {
  const s = sp(c, 0, { damping: 10 });
  return (
    <div style={{ position: "relative" }}>
      <div style={{ ...darkCard, width: 640, padding: "40px 46px", ...popStyle(s), transform: `${popStyle(s).transform} rotate(-3deg)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", ...mono(24, "#888") }}>
          <span>{"// lanzo"}</span>
          <span style={{ color: c.accent }}>●</span>
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 68, marginTop: 14 }}>{p.title}</div>
        {p.sub ? <div style={{ ...mono(30, c.accent), marginTop: 6 }}>{p.sub}</div> : null}
      </div>
      {(p.tags ?? []).map((tag, i) => {
        const k = sp(c, (c.keys[i] ?? 0.4 + i * 0.3), { damping: 8, stiffness: 240 });
        return (
          <div key={i} style={{ position: "absolute", right: -40 - i * 30, top: -40 + i * 250, background: "#fff", border: `3px solid ${INK}`, borderRadius: 12, padding: "8px 20px", fontFamily: SANS, fontWeight: 800, fontSize: 36, color: INK, transform: `rotate(${10 - i * 16}deg) scale(${k})` }}>
            {tag}
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- chart
const Chart: React.FC<{ p: Extract<Prop, { kind: "chart" }>; c: PropCtx }> = ({ p, c }) => {
  const s = sp(c, 0);
  const W = 860;
  const H = 640;
  const draw = ease((c.t - 0.3) / Math.max(0.8, c.dur * 0.6));
  const pts = Array.from({ length: 40 }, (_, i) => {
    const x = i / 39;
    return [80 + x * (W - 140), H - 90 - Math.pow(x, 3.2) * (H - 200)];
  });
  const shown = pts.slice(0, Math.max(2, Math.round(draw * pts.length)));
  const pin = sp(c, c.keys[0] ?? c.dur * 0.4, { damping: 8, stiffness: 240 });
  return (
    <div style={{ ...card, width: W, height: H, position: "relative", ...popStyle(s) }}>
      <div style={{ position: "absolute", left: 40, top: 30, ...mono(24) }}>{`// ${p.label}`}</div>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <path d={`M80 80 V${H - 90} H${W - 50}`} stroke={INK} strokeWidth={4} fill="none" />
        <path d={shown.map((q, i) => `${i ? "L" : "M"}${q[0]} ${q[1]}`).join(" ")} stroke={c.accent} strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={shown[shown.length - 1][0]} cy={shown[shown.length - 1][1]} r={12} fill={c.accent} />
        <g transform={`translate(${pts[6][0]} ${pts[6][1]}) scale(${pin})`}>
          <path d="M0 0 C-26 -30 -26 -62 0 -62 C26 -62 26 -30 0 0Z" fill={c.accent} />
          <circle cy={-40} r={10} fill="#fff" />
        </g>
      </svg>
      {p.pin ? (
        <div style={{ position: "absolute", left: 40, top: H - 80, background: c.accent, color: "#fff", fontFamily: SANS, fontWeight: 700, fontSize: 30, padding: "6px 18px", borderRadius: 12, transform: `scale(${pin})`, transformOrigin: "left" }}>{p.pin}</div>
      ) : null}
      {p.note ? <div style={{ position: "absolute", right: 40, top: 120, fontFamily: SERIF, fontStyle: "italic", fontSize: 64, color: INK, opacity: draw }}>{p.note}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- steps
const Steps: React.FC<{ p: Extract<Prop, { kind: "steps" }>; c: PropCtx }> = ({ p, c }) => {
  const s = sp(c, 0);
  const n = p.steps.length;
  const on = (i: number) => (c.cues.length ? c.cues[Math.min(c.cues.length - 1, Math.round(((i + 1) * c.cues.length) / (n + 1)))] : (i + 1) * 0.5);
  return (
    <div style={{ ...card, width: 900, padding: "30px 30px 34px", ...popStyle(s) }}>
      <div style={{ ...mono(24), marginBottom: 20 }}>{`// ${p.title ?? "steps"}`}</div>
      <div style={{ display: "flex", gap: 16 }}>
        {p.steps.map((st, i) => {
          const a = c.t >= on(i);
          const k = sp(c, on(i), { damping: 9, stiffness: 260 });
          return (
            <div key={i} style={{ flex: 1, border: `3px solid ${INK}`, borderRadius: 18, padding: "18px 10px", textAlign: "center", background: a ? "#fff" : "#F3F3F1", transform: `translateY(${a ? -8 * k : 0}px)` }}>
              <div style={{ width: 70, height: 70, margin: "0 auto", borderRadius: 35, border: `4px solid ${INK}`, position: "relative", transform: `rotate(${a ? 120 * k : -40}deg)` }}>
                <div style={{ position: "absolute", left: 30, top: 4, width: 6, height: 26, background: INK, borderRadius: 3 }} />
              </div>
              <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: INK, marginTop: 14 }}>{st.name}</div>
              <div style={{ ...mono(20), marginTop: 4 }}>{st.value}</div>
              <div style={{ width: 16, height: 16, borderRadius: 8, margin: "12px auto 0", background: a ? c.accent : "#CCC" }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- prompt
const PromptBox: React.FC<{ p: Extract<Prop, { kind: "prompt" }>; c: PropCtx }> = ({ p, c }) => {
  const s = sp(c, 0);
  const chars = Math.floor(p.text.length * ease((c.t - 0.25) / Math.max(0.6, c.dur * 0.45)));
  const tabs = p.tabs ?? [];
  return (
    <div style={{ ...darkCard, width: 900, padding: "28px 34px 36px", ...popStyle(s) }}>
      {tabs.length ? (
        <div style={{ display: "flex", gap: 12, marginBottom: 22 }}>
          {tabs.map((tab, i) => (
            <div key={i} style={{ ...mono(22, i === 0 ? "#111" : "#999"), background: i === 0 ? "#fff" : "#222", padding: "8px 18px", borderRadius: 20 }}>{tab}</div>
          ))}
        </div>
      ) : null}
      <div style={{ background: "#1C1C1C", borderRadius: 18, padding: "26px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <span style={{ ...mono(34, c.accent) }}>{">"}</span>
        <span style={{ fontFamily: MONO, fontSize: 36, color: "#fff", flex: 1, whiteSpace: "pre-wrap" }}>
          {p.text.slice(0, chars)}
          <span style={{ opacity: Math.floor(c.t * 3) % 2 ? 0 : 1 }}>▍</span>
        </span>
        <div style={{ width: 56, height: 56, borderRadius: 28, background: c.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30 }}>↑</div>
      </div>
      {(p.rows ?? []).map((row, i) => {
        const a = sp(c, c.dur * 0.5 + i * 0.25);
        return (
          <div key={i} style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 18, opacity: a, ...mono(28, "#ddd") }}>
            <span style={{ color: c.accent }}>✓</span>
            {row}
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- cta
const Cta: React.FC<{ p: Extract<Prop, { kind: "cta" }>; c: PropCtx }> = ({ p, c }) => {
  const letters = p.word.split("");
  const bubbleAt = 0.25 + letters.length * 0.1 + 0.35;
  const b = sp(c, bubbleAt, { damping: 9, stiffness: 200 });
  return (
    <div style={{ position: "relative", width: 900, height: 700, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
        {letters.map((l, i) => {
          const s = sp(c, 0.15 + i * 0.1, { damping: 10, stiffness: 230 });
          return (
            <div
              key={i}
              style={{
                width: 120,
                height: 136,
                borderRadius: 18,
                background: i === letters.length - 1 ? c.accent : "#fff",
                color: i === letters.length - 1 ? "#fff" : INK,
                border: "2px solid #DDD",
                boxShadow: "0 10px 0 #D6D5D2, 0 20px 40px rgba(0,0,0,0.12)",
                fontFamily: SANS,
                fontWeight: 800,
                fontSize: 86,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: interpolate(s, [0, 0.2], [0, 1], clamp),
                transform: `translateY(${interpolate(s, [0, 1], [-260, 0])}px) rotate(${(random(`l${i}`) - 0.5) * 10}deg)`,
              }}
            >
              {l}
            </div>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 70,
          background: c.accent,
          color: "#fff",
          borderRadius: 60,
          padding: "26px 56px",
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 84,
          display: "flex",
          alignItems: "center",
          gap: 24,
          boxShadow: "0 24px 50px rgba(227,38,46,0.35)",
          transform: `scale(${b}) rotate(${interpolate(b, [0, 1], [-8, -2])}deg)`,
        }}
      >
        <span style={{ fontSize: 64 }}>↗</span>
        {p.url}
      </div>
      {p.line ? <div style={{ ...mono(32, INK), marginTop: 46, opacity: sp(c, bubbleAt + 0.3) }}>{p.line}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- proof
/** A real dashboard screenshot as proof: it zooms onto the key number, a
 * red ring circles it, and the number is redrawn big on a sticker. */
const Proof: React.FC<{ p: Extract<Prop, { kind: "proof" }>; c: PropCtx }> = ({ p, c }) => {
  const s = sp(c, 0, { damping: 13 });
  const W = 960;
  const ratio = p.ratio ?? 0.6;
  const H = Math.round(W * Math.min(ratio, 0.66));
  const [bx, by, bw, bh] = p.box;
  const iw = p.imageWidth ?? 1600;
  const k0 = W / iw;
  const zoomAt = p.zoomAt ?? 0.5;
  const z = ease(interpolate(c.t, [zoomAt, zoomAt + 0.7], [0, 1], clamp));
  // Zoom so the box takes ~62% of the width, centred.
  const k1 = Math.min(1.5, (W * 0.62) / bw, (H * 0.62) / bh);
  const k = k0 + (k1 - k0) * z;
  const cx = (bx + bw / 2) * k;
  const cy = (by + bh / 2) * k;
  const tx0 = 0;
  const ty0 = Math.min(0, (H - iw * ratio * k0) / 2);
  const tx = tx0 + (W / 2 - cx - tx0) * z;
  const ty = ty0 + (H / 2 - cy - ty0) * z;
  const ring = sp(c, zoomAt + 0.55, { damping: 10, stiffness: 200 });
  const pulse = 1 + 0.04 * Math.sin((c.t - zoomAt) * 9);
  const numAt = p.numberAt ?? zoomAt + 0.8;
  const n = sp(c, numAt, { damping: 9, stiffness: 220 });
  const v = p.value * ease((c.t - numAt) / 0.6);
  const shown = (p.decimals ? v.toFixed(p.decimals) : fmt(v)).replace(/\B(?=(\d{3})+(?!\d))/g, p.decimals ? "," : ",");
  return (
    <div style={{ position: "relative", width: W, height: H + 330 }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: W,
          transform: `scale(${interpolate(s, [0, 1], [0.8, 1])}) rotate(${interpolate(s, [0, 1], [-6, -1.5])}deg)`,
          opacity: interpolate(s, [0, 0.3], [0, 1], clamp),
        }}
      >
        <div style={{ ...card, overflow: "hidden", borderRadius: 26 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, height: 52, padding: "0 22px", background: p.dark ? "#1E1E1E" : "#F6F5F3", borderBottom: "2px solid #E4E3E0" }}>
            {["#FF5F57", "#FEBC2E", "#28C840"].map((col) => (
              <div key={col} style={{ width: 16, height: 16, borderRadius: 8, background: col }} />
            ))}
            <span style={{ ...mono(22, p.dark ? "#BBB" : GREY), marginLeft: 16 }}>{p.source}</span>
          </div>
          <div style={{ position: "relative", width: W, height: H, overflow: "hidden", background: p.dark ? "#282828" : "#F1F1F1" }}>
            <Img
              src={staticFile(p.image)}
              style={{ position: "absolute", left: 0, top: 0, width: iw * k, transform: `translate(${tx}px, ${ty}px)` }}
            />
            <div
              style={{
                position: "absolute",
                left: tx + bx * k - 14,
                top: ty + by * k - 14,
                width: bw * k + 28,
                height: bh * k + 28,
                border: `7px solid ${c.accent}`,
                borderRadius: 22,
                opacity: ring,
                transform: `scale(${(1.4 - 0.4 * ring) * pulse})`,
                boxShadow: `0 0 0 ${10 * ring}px ${c.accent}33`,
              }}
            />
          </div>
        </div>
        <div style={{ position: "absolute", right: -26, top: -30, background: INK, color: "#fff", fontFamily: MONO, fontSize: 26, letterSpacing: 2, padding: "10px 20px", borderRadius: 10, transform: `rotate(6deg) scale(${sp(c, 0.3, { damping: 8, stiffness: 260 })})` }}>
          {p.tag ?? "REAL DASHBOARD"}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 60,
          top: H - 10,
          ...darkCard,
          padding: "22px 44px 26px",
          transform: `rotate(2deg) scale(${n})`,
          transformOrigin: "20% 50%",
          opacity: interpolate(n, [0, 0.3], [0, 1], clamp),
        }}
      >
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 168, lineHeight: 1, color: c.accent, whiteSpace: "nowrap" }}>
          {p.prefix ?? ""}
          {shown}
          {p.suffix ?? ""}
        </div>
        <div style={{ ...mono(28, "#DDD"), marginTop: 8 }}>{p.label}</div>
      </div>
      <div style={{ position: "absolute", left: 76, top: H + 262, ...mono(26, "#555"), opacity: interpolate(c.t, [numAt + 0.4, numAt + 0.7], [0, 1], clamp) }}>
        {p.note ?? "my results · yours will vary"}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- lanes
/** Shipping-style flow: a package travels node to node along each lane. */
const NodeIcon: React.FC<{ kind: string; color: string }> = ({ kind, color }) => {
  const st = { fill: "none", stroke: color, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  if (kind === "warehouse")
    return (<svg width="64" height="64" viewBox="0 0 64 64"><path d="M6 28 L32 10 L58 28 V56 H6 Z" {...st} /><path d="M18 56 V38 H46 V56 M18 46 H46" {...st} /></svg>);
  if (kind === "truck")
    return (<svg width="64" height="64" viewBox="0 0 64 64"><path d="M4 18 H38 V46 H4 Z M38 28 H50 L58 38 V46 H38" {...st} /><circle cx="16" cy="48" r="6" {...st} /><circle cx="48" cy="48" r="6" {...st} /></svg>);
  if (kind === "home")
    return (<svg width="64" height="64" viewBox="0 0 64 64"><path d="M8 30 L32 10 L56 30 M14 26 V56 H50 V26" {...st} /><path d="M27 56 V40 H37 V56" {...st} /></svg>);
  if (kind === "you")
    return (<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="20" r="10" {...st} /><path d="M12 58 C12 40 52 40 52 58" {...st} /></svg>);
  return (<svg width="64" height="64" viewBox="0 0 64 64"><path d="M10 22 L32 10 L54 22 V44 L32 56 L10 44 Z M10 22 L32 34 L54 22 M32 34 V56" {...st} /></svg>);
};

const Lanes: React.FC<{ p: Extract<Prop, { kind: "lanes" }>; c: PropCtx }> = ({ p, c }) => {
  const s = sp(c, 0);
  const W = 940;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 34, width: W, ...popStyle(s) }}>
      {p.lanes.map((lane, li) => {
        const at = lane.at ?? li * 1.6 + 0.2;
        const ls = sp(c, at, { damping: 12 });
        const n = lane.nodes.length;
        const span = Math.max(1.2, Math.min(2.2, c.dur - at - 0.4));
        const prog = ease((c.t - at - 0.3) / span) * (n - 1);
        const gap = (W - 200) / (n - 1);
        const bx = 100 + prog * gap;
        const hop = Math.abs(Math.sin(prog * Math.PI)) * 26;
        const active = lane.accent ? c.accent : INK;
        return (
          <div key={li} style={{ ...card, position: "relative", padding: "26px 0 30px", opacity: interpolate(ls, [0, 0.3], [0, 1], clamp), transform: `translateX(${(1 - ls) * (li % 2 ? 300 : -300)}px)` }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 18, padding: "0 34px", marginBottom: 18 }}>
              <span style={{ fontFamily: SANS, fontWeight: 900, fontSize: 56, color: active, letterSpacing: -1 }}>{lane.label}</span>
              <span style={{ ...mono(26, "#555") }}>{lane.sub}</span>
            </div>
            <div style={{ position: "relative", height: 170 }}>
              <div style={{ position: "absolute", left: 100, right: 100, top: 50, borderTop: `5px dashed #CFCECA` }} />
              <div style={{ position: "absolute", left: 100, top: 48, width: Math.max(0, bx - 100), borderTop: `9px solid ${active}`, borderRadius: 5 }} />
              {lane.nodes.map((node, i) => {
                const reached = prog >= i - 0.05;
                const k = sp(c, at + 0.3 + (i * span) / (n - 1), { damping: 8, stiffness: 260 });
                return (
                  <div key={i} style={{ position: "absolute", left: 100 + i * gap - 65, top: 0, width: 130, textAlign: "center" }}>
                    <div style={{ width: 100, height: 100, margin: "0 auto", borderRadius: 28, background: reached ? "#fff" : "#F3F3F1", border: `5px solid ${reached ? active : "#CFCECA"}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${reached ? 0.9 + 0.1 * k + (k < 1 ? 0.12 * Math.sin(k * Math.PI) : 0) : 0.9})` }}>
                      <NodeIcon kind={node.icon} color={reached ? active : "#BBB"} />
                    </div>
                    <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 26, color: reached ? INK : GREY, marginTop: 10, whiteSpace: "nowrap" }}>{node.label}</div>
                  </div>
                );
              })}
              <div style={{ position: "absolute", left: bx - 26, top: 0 - hop, width: 52, height: 46, background: "#C8935A", border: `4px solid ${INK}`, borderRadius: 8, opacity: c.t > at + 0.2 ? 1 : 0, boxShadow: "0 8px 14px rgba(0,0,0,0.2)" }}>
                <div style={{ position: "absolute", left: 18, top: 0, width: 8, height: 38, background: "#F1E2C8" }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- beginner vs pro
const Bvp: React.FC<{ p: Extract<Prop, { kind: "bvp" }>; c: PropCtx }> = ({ p, c }) => {
  const proAt = p.proAt ?? c.dur * 0.45;
  const h = sp(c, 0, { damping: 14 });
  const b = sp(c, 0.12, { damping: 12 });
  const r = sp(c, proAt, { damping: 10, stiffness: 200 });
  const strike = ease((c.t - proAt - 0.25) / 0.35);
  const dim = interpolate(c.t, [proAt, proAt + 0.35], [1, 0.55], clamp);
  const shake = c.t > 0.2 && c.t < 0.7 ? Math.sin(c.t * 60) * 4 * (0.7 - c.t) : 0;
  const tag = (txt: string, bg: string, fg: string): React.CSSProperties => ({
    display: "inline-block",
    background: bg,
    color: fg,
    fontFamily: SANS,
    fontWeight: 900,
    fontSize: 30,
    letterSpacing: 3,
    padding: "6px 18px",
    borderRadius: 10,
  });
  return (
    <div style={{ position: "relative", width: 940, height: 860, display: "flex", flexDirection: "column", justifyContent: "center", paddingBottom: 60 }}>
      <div style={{ ...mono(28, INK), opacity: h, transform: `translateY(${interpolate(h, [0, 1], [-30, 0])}px)`, marginBottom: 22, textTransform: "uppercase" }}>
        {`// ${p.round}`}
      </div>
      <div
        style={{
          position: "relative",
          ...card,
          background: "#E9E8E5",
          border: "2px solid #D2D1CD",
          boxShadow: "none",
          padding: "30px 36px 36px",
          opacity: interpolate(b, [0, 0.3], [0, 1], clamp) * dim,
          transform: `translateX(${interpolate(b, [0, 1], [-200, 0]) + shake}px) rotate(${interpolate(b, [0, 1], [-5, -1.2])}deg) scale(${interpolate(c.t, [proAt, proAt + 0.35], [1, 0.94], clamp)})`,
          transformOrigin: "left center",
        }}
      >
        <div style={tag("BEGINNER", "#9A9A9A", "#fff")}>BEGINNER</div>
        <div style={{ position: "relative", marginTop: 18, fontFamily: SANS, fontWeight: 600, fontSize: 50, lineHeight: 1.18, color: "#555" }}>
          {p.beginner}
          <div style={{ position: "absolute", left: -8, top: "50%", height: 7, width: `${strike * 104}%`, background: c.accent, borderRadius: 4, transform: "rotate(-2deg)" }} />
        </div>
        <div style={{ position: "absolute", right: 26, top: 22, width: 64, height: 64, borderRadius: 32, border: "5px solid #9A9A9A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 40, color: "#9A9A9A" }}>✕</div>
      </div>
      <div
        style={{
          position: "relative",
          marginTop: -18,
          marginLeft: 40,
          ...card,
          border: `4px solid ${INK}`,
          padding: "30px 36px 34px",
          opacity: interpolate(r, [0, 0.25], [0, 1], clamp),
          transform: `translateY(${interpolate(r, [0, 1], [260, 0])}px) rotate(${interpolate(r, [0, 1], [7, 1.2])}deg)`,
        }}
      >
        <div style={tag("PRO", INK, "#fff")}>PRO</div>
        <div style={{ marginTop: 18, fontFamily: SANS, fontWeight: 700, fontSize: 58, lineHeight: 1.14, color: INK }}>{p.pro}</div>
        {p.tip ? (
          <div style={{ marginTop: 20, ...mono(30, c.accent), opacity: sp(c, proAt + 0.45) }}>{`→ ${p.tip}`}</div>
        ) : null}
        <div style={{ position: "absolute", right: 24, top: 20, width: 70, height: 70, borderRadius: 35, background: c.accent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 44, color: "#fff", transform: `scale(${sp(c, proAt + 0.3, { damping: 7, stiffness: 280 })})` }}>✓</div>
        <div
          style={{
            position: "absolute",
            right: -26,
            bottom: -30,
            background: c.accent,
            color: "#fff",
            fontFamily: SANS,
            fontWeight: 900,
            fontSize: 36,
            padding: "6px 20px",
            borderRadius: 10,
            transform: `rotate(-8deg) scale(${sp(c, proAt + 0.55, { damping: 8, stiffness: 260 })})`,
          }}
        >
          PRO MOVE
        </div>
      </div>
    </div>
  );
};

const VsTitle: React.FC<{ p: Extract<Prop, { kind: "vstitle" }>; c: PropCtx }> = ({ p, c }) => {
  const a = sp(c, 0, { damping: 11 });
  const v = sp(c, 0.25, { damping: 7, stiffness: 260 });
  const b = sp(c, 0.4, { damping: 11 });
  const rt = sp(c, 0.7, { damping: 13 });
  const box = (bg: string, fg: string): React.CSSProperties => ({
    background: bg,
    color: fg,
    fontFamily: SANS,
    fontWeight: 900,
    fontSize: 120,
    letterSpacing: 4,
    padding: "18px 44px",
    borderRadius: 22,
    display: "inline-block",
  });
  return (
    <div style={{ width: 940, height: 860, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
      <div style={{ ...box("#CFCFCC", "#6A6A6A"), opacity: a, transform: `translateX(${interpolate(a, [0, 1], [-300, 0])}px) rotate(-3deg)` }}>BEGINNER</div>
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 150, color: c.accent, lineHeight: 1, transform: `scale(${v}) rotate(${interpolate(v, [0, 1], [-30, 0])}deg)` }}>vs</div>
      <div style={{ ...box(INK, "#fff"), opacity: b, transform: `translateX(${interpolate(b, [0, 1], [300, 0])}px) rotate(2deg)` }}>PRO</div>
      <div style={{ marginTop: 40, fontFamily: SANS, fontWeight: 800, fontSize: 58, color: INK, opacity: rt, transform: `translateY(${interpolate(rt, [0, 1], [40, 0])}px)` }}>{p.route}</div>
      {p.sub ? <div style={{ ...mono(28), opacity: rt }}>{p.sub}</div> : null}
    </div>
  );
};

export const PropView: React.FC<{ prop: Prop; c: PropCtx }> = ({ prop, c }) => {
  switch (prop.kind) {
    case "counter":
      return <Counter p={prop} c={c} />;
    case "crowd":
      return <Crowd p={prop} c={c} />;
    case "versus":
      return <Versus p={prop} c={c} />;
    case "explode":
      return <Explode p={prop} c={c} />;
    case "phone":
      return <Phone p={prop} c={c} />;
    case "checklist":
      return <Checklist p={prop} c={c} />;
    case "card":
      return <Card p={prop} c={c} />;
    case "chart":
      return <Chart p={prop} c={c} />;
    case "steps":
      return <Steps p={prop} c={c} />;
    case "prompt":
      return <PromptBox p={prop} c={c} />;
    case "cta":
      return <Cta p={prop} c={c} />;
    case "proof":
      return <Proof p={prop} c={c} />;
    case "lanes":
      return <Lanes p={prop} c={c} />;
    case "bvp":
      return <Bvp p={prop} c={c} />;
    case "vstitle":
      return <VsTitle p={prop} c={c} />;
  }
};
