// Black-and-white stick-figure animations, drawn in code (100% original).
// Each "art" is a small looped story that says one idea without words:
// building vs polishing, climbing, scrolling, stacking days.
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export type Art =
  "versus" | "stairs" | "scroll" | "stack" | "crossroads" | "calendar" | "desk";

const INK = "#ffffff";
const DIM = "rgba(255,255,255,0.32)";
const GOLD = "#f5b82e";
const W = 1080;
const H = 1000; // drawing area height (the scene places it under the text)

type Limb = [number, number]; // [upper angle, lower angle], degrees from straight down
type Pose = {
  tilt: number; // body lean, degrees (+ = forward/right)
  head: number; // head nod, degrees
  armL: Limb;
  armR: Limb;
  legL: Limb;
  legR: Limb;
};

const STAND: Pose = {
  tilt: 0,
  head: 0,
  armL: [-12, -6],
  armR: [12, 6],
  legL: [-8, 0],
  legR: [8, 0],
};

const rad = (d: number) => (d * Math.PI) / 180;
const end = (x: number, y: number, len: number, deg: number) => ({
  x: x + Math.sin(rad(deg)) * len,
  y: y + Math.cos(rad(deg)) * len,
});

/** One stick figure. (x, y) is the hip; size is the full height. */
const Figure: React.FC<{
  x: number;
  y: number;
  size?: number;
  pose: Pose;
  color?: string;
  flip?: boolean;
}> = ({ x, y, size = 300, pose, color = INK, flip = false }) => {
  const s = size / 300;
  const sw = 11 * s;
  const torso = 105 * s;
  const upper = 62 * s;
  const lower = 58 * s;
  const leg = 70 * s;
  const shin = 68 * s;
  // Angles: 0 = straight down, 90 = pointing right, 180 = up.
  const neck = end(x, y, torso, 180 - pose.tilt);
  const shoulder = end(x, y, torso * 0.85, 180 - pose.tilt);
  const headC = end(neck.x, neck.y, 30 * s, 180 - pose.tilt - pose.head);
  const limb = (
    ox: number,
    oy: number,
    [a, b]: Limb,
    l1: number,
    l2: number,
  ) => {
    const j = end(ox, oy, l1, a);
    const e = end(j.x, j.y, l2, a + b);
    return `M${ox},${oy} L${j.x},${j.y} L${e.x},${e.y}`;
  };
  return (
    <g
      transform={flip ? `translate(${2 * x},0) scale(-1,1)` : undefined}
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d={`M${x},${y} L${neck.x},${neck.y}`} />
      <circle cx={headC.x} cy={headC.y} r={26 * s} fill={color} stroke="none" />
      <path d={limb(shoulder.x, shoulder.y, pose.armL, upper, lower)} />
      <path d={limb(shoulder.x, shoulder.y, pose.armR, upper, lower)} />
      <path d={limb(x, y, pose.legL, leg, shin)} />
      <path d={limb(x, y, pose.legR, leg, shin)} />
    </g>
  );
};

const walk = (phase: number): Pose => {
  const sw = Math.sin(phase) * 28;
  return {
    tilt: 4,
    head: 0,
    armL: [-sw * 0.8, -15],
    armR: [sw * 0.8, -15],
    legL: [sw, Math.max(0, -sw) * 0.9],
    legR: [-sw, Math.max(0, sw) * 0.9],
  };
};

// Bent over, hands down in front (placing or polishing a brick).
const bend = (t: number, reach = 0): Pose => ({
  tilt: 40 + Math.sin(t) * 4,
  head: 5,
  armL: [12 + reach + Math.sin(t) * 12, 6],
  armR: [28 + reach + Math.sin(t + 0.8) * 10, 4],
  legL: [-14, 22],
  legR: [10, 16],
});

// Sitting on a stool facing right, forearms forward (typing).
const sit = (typing: number, look = 15): Pose => ({
  tilt: 8,
  head: look,
  armL: [32, 58 + Math.sin(typing) * 6],
  armR: [40, 52 + Math.cos(typing) * 6],
  legL: [86, -84],
  legR: [92, -90],
});

const Ground: React.FC<{ y: number }> = ({ y }) => (
  <line x1={60} x2={W - 60} y1={y} y2={y} stroke={DIM} strokeWidth={4} />
);

const Label: React.FC<{
  x: number;
  y: number;
  text?: string;
  color?: string;
  size?: number;
}> = ({ x, y, text, color = INK, size = 34 }) =>
  text ? (
    <text
      x={x}
      y={y}
      fill={color}
      fontFamily="Geist"
      fontWeight={600}
      fontSize={size}
      letterSpacing={8}
      textAnchor="middle"
    >
      {text.toUpperCase()}
    </text>
  ) : null;

const Brick: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  fill?: string;
}> = ({ x, y, w = 74, h = 38, fill = "none" }) => (
  <rect
    x={x}
    y={y}
    width={w}
    height={h}
    rx={4}
    fill={fill}
    stroke={INK}
    strokeWidth={5}
  />
);

export const FigureArt: React.FC<{
  art: Art;
  labels?: string[];
  count?: number;
  /** Frames already shown by earlier scenes of the same story, and the
   * story's total length, so counters keep going across sentences. */
  offset?: number;
  span?: number;
}> = ({ art, labels = [], count, offset = 0, span }) => {
  const frame = useCurrentFrame() + offset;
  const { durationInFrames } = useVideoConfig();
  const total = span ?? durationInFrames;
  const p = Math.min(1, frame / Math.max(1, total - 15));
  const ground = 860;

  let body: React.ReactNode = null;
  switch (art) {
    case "versus": {
      // Left: polishes the same brick forever. Right: the wall keeps growing.
      const placed = Math.floor(interpolate(p, [0, 1], [1, 15]));
      const wall = Array.from({ length: placed }, (_, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        return (
          <Brick
            key={i}
            x={760 + col * 74 - (row % 2) * 30}
            y={ground - 40 - row * 40}
            w={70}
            h={36}
          />
        );
      });
      body = (
        <>
          <Ground y={ground} />
          <Brick
            x={250}
            y={ground - 40}
            w={70}
            h={36}
            fill="rgba(255,255,255,0.2)"
          />
          <Figure
            x={150}
            y={ground - 158}
            size={360}
            pose={bend(frame / 1.6)}
          />
          {wall}
          <Figure
            x={630}
            y={ground - 158}
            size={360}
            pose={bend(frame / 5, 10)}
          />
          <Label x={250} y={360} text={labels[0] ?? "Watching"} color={DIM} />
          <Label x={790} y={360} text={labels[1] ?? "Building"} />
        </>
      );
      break;
    }
    case "stairs": {
      const steps = 7;
      const sw = 120;
      const sh = 70;
      const x0 = 150;
      const pos = interpolate(p, [0, 0.95], [0, steps - 1], {
        extrapolateRight: "clamp",
      });
      const i = Math.floor(pos);
      const f = pos - i;
      const fx = x0 + 60 + pos * sw;
      const fy =
        ground -
        106 -
        i * sh -
        Math.sin(Math.min(f, 1) * Math.PI) * 20 -
        (f > 0.5 ? sh * (f - 0.5) * 2 : 0);
      body = (
        <>
          <path
            d={Array.from(
              { length: steps },
              (_, k) =>
                `${k === 0 ? "M" : "L"}${x0 + k * sw},${ground - k * sh} L${x0 + (k + 1) * sw},${ground - k * sh} L${x0 + (k + 1) * sw},${ground - (k + 1) * sh}`,
            ).join(" ")}
            stroke={INK}
            strokeWidth={6}
            fill="none"
          />
          <line
            x1={x0 + steps * sw - 20}
            x2={x0 + steps * sw - 20}
            y1={ground - steps * sh}
            y2={ground - steps * sh - 160}
            stroke={INK}
            strokeWidth={6}
          />
          <path
            d={`M${x0 + steps * sw - 20},${ground - steps * sh - 160} l90,30 l-90,30 z`}
            fill={GOLD}
          />
          <Figure x={fx} y={fy} size={230} pose={walk(frame / 4)} />
          <Label
            x={540}
            y={ground + 80}
            text={labels[0] ?? "One step a day"}
            color={DIM}
          />
        </>
      );
      break;
    }
    case "scroll": {
      // Sitting, scrolling. Saved posts pile up; nothing gets built.
      const saved = Math.floor(interpolate(p, [0, 1], [0, 200]));
      const piles = Math.min(14, Math.floor(p * 14));
      body = (
        <>
          <Ground y={ground} />
          <line
            x1={470}
            x2={610}
            y1={ground - 120}
            y2={ground - 120}
            stroke={INK}
            strokeWidth={8}
          />
          <line
            x1={490}
            x2={490}
            y1={ground - 120}
            y2={ground}
            stroke={INK}
            strokeWidth={8}
          />
          <line
            x1={590}
            x2={590}
            y1={ground - 120}
            y2={ground}
            stroke={INK}
            strokeWidth={8}
          />
          <Figure
            x={540}
            y={ground - 130}
            size={330}
            pose={{ ...sit(0, 35), tilt: 20, armL: [40, 75], armR: [48, 70] }}
          />
          <rect
            x={650}
            y={ground - 280}
            width={38}
            height={64}
            rx={7}
            fill={INK}
          />
          <circle
            cx={669}
            cy={ground - 248}
            r={130}
            fill="rgba(255,255,255,0.07)"
          />
          {Array.from({ length: piles }, (_, k) => (
            <path
              key={k}
              d={`M${170 + (k % 7) * 30},${ground - 30 - Math.floor(k / 7) * 60 - (k % 2) * 8} m-14,-24 h28 v40 l-14,-10 l-14,10 z`}
              fill="none"
              stroke={DIM}
              strokeWidth={4}
            />
          ))}
          <Label x={540} y={360} text={`${labels[0] ?? "Saved"}: ${saved}`} />
          <Label
            x={540}
            y={420}
            text={`${labels[1] ?? "Started"}: 0`}
            color={GOLD}
          />
        </>
      );
      break;
    }
    case "stack": {
      const total = count ?? 100;
      const shown = Math.max(1, Math.floor(interpolate(p, [0, 1], [1, total])));
      const blocks = Math.min(18, Math.ceil((shown / total) * 18));
      body = (
        <>
          <Ground y={ground} />
          {Array.from({ length: blocks }, (_, k) => (
            <rect
              key={k}
              x={460 - (k % 2) * 6}
              y={ground - 26 - k * 26}
              width={160}
              height={22}
              rx={3}
              fill={k === blocks - 1 ? GOLD : INK}
            />
          ))}
          <Figure
            x={300}
            y={ground - 150}
            size={340}
            pose={{ ...STAND, armR: [125, 0] }}
          />
          <text
            x={760}
            y={ground - 200}
            fill={INK}
            fontFamily="Bricolage Grotesque"
            fontWeight={800}
            fontSize={120}
          >
            {shown}
          </text>
          <Label
            x={840}
            y={ground - 140}
            text={labels[0] ?? "Days"}
            color={DIM}
          />
        </>
      );
      break;
    }
    case "crossroads": {
      const t = interpolate(p, [0.15, 1], [0, 1], { extrapolateLeft: "clamp" });
      const fx = interpolate(t, [0, 1], [540, 830]);
      const fy = interpolate(t, [0, 1], [ground - 40, ground - 520]);
      body = (
        <>
          <path
            d={`M540,${ground + 40} L540,${ground - 200} L250,${ground - 620}`}
            stroke={DIM}
            strokeWidth={50}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d={`M540,${ground - 200} L830,${ground - 620}`}
            stroke="rgba(255,255,255,0.75)"
            strokeWidth={50}
            fill="none"
            strokeLinecap="round"
          />
          <Label
            x={230}
            y={ground - 680}
            text={labels[0] ?? "Keep watching"}
            color={DIM}
          />
          <Label
            x={850}
            y={ground - 680}
            text={labels[1] ?? "Start building"}
            color={GOLD}
          />
          <Figure
            x={fx}
            y={fy - 140}
            size={200}
            pose={walk(frame / 4)}
            color="#000"
          />
          <Figure x={fx} y={fy - 140} size={180} pose={walk(frame / 4)} />
        </>
      );
      break;
    }
    case "calendar": {
      const cells = 35;
      const done = Math.floor(interpolate(p, [0, 1], [0, cells]));
      body = (
        <>
          {Array.from({ length: cells }, (_, k) => {
            const cx = 190 + (k % 7) * 105;
            const cy = 330 + Math.floor(k / 7) * 105;
            return (
              <g key={k}>
                <rect
                  x={cx}
                  y={cy}
                  width={86}
                  height={86}
                  rx={14}
                  fill="none"
                  stroke={k < done ? INK : DIM}
                  strokeWidth={4}
                />
                {k < done ? (
                  <path
                    d={`M${cx + 20},${cy + 45} l18,18 l30,-36`}
                    stroke={k === done - 1 ? GOLD : INK}
                    strokeWidth={9}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : null}
              </g>
            );
          })}
          <Label
            x={540}
            y={950}
            text={`${labels[0] ?? "Day"} ${Math.max(1, done)}`}
          />
        </>
      );
      break;
    }
    case "desk": {
      body = (
        <>
          <Ground y={ground} />
          <line
            x1={520}
            x2={900}
            y1={ground - 190}
            y2={ground - 190}
            stroke={INK}
            strokeWidth={8}
          />
          <line
            x1={860}
            x2={860}
            y1={ground - 190}
            y2={ground}
            stroke={INK}
            strokeWidth={8}
          />
          <path
            d={`M600,${ground - 194} l120,0 l40,-110 l-120,0 z`}
            fill="rgba(255,255,255,0.12)"
            stroke={INK}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          <line
            x1={380}
            x2={500}
            y1={ground - 120}
            y2={ground - 120}
            stroke={INK}
            strokeWidth={8}
          />
          <line
            x1={400}
            x2={400}
            y1={ground - 120}
            y2={ground}
            stroke={INK}
            strokeWidth={8}
          />
          <Figure x={430} y={ground - 130} size={320} pose={sit(frame / 1.3)} />
          <circle
            cx={690}
            cy={ground - 250}
            r={150}
            fill="rgba(245,184,46,0.07)"
          />
          <Label x={540} y={ground + 80} text={labels[0]} color={DIM} />
        </>
      );
      break;
    }
  }

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      {body}
    </svg>
  );
};
