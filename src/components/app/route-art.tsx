import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Lanzo's own picture for each route: a bright scene in the route's colour,
 * drawn in code (no platform logos: their brand rules don't allow them, and
 * they would look like a partnership). A small gold fin, Lanzo's mark,
 * swims in every scene.
 */

const INK = "#1E1B4B";
const GOLD = "#FBBF24";
const W = "#FFFFFF";

type Scene = { from: string; to: string; draw: ReactNode };

const shadow = (cx: number, w: number) => (
  <ellipse cx={cx} cy={104} rx={w} ry={5} fill={INK} opacity={0.18} />
);

const sparkle = (x: number, y: number, s = 1, fill = W) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 -8 C1 -2 2 -1 8 0 C2 1 1 2 0 8 C-1 2 -2 1 -8 0 C-2 -1 -1 -2 0 -8Z"
    fill={fill}
  />
);

const scenes: Record<string, Scene> = {
  "shopify-dropshipping": {
    from: "#818CF8",
    to: "#4338CA",
    draw: (
      <>
        {shadow(160, 44)}
        {/* Shopping bag */}
        <path d="M128 44 H192 L198 102 H122 Z" fill={W} />
        <path d="M128 44 H192 L194 58 H126 Z" fill="#E0E7FF" />
        <path
          d="M146 52 V40 a14 14 0 0 1 28 0 V52"
          fill="none"
          stroke={INK}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <circle cx={146} cy={54} r={3.5} fill={INK} />
        <circle cx={174} cy={54} r={3.5} fill={INK} />
        <path
          d="M150 76 l8 8 l14 -16"
          fill="none"
          stroke="#4F46E5"
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Parcel on its way */}
        <g transform="translate(212 58) rotate(12)">
          <rect width={30} height={26} rx={3} fill={GOLD} />
          <rect x={12} width={6} height={26} fill="#D97706" />
        </g>
        <path
          d="M206 96 q10 -2 18 -14"
          fill="none"
          stroke={W}
          strokeWidth={3}
          strokeDasharray="2 6"
          strokeLinecap="round"
        />
        {sparkle(104, 34, 0.9)}
      </>
    ),
  },
  "print-on-demand": {
    from: "#F9A8D4",
    to: "#DB2777",
    draw: (
      <>
        {shadow(160, 50)}
        {/* T-shirt */}
        <path
          d="M140 22 L118 30 L100 52 L118 62 L126 54 V102 H194 V54 L202 62 L220 52 L202 30 L180 22 C176 32 144 32 140 22 Z"
          fill={W}
        />
        <path
          d="M140 22 C144 32 176 32 180 22"
          fill="none"
          stroke="#FBCFE8"
          strokeWidth={4}
        />
        {/* Its print: a lightning bolt */}
        <path
          d="M164 46 L148 72 H160 L154 92 L174 62 H162 L168 46 Z"
          fill={GOLD}
          stroke="#D97706"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {sparkle(236, 36, 1)}
        {sparkle(90, 84, 0.7)}
      </>
    ),
  },
  "amazon-fba": {
    from: "#FCD34D",
    to: "#D97706",
    draw: (
      <>
        {shadow(160, 62)}
        {/* Pallet of boxes, ready for the warehouse */}
        <rect x={100} y={96} width={120} height={8} rx={2} fill="#92400E" />
        {[
          [104, 64],
          [140, 64],
          [176, 64],
          [122, 32],
          [158, 32],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <rect width={40} height={32} rx={3} fill={W} />
            <rect x={16} width={8} height={32} fill="#FDE68A" />
            <rect x={4} y={22} width={10} height={4} rx={1} fill="#FCD34D" />
          </g>
        ))}
        {/* Warehouse arrow */}
        <path
          d="M236 50 h28 m-10 -10 l10 10 l-10 10"
          fill="none"
          stroke={W}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {sparkle(80, 40, 0.9)}
      </>
    ),
  },
  "amazon-fbm": {
    from: "#FDBA74",
    to: "#EA580C",
    draw: (
      <>
        {shadow(150, 54)}
        {/* Little house: you ship it yourself */}
        <path d="M86 70 L112 48 L138 70 V102 H86 Z" fill="#FFEDD5" />
        <path
          d="M80 72 L112 44 L144 72"
          fill="none"
          stroke={W}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x={104} y={80} width={16} height={22} rx={2} fill="#C2410C" />
        {/* Open parcel with a heart */}
        <path d="M156 60 H224 V102 H156 Z" fill={W} />
        <path d="M156 60 L146 46 H210 L224 60 Z" fill="#FED7AA" />
        <path d="M224 60 L236 48 L226 44 L210 46 Z" fill="#FFEDD5" />
        <path
          d="M190 92 C176 82 174 72 182 69 C186 67 189 70 190 73 C191 70 194 67 198 69 C206 72 204 82 190 92 Z"
          fill="#EA580C"
        />
        {sparkle(248, 32, 0.9)}
      </>
    ),
  },
  "amazon-kdp": {
    from: "#5EEAD4",
    to: "#0F766E",
    draw: (
      <>
        {shadow(160, 64)}
        {/* Open book */}
        <path
          d="M160 40 C140 30 116 30 98 36 V98 C116 92 140 92 160 102 Z"
          fill={W}
        />
        <path
          d="M160 40 C180 30 204 30 222 36 V98 C204 92 180 92 160 102 Z"
          fill="#F0FDFA"
        />
        <path d="M160 40 V102" stroke="#99F6E4" strokeWidth={3} />
        {[52, 62, 72, 82].map((y) => (
          <g key={y}>
            <path
              d={`M110 ${y} q20 -5 40 0`}
              fill="none"
              stroke="#99F6E4"
              strokeWidth={3}
              strokeLinecap="round"
            />
            <path
              d={`M170 ${y} q20 -5 40 0`}
              fill="none"
              stroke="#99F6E4"
              strokeWidth={3}
              strokeLinecap="round"
            />
          </g>
        ))}
        {/* Bookmark */}
        <path d="M196 28 V52 L203 46 L210 52 V28 Z" fill={GOLD} />
        {sparkle(240, 30, 1)}
        {sparkle(84, 70, 0.6)}
      </>
    ),
  },
  "digital-products-ai": {
    from: "#C4B5FD",
    to: "#6D28D9",
    draw: (
      <>
        {shadow(160, 50)}
        {/* Tablet with a download */}
        <rect x={116} y={22} width={88} height={80} rx={10} fill={W} />
        <rect x={124} y={30} width={72} height={58} rx={4} fill="#EDE9FE" />
        <path
          d="M160 40 V68 m-12 -12 l12 12 l12 -12"
          fill="none"
          stroke="#6D28D9"
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x={142} y={74} width={36} height={6} rx={3} fill="#6D28D9" />
        <circle cx={160} cy={95} r={3} fill="#C4B5FD" />
        {/* Files flying out */}
        <g transform="translate(214 36) rotate(10)">
          <path d="M0 0 H18 L26 8 V34 H0 Z" fill={W} />
          <path d="M18 0 V8 H26" fill="#DDD6FE" />
        </g>
        {sparkle(100, 36, 1.1, GOLD)}
        {sparkle(232, 88, 0.8)}
        {sparkle(92, 76, 0.6)}
      </>
    ),
  },
  "faceless-youtube": {
    from: "#7DD3FC",
    to: "#0369A1",
    draw: (
      <>
        {shadow(156, 56)}
        {/* Video screen with play */}
        <rect x={104} y={26} width={104} height={66} rx={12} fill={W} />
        <path d="M146 44 L176 59 L146 74 Z" fill="#0284C7" />
        <rect x={146} y={92} width={20} height={8} fill={W} />
        <rect x={132} y={98} width={48} height={6} rx={3} fill={W} />
        {/* Microphone: your voice, not your face */}
        <rect x={222} y={42} width={18} height={30} rx={9} fill={GOLD} />
        <path
          d="M216 62 a15 15 0 0 0 30 0"
          fill="none"
          stroke={W}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <path
          d="M231 78 V92"
          stroke={W}
          strokeWidth={4}
          strokeLinecap="round"
        />
        {sparkle(86, 40, 0.9)}
      </>
    ),
  },
  freelancing: {
    from: "#6EE7B7",
    to: "#047857",
    draw: (
      <>
        {shadow(156, 64)}
        {/* Laptop */}
        <rect x={106} y={34} width={96} height={60} rx={6} fill={W} />
        <rect x={114} y={42} width={80} height={44} rx={3} fill="#D1FAE5" />
        <path d="M94 94 H214 L206 104 H102 Z" fill="#ECFDF5" />
        <path
          d="M126 56 h40 M126 66 h56 M126 76 h30"
          stroke="#10B981"
          strokeWidth={5}
          strokeLinecap="round"
        />
        {/* Message from a client */}
        <path
          d="M206 18 H252 a6 6 0 0 1 6 6 V44 a6 6 0 0 1 -6 6 H224 L214 58 V50 H206 a6 6 0 0 1 -6 -6 V24 a6 6 0 0 1 6 -6 Z"
          fill={GOLD}
        />
        <circle cx={218} cy={34} r={3.5} fill={INK} />
        <circle cx={229} cy={34} r={3.5} fill={INK} />
        <circle cx={240} cy={34} r={3.5} fill={INK} />
        {/* Coffee */}
        <rect x={74} y={78} width={18} height={24} rx={4} fill={W} />
        <path
          d="M92 84 a6 6 0 0 1 0 12"
          fill="none"
          stroke={W}
          strokeWidth={3}
        />
        <path
          d="M80 70 q4 -5 0 -10 M88 70 q4 -5 0 -10"
          fill="none"
          stroke={W}
          strokeWidth={2.5}
          strokeLinecap="round"
          opacity={0.8}
        />
      </>
    ),
  },
  "ugc-creator": {
    from: "#FDA4AF",
    to: "#E11D48",
    draw: (
      <>
        {shadow(150, 54)}
        {/* Phone on a small tripod, filming */}
        <path
          d="M136 82 L122 104 M136 82 L150 104 M136 82 V104"
          stroke={W}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <rect x={114} y={16} width={44} height={70} rx={8} fill={W} />
        <rect x={119} y={24} width={34} height={52} rx={3} fill="#FFE4E6" />
        <circle cx={136} cy={50} r={9} fill="#E11D48" />
        <circle cx={136} cy={50} r={4} fill={W} />
        {/* The product being reviewed */}
        <rect x={184} y={52} width={30} height={50} rx={8} fill={W} />
        <rect x={192} y={42} width={14} height={12} rx={3} fill={GOLD} />
        <rect x={190} y={70} width={18} height={14} rx={2} fill="#FECDD3" />
        {/* Ring light */}
        <circle
          cx={240}
          cy={40}
          r={14}
          fill="none"
          stroke={W}
          strokeWidth={5}
        />
        {sparkle(90, 34, 0.9)}
      </>
    ),
  },
};

/** Lanzo's gold fin, peeking out of the bottom corner. */
const fin = (
  <path
    d="M276 120 C278 104 286 92 300 86 C296 98 296 110 300 120 Z"
    fill={GOLD}
    stroke="#D97706"
    strokeWidth={2}
  />
);

export function RouteArt({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const scene = scenes[slug] ?? scenes["shopify-dropshipping"];
  const id = `route-art-${slug}`;
  return (
    <div
      aria-hidden="true"
      className={cn("relative overflow-hidden rounded-2xl", className)}
    >
      <svg
        viewBox="0 0 320 120"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={scene.from} />
            <stop offset="1" stopColor={scene.to} />
          </linearGradient>
        </defs>
        <rect width={320} height={120} fill={`url(#${id})`} />
        <circle cx={300} cy={6} r={46} fill={W} opacity={0.14} />
        <circle cx={18} cy={118} r={38} fill={W} opacity={0.1} />
        {scene.draw}
        {fin}
      </svg>
    </div>
  );
}

/** A route's two colours (light, dark), for things drawn to match it. */
export function routeTone(slug: string | null | undefined): [string, string] {
  const scene = (slug && scenes[slug]) || null;
  return scene ? [scene.from, scene.to] : ["#A5B4FC", "#4F46E5"];
}
