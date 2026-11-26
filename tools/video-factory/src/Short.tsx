import { loadFont } from "@remotion/fonts";
import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import { FigureArt } from "./Figures";
import type { Scene, VideoSpec } from "./types";

// Fonts are bundled locally (same faces as the app), so rendering works offline.
const DISPLAY = "Bricolage Grotesque";
const BODY = "Geist";
loadFont({
  family: DISPLAY,
  url: staticFile("fonts/bricolage-grotesque.woff2"),
  weight: "200 800",
});
loadFont({
  family: BODY,
  url: staticFile("fonts/geist.woff2"),
  weight: "100 900",
});

// Lanzo brand colours (from the app's globals.css, converted to hex).
const THEMES = {
  dark: {
    bgTop: "#1b1747",
    bgBottom: "#0d0c1f",
    glow: "rgba(99, 91, 255, 0.45)",
    text: "#ffffff",
    muted: "rgba(255,255,255,0.72)",
    card: "rgba(255,255,255,0.08)",
    cardBorder: "rgba(255,255,255,0.14)",
    mono: false,
  },
  light: {
    bgTop: "#eef0ff",
    bgBottom: "#fdfcf8",
    glow: "rgba(99, 91, 255, 0.25)",
    text: "#1a1b2e",
    muted: "rgba(26,27,46,0.68)",
    card: "rgba(255,255,255,0.9)",
    cardBorder: "rgba(79,70,229,0.18)",
    mono: false,
  },
  // Black and white, cinematic: for motivational edits.
  mono: {
    bgTop: "#000000",
    bgBottom: "#000000",
    glow: "transparent",
    text: "#ffffff",
    muted: "rgba(255,255,255,0.6)",
    card: "rgba(255,255,255,0.06)",
    cardBorder: "rgba(255,255,255,0.2)",
    mono: true,
  },
};
const GOLD = "#f5b82e";
const INDIGO = "#4f46e5";
const GREEN = "#22a06b";
const RED = "#e5484d";

type Theme = (typeof THEMES)["dark"] | (typeof THEMES)["mono"];

// Safe area: TikTok/Reels cover the top ~200px and the bottom ~380px,
// plus a column of buttons on the right.
const SAFE = { top: 230, bottom: 420, left: 80, right: 150 };

export const FPS = 30;

export const totalFrames = (spec: VideoSpec) =>
  spec.scenes.reduce((sum, s) => sum + (s.frames ?? 90), 0);

/** Renders *gold* words. */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*[^*]+\*)/g).map((part, i) =>
      part.startsWith("*") && part.endsWith("*") ? (
        <span key={i} style={{ color: GOLD }}>
          {part.slice(1, -1)}
        </span>
      ) : (
        <React.Fragment key={i}>
          {part.split("\n").map((line, j) => (
            <React.Fragment key={j}>
              {j > 0 ? <br /> : null}
              {line}
            </React.Fragment>
          ))}
        </React.Fragment>
      ),
    )}
  </>
);

const usePop = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  return {
    opacity: interpolate(s, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
    transform: `translateY(${interpolate(s, [0, 1], [60, 0])}px) scale(${interpolate(s, [0, 1], [0.92, 1])})`,
  };
};

const Mascot: React.FC<{ pose: string; size?: number }> = ({
  pose,
  size = 520,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 11 } });
  const bob = Math.sin(frame / 9) * 10;
  return (
    <Img
      src={staticFile(`mascot/shark-${pose}.webp`)}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        transform: `translateY(${interpolate(s, [0, 1], [400, 0]) + bob}px) rotate(${interpolate(s, [0, 1], [-12, 0])}deg)`,
        filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.35))",
      }}
    />
  );
};

const Big: React.FC<{
  children: React.ReactNode;
  size?: number;
  t: Theme;
  delay?: number;
}> = ({ children, size = 104, t, delay = 0 }) => (
  <div
    style={{
      ...usePop(delay),
      fontFamily: DISPLAY,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1.05,
      letterSpacing: -2,
      color: t.text,
      textWrap: "balance",
    }}
  >
    {children}
  </div>
);

const Card: React.FC<{
  children: React.ReactNode;
  t: Theme;
  delay?: number;
  accent?: string;
}> = ({ children, t, delay = 0, accent }) => (
  <div
    style={{
      ...usePop(delay),
      background: t.card,
      border: `3px solid ${accent ?? t.cardBorder}`,
      borderRadius: 40,
      padding: "36px 44px",
    }}
  >
    {children}
  </div>
);

const SceneView: React.FC<{
  scene: Scene;
  t: Theme;
  seg?: { offset: number; span: number };
}> = ({ scene, t, seg }) => {
  const { durationInFrames } = useVideoConfig();
  const frames = scene.frames ?? durationInFrames;
  const body = { fontFamily: BODY, color: t.muted, fontWeight: 500 };

  let content: React.ReactNode = null;
  switch (scene.kind) {
    case "hook":
      content = (
        <Big size={118} t={t}>
          <Rich text={scene.text} />
        </Big>
      );
      break;
    case "point":
      content = (
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <div
            style={{
              ...usePop(0),
              alignSelf: "flex-start",
              background: GOLD,
              color: "#1a1b2e",
              fontFamily: DISPLAY,
              fontWeight: 800,
              fontSize: 56,
              borderRadius: 999,
              padding: "14px 40px",
            }}
          >
            {scene.label}
          </div>
          <Big size={108} t={t} delay={5}>
            <Rich text={scene.text} />
          </Big>
        </div>
      );
      break;
    case "number":
      content = (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <Big size={260} t={t}>
            <span style={{ color: GOLD }}>{scene.value}</span>
          </Big>
          <Big size={76} t={t} delay={8}>
            <Rich text={scene.text} />
          </Big>
        </div>
      );
      break;
    case "list": {
      const step = Math.max(
        8,
        Math.floor((frames * 0.75) / Math.max(1, scene.items.length)),
      );
      content = (
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <Big size={84} t={t}>
            <Rich text={scene.title} />
          </Big>
          {scene.items.map((item, i) => (
            <Card key={i} t={t} delay={10 + i * step}>
              <div
                style={{
                  ...body,
                  color: t.text,
                  fontSize: 54,
                  fontWeight: 700,
                  display: "flex",
                  gap: 24,
                }}
              >
                <span style={{ color: GOLD }}>✓</span>
                <span>
                  <Rich text={item} />
                </span>
              </div>
            </Card>
          ))}
        </div>
      );
      break;
    }
    case "myth": {
      const half = Math.floor(frames * 0.42);
      content = (
        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <Card t={t} accent={RED}>
            <div style={{ ...body, color: RED, fontSize: 44, fontWeight: 700 }}>
              MYTH
            </div>
            <div
              style={{
                fontFamily: DISPLAY,
                fontWeight: 700,
                fontSize: 70,
                color: t.text,
                lineHeight: 1.1,
                textDecoration:
                  useCurrentFrame() > half ? "line-through" : "none",
                textDecorationColor: RED,
                textDecorationThickness: 8,
              }}
            >
              <Rich text={scene.myth} />
            </div>
          </Card>
          <Card t={t} accent={GREEN} delay={half}>
            <div
              style={{ ...body, color: GREEN, fontSize: 44, fontWeight: 700 }}
            >
              REALITY
            </div>
            <div
              style={{
                fontFamily: DISPLAY,
                fontWeight: 700,
                fontSize: 70,
                color: t.text,
                lineHeight: 1.1,
              }}
            >
              <Rich text={scene.truth} />
            </div>
          </Card>
        </div>
      );
      break;
    }
    case "screen":
      content = <Screen scene={scene} t={t} />;
      break;
    case "figure":
      content = (
        <>
          {scene.text ? (
            <Big size={88} t={t}>
              <Rich text={scene.text} />
            </Big>
          ) : null}
        </>
      );
      break;
    case "meme":
    case "broll":
    case "timer":
    case "outro":
      break;
    case "cta":
      content = (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 40,
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Img
            src={staticFile("brand/lanzo-icon-512.png")}
            style={{
              ...usePop(0),
              width: 220,
              height: 220,
              borderRadius: 52,
            }}
          />
          <Big size={92} t={t} delay={6}>
            <Rich text={scene.text} />
          </Big>
          <div
            style={{
              ...usePop(14),
              background: INDIGO,
              color: "#fff",
              fontFamily: BODY,
              fontWeight: 700,
              fontSize: 50,
              borderRadius: 999,
              padding: "22px 56px",
            }}
          >
            Free on Lanzo · link in bio
          </div>
        </div>
      );
      break;
  }

  const voice = scene.audio ? (
    <Html5Audio src={staticFile(scene.audio)} />
  ) : null;
  if (scene.kind === "meme") {
    return (
      <AbsoluteFill>
        <Meme scene={scene} />
        {voice}
      </AbsoluteFill>
    );
  }
  if (scene.kind === "broll") {
    return (
      <AbsoluteFill>
        <Footage video={scene.video} mono={t.mono} />
        {scene.text ? <Overlay text={scene.text} /> : null}
        {voice}
      </AbsoluteFill>
    );
  }
  if (scene.kind === "timer") {
    return (
      <AbsoluteFill>
        <Timer scene={scene} mono={t.mono} />
        {voice}
      </AbsoluteFill>
    );
  }
  if (scene.kind === "outro") {
    return (
      <AbsoluteFill>
        <Outro scene={scene} />
        {voice}
      </AbsoluteFill>
    );
  }
  if (scene.kind === "figure") {
    return (
      <AbsoluteFill>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 400,
            height: 1000,
            transform: "scale(1.18)",
            transformOrigin: "50% 70%",
          }}
        >
          <FigureArt
            art={scene.art}
            labels={scene.labels}
            count={scene.count}
            offset={seg?.offset}
            span={seg?.span}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: SAFE.top,
            left: SAFE.left,
            right: SAFE.left,
            textAlign: "center",
          }}
        >
          {content}
        </div>
        {voice}
      </AbsoluteFill>
    );
  }

  const withMascot = Boolean(scene.pose) && scene.kind !== "cta";
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: SAFE.top + 40,
          bottom: SAFE.bottom + 120,
          left: SAFE.left,
          right: SAFE.right,
          display: "flex",
          flexDirection: "column",
          justifyContent: withMascot ? "flex-start" : "center",
        }}
      >
        {content}
      </div>
      {withMascot ? (
        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: SAFE.bottom + 170,
          }}
        >
          <Mascot
            pose={scene.pose ?? "main"}
            size={scene.kind === "hook" ? 560 : 400}
          />
        </div>
      ) : null}
      {voice}
      {t.mono ? null : (
        <Html5Audio
          src={staticFile(
            scene.kind === "cta" ? "sounds/milestone.mp3" : "sounds/select.mp3",
          )}
          volume={0.25}
        />
      )}
    </AbsoluteFill>
  );
};

const Screen: React.FC<{
  scene: Extract<Scene, { kind: "screen" }>;
  t: Theme;
}> = ({ scene, t }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pop = usePop(4);
  // Phone screen is 540 x 880 (852 inside the frame).
  const scroll = interpolate(
    frame,
    [durationInFrames * 0.25, durationInFrames * 0.95],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 36,
      }}
    >
      <Big size={130} t={t}>
        <Rich text={scene.text} />
      </Big>
      <div
        style={{
          ...pop,
          width: 540,
          height: 880,
          borderRadius: 72,
          border: "14px solid #22223a",
          boxShadow:
            "0 40px 80px rgba(0,0,0,0.45), 0 0 120px rgba(99,91,255,0.5)",
          overflow: "hidden",
          background: "#000",
          position: "relative",
        }}
      >
        <Img
          src={staticFile(`assets/${scene.image}`)}
          style={{
            width: "100%",
            position: "absolute",
            top: 0,
            transform: `translateY(calc(${-scroll} * (100% - 852px)))`,
          }}
        />
      </div>
    </div>
  );
};

/** Full-bleed picture with TikTok-style text, slowly zooming. */
const Meme: React.FC<{
  scene: Extract<Scene, { kind: "meme" }>;
}> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.08]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0c1f" }}>
      {scene.image ? (
        <Img
          src={staticFile(`assets/${scene.image}`)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoom})`,
          }}
        />
      ) : (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 60%, #3b33a8, #0d0c1f 70%)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Img
            src={staticFile(`mascot/shark-${scene.pose ?? "main"}.webp`)}
            style={{
              width: 900,
              transform: `scale(${zoom}) translateY(120px)`,
            }}
          />
        </AbsoluteFill>
      )}
      <div
        style={{
          position: "absolute",
          top: SAFE.top + 60,
          left: SAFE.left,
          right: SAFE.right,
          textAlign: "center",
          fontFamily: BODY,
          fontWeight: 700,
          fontSize: 62,
          lineHeight: 1.2,
          color: "#fff",
          textShadow:
            "0 0 6px rgba(0,0,0,0.9), 0 3px 0 #000, 0 -3px 0 #000, 3px 0 0 #000, -3px 0 0 #000",
        }}
      >
        <Rich text={scene.text} />
      </div>
    </AbsoluteFill>
  );
};

/** Free stock footage, full-bleed, darkened so text stays readable. */
const Footage: React.FC<{ video: string; mono: boolean }> = ({
  video,
  mono,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const zoom = interpolate(frame, [0, durationInFrames], [1.04, 1.12]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <OffthreadVideo
        src={staticFile(`assets/${video}`)}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
          filter: `${mono ? "grayscale(1) contrast(1.15) " : ""}brightness(0.55)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/** One strong centred line over footage. */
const Overlay: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      ...usePop(3),
      position: "absolute",
      top: 640,
      left: SAFE.left,
      right: SAFE.left,
      textAlign: "center",
      fontFamily: DISPLAY,
      fontWeight: 800,
      fontSize: 96,
      lineHeight: 1.08,
      letterSpacing: -1,
      color: "#fff",
      textShadow: "0 4px 30px rgba(0,0,0,0.8)",
      textWrap: "balance",
    }}
  >
    <Rich text={text} />
  </div>
);

const clock = (minutes: number) => {
  const total = Math.max(0, Math.floor(minutes * 60));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const sec = total % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

/** "Lock in" timer over footage or the desk figure. */
const Timer: React.FC<{
  scene: Extract<Scene, { kind: "timer" }>;
  mono: boolean;
}> = ({ scene, mono }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const minutes = interpolate(
    frame,
    [0, durationInFrames - 10],
    [scene.from ?? 0, scene.to],
    { extrapolateRight: "clamp", easing: (x) => 1 - (1 - x) ** 2 },
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {scene.video ? (
        <Footage video={scene.video} mono={mono} />
      ) : (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 560,
            height: 1000,
          }}
        >
          <FigureArt art="desk" />
        </div>
      )}
      <div
        style={{
          position: "absolute",
          top: SAFE.top + 20,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "#fff",
        }}
      >
        <div
          style={{
            fontFamily: BODY,
            fontWeight: 600,
            fontSize: 40,
            letterSpacing: 10,
            color: GOLD,
          }}
        >
          {scene.label.toUpperCase()}
        </div>
        <div
          style={{
            fontFamily: BODY,
            fontWeight: 300,
            fontSize: 190,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: -4,
          }}
        >
          {clock(minutes)}
        </div>
        {scene.text ? (
          <div
            style={{
              ...usePop(8),
              fontFamily: DISPLAY,
              fontWeight: 800,
              fontSize: 72,
              padding: "0 90px",
              textWrap: "balance",
            }}
          >
            <Rich text={scene.text} />
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/** Ending: the real, latest app screens cycling in a phone + slogan + site. */
export const Outro: React.FC<{ scene: Extract<Scene, { kind: "outro" }> }> = ({
  scene,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const per = durationInFrames / Math.max(1, scene.images.length);
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 45%, #262626, #000 70%)",
        alignItems: "center",
      }}
    >
      <div
        style={{
          ...usePop(0),
          marginTop: SAFE.top - 10,
          fontFamily: DISPLAY,
          fontWeight: 800,
          fontSize: 84,
          color: "#fff",
          textAlign: "center",
          lineHeight: 1.05,
        }}
      >
        <Rich text={scene.text ?? "Stop watching.\n*Start building.*"} />
      </div>
      <div
        style={{
          ...usePop(4),
          marginTop: 40,
          width: 500,
          height: 860,
          borderRadius: 68,
          border: "14px solid #22223a",
          boxShadow: "0 0 140px rgba(255,255,255,0.18)",
          overflow: "hidden",
          background: "#fff",
          position: "relative",
        }}
      >
        {scene.images.map((img, i) => {
          const start = i * per;
          const opacity = interpolate(frame, [start - 3, start + 3], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const lift = interpolate(frame, [start, start + per], [0, -60], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <Img
              key={img}
              src={staticFile(`assets/${img}`)}
              style={{
                position: "absolute",
                top: 0,
                width: "100%",
                opacity: i === 0 ? 1 : opacity,
                transform: `translateY(${lift}px)`,
              }}
            />
          );
        })}
      </div>
      <div
        style={{
          ...usePop(10),
          marginTop: 44,
          background: "#fff",
          color: "#000",
          fontFamily: DISPLAY,
          fontWeight: 800,
          fontSize: 64,
          borderRadius: 999,
          padding: "16px 60px",
        }}
      >
        lanzo.io
      </div>
    </AbsoluteFill>
  );
};

/** Word-by-word captions, timed in proportion to word length. */
export const Captions: React.FC<{
  text: string;
  frames: number;
  mono?: boolean;
  timed?: { w: string; t: number }[];
}> = ({ text, frames, mono = false, timed }) => {
  const frame = useCurrentFrame();
  // Exact word times from the voice when we have them, else an estimate.
  const words = timed
    ? timed.map((x) => x.w)
    : text.split(/\s+/).filter(Boolean);
  const weights = words.map((w) => w.length + 2);
  const total = weights.reduce((a, b) => a + b, 0);
  const speakFrames = Math.max(1, frames - 10);
  let acc = 0;
  const starts = timed
    ? timed.map((x) => x.t * FPS)
    : weights.map((w) => {
        const s = (acc / total) * speakFrames;
        acc += w;
        return s;
      });
  let current = 0;
  starts.forEach((s, i) => {
    if (frame >= s) current = i;
  });
  const chunk = Math.floor(current / 3) * 3;
  const shown = words.slice(chunk, chunk + 3);
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        right: SAFE.right,
        bottom: SAFE.bottom,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: mono ? "transparent" : "rgba(0,0,0,0.62)",
          borderRadius: 24,
          padding: "14px 28px",
          fontFamily: mono ? DISPLAY : BODY,
          fontWeight: mono ? 800 : 700,
          fontSize: mono ? 70 : 58,
          color: "#fff",
          textAlign: "center",
          textShadow: mono ? "0 3px 18px rgba(0,0,0,0.95)" : undefined,
        }}
      >
        {shown.map((w, i) => (
          <span
            key={i}
            style={{ color: chunk + i === current ? GOLD : "#fff" }}
          >
            {w}
            {i < shown.length - 1 ? " " : ""}
          </span>
        ))}
      </div>
    </div>
  );
};

const Background: React.FC<{ t: Theme }> = ({ t }) => {
  const frame = useCurrentFrame();
  if (t.mono) return <AbsoluteFill style={{ backgroundColor: "#000" }} />;
  const x = 50 + Math.sin(frame / 60) * 20;
  const y = 30 + Math.cos(frame / 75) * 10;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${x}% ${y}%, ${t.glow}, transparent 55%), linear-gradient(180deg, ${t.bgTop}, ${t.bgBottom})`,
      }}
    />
  );
};

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top - 40,
        left: SAFE.left,
        right: SAFE.right,
        height: 12,
        borderRadius: 99,
        background: "rgba(128,128,160,0.25)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${(frame / durationInFrames) * 100}%`,
          height: "100%",
          background: GOLD,
        }}
      />
    </div>
  );
};

export const Short: React.FC<VideoSpec> = (spec) => {
  const t = THEMES[spec.theme ?? "dark"];
  const total = totalFrames(spec);
  let from = 0;
  // Consecutive figure scenes with the same art are one continuous story.
  const segs: { offset: number; span: number }[] = [];
  spec.scenes.forEach((scene, i) => {
    const prev = spec.scenes[i - 1];
    const f = scene.frames ?? 90;
    if (
      i > 0 &&
      scene.kind === "figure" &&
      prev.kind === "figure" &&
      prev.art === scene.art
    ) {
      const p = segs[i - 1];
      segs.push({ offset: p.offset + (prev.frames ?? 90), span: 0 });
    } else {
      segs.push({ offset: 0, span: 0 });
    }
  });
  for (let i = segs.length - 1; i >= 0; i--) {
    const f = spec.scenes[i].frames ?? 90;
    const next = segs[i + 1];
    segs[i].span = next && next.offset > 0 ? next.span : segs[i].offset + f;
  }
  return (
    <AbsoluteFill style={{ backgroundColor: t.bgBottom }}>
      <Background t={t} />
      {spec.scenes.map((scene, i) => {
        const frames = scene.frames ?? 90;
        const start = from;
        from += frames;
        const say =
          scene.say ??
          ("text" in scene && scene.text ? scene.text.replace(/\*/g, "") : "");
        return (
          <Sequence key={i} from={start} durationInFrames={frames}>
            <SceneView scene={{ ...scene, frames }} t={t} seg={segs[i]} />
            {spec.captions !== false && say && scene.kind !== "outro" ? (
              <Captions
                text={say}
                frames={frames}
                mono={t.mono}
                timed={scene.words}
              />
            ) : null}
          </Sequence>
        );
      })}
      {!t.mono && spec.scenes.some((s) => s.kind !== "meme") ? (
        <ProgressBar />
      ) : null}
      {spec.music ? (
        <Html5Audio
          src={staticFile(
            spec.music.includes(".")
              ? `assets/music/${spec.music}`
              : `music/${spec.music}.wav`,
          )}
          loop
          volume={(f) =>
            (spec.musicVolume ?? 0.12) *
            interpolate(f, [0, 20, total - 45, total], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
