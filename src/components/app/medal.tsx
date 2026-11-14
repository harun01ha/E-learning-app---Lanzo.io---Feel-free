import {
  BookOpen,
  CalendarCheck,
  Flag,
  Flame,
  Footprints,
  Hammer,
  Lock,
  type LucideIcon,
  ShieldCheck,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * Badges drawn as medals: a shape per kind (shield for phases, star for
 * routes and streaks, hexagon for real actions, round for the rest), a bright
 * colour per badge, and a bronze, silver or gold rim for levels. Drawn in
 * code, so they stay sharp and load instantly.
 */

const COLOURS: [string, string][] = [
  ["#818CF8", "#4338CA"], // indigo
  ["#FCD34D", "#F59E0B"], // gold
  ["#FB7185", "#E11D48"], // coral
  ["#2DD4BF", "#0F766E"], // teal
  ["#C084FC", "#7C3AED"], // violet
  ["#38BDF8", "#0369A1"], // sky
  ["#A3E635", "#4D7C0F"], // lime
  ["#FDBA74", "#EA580C"], // orange
  ["#F9A8D4", "#DB2777"], // pink
];

/** Level rims: bronze, silver, gold. */
const TIER_RIMS: [string, string][] = [
  ["#E8A26A", "#8C5523"],
  ["#F3F4F6", "#9CA3AF"],
  ["#FDE68A", "#B45309"],
];

type Shape = "circle" | "shield" | "hexagon" | "star";

const GENERAL: Record<
  string,
  { shape: Shape; colour: number; Icon: LucideIcon }
> = {
  "first-lesson": { shape: "circle", colour: 5, Icon: Footprints },
  setup: { shape: "shield", colour: 3, Icon: ShieldCheck },
  "quick-win": { shape: "star", colour: 1, Icon: Zap },
  "first-action": { shape: "hexagon", colour: 7, Icon: Hammer },
  sharp: { shape: "circle", colour: 4, Icon: Target },
  "week-goal": { shape: "circle", colour: 6, Icon: CalendarCheck },
  phase: { shape: "shield", colour: 0, Icon: Flag },
  "ten-lessons": { shape: "hexagon", colour: 8, Icon: BookOpen },
  "streak-4": { shape: "star", colour: 2, Icon: Flame },
  "route-done": { shape: "star", colour: 1, Icon: Trophy },
};

function hash(text: string) {
  let h = 0;
  for (const c of text) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

/** Shape, colour and what sits in the middle of a badge, from its id. */
export function medalStyle(id: string) {
  const general = GENERAL[id];
  if (general)
    return {
      shape: general.shape,
      colour: COLOURS[general.colour],
      Icon: general.Icon,
      label: null,
    };
  const [route, part = ""] = id.split(":");
  const phase = /^phase-(\d+)$/.exec(part);
  if (phase) {
    const n = Number(phase[1]);
    return {
      shape: "shield" as Shape,
      colour: COLOURS[(hash(route) + n - 1) % COLOURS.length],
      Icon: null,
      label: String(n),
    };
  }
  return {
    shape: "star" as Shape,
    colour: COLOURS[1],
    Icon: Trophy,
    label: null,
  };
}

function starPoints(outer: number, inner: number, count = 12) {
  const pts: string[] = [];
  for (let i = 0; i < count * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / count - Math.PI / 2;
    pts.push(
      `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`,
    );
  }
  return pts.join(" ");
}

function ShapeEl({
  shape,
  ...rest
}: { shape: Shape } & React.SVGProps<SVGElement>) {
  const props = rest as Record<string, unknown>;
  switch (shape) {
    case "circle":
      return <circle cx={50} cy={50} r={46} {...props} />;
    case "shield":
      return (
        <path
          d="M50 4 L90 17 V48 C90 73 72 89 50 97 C28 89 10 73 10 48 V17 Z"
          {...props}
        />
      );
    case "hexagon":
      return (
        <polygon points="50,3 91,26.5 91,73.5 50,97 9,73.5 9,26.5" {...props} />
      );
    case "star":
      return <polygon points={starPoints(48, 40)} {...props} />;
  }
}

export function Medal({
  id,
  earned,
  tier = 0,
  preview = false,
  size = 56,
  className,
}: {
  /** The badge's id. */
  id: string;
  earned: boolean;
  /** Level reached: 1 bronze, 2 silver, 3 gold (0 = no levels). */
  tier?: number;
  /** Not earned yet, but shown in colour as something to aim for. */
  preview?: boolean;
  size?: number;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const style = medalStyle(id);
  const lit = earned || preview;
  const [from, to] = style.colour;
  const rim = tier > 0 ? TIER_RIMS[Math.min(tier, 3) - 1] : null;
  const Icon = lit ? style.Icon : Lock;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      className={cn(
        "shrink-0",
        preview && !earned && "opacity-80 saturate-[.8]",
        className,
      )}
    >
      {lit && (
        <defs>
          <linearGradient id={`f${uid}`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
          <linearGradient id={`r${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop
              offset="0"
              stopColor={rim ? rim[0] : "#ffffff"}
              stopOpacity={rim ? 1 : 0.95}
            />
            <stop offset="1" stopColor={rim ? rim[1] : to} />
          </linearGradient>
        </defs>
      )}
      {lit ? (
        <>
          <ShapeEl shape={style.shape} fill={`url(#r${uid})`} />
          <g transform="translate(9 9) scale(0.82)">
            <ShapeEl shape={style.shape} fill={`url(#f${uid})`} />
          </g>
          {/* Shine across the top. */}
          <ellipse
            cx={42}
            cy={28}
            rx={24}
            ry={10}
            fill="#fff"
            opacity={0.28}
            transform="rotate(-18 42 28)"
          />
        </>
      ) : (
        <ShapeEl
          shape={style.shape}
          fill="var(--muted)"
          stroke="var(--border)"
          strokeWidth={3}
          strokeDasharray="6 5"
        />
      )}
      {lit && style.label ? (
        <text
          x={50}
          y={51}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={38}
          fontWeight={800}
          fill="#fff"
          style={{ fontFamily: "var(--font-display, inherit)" }}
        >
          {style.label}
        </text>
      ) : (
        Icon && (
          <Icon
            x={lit ? 29 : 34}
            y={lit ? 29 : 34}
            width={lit ? 42 : 32}
            height={lit ? 42 : 32}
            color={lit ? "#fff" : "var(--muted-foreground)"}
            strokeWidth={2.4}
          />
        )
      )}
    </svg>
  );
}
