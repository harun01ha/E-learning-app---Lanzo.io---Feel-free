// "Edit" = a finished voiceover (e.g. ElevenLabs) cut over AI video clips
// (e.g. Google Flow), with exact word subtitles, quiet music and the Lanzo
// app ending. Made by scripts/edit.mjs.
import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import { Captions, FPS, Outro, Rich } from "./Short";

const GOLD = "#f5b82e";

/** A tag on screen over a clip, e.g. "PERFECTIONIST". x/y = its centre. */
type Label = { text: string; x: number; y: number; from?: number; to?: number };

export type EditSpec = {
  id: string;
  /** Voiceover file in assets/ (mp3 or wav). */
  voice: string;
  music?: string;
  musicVolume?: number;
  /** Video clips in assets/, played in order until the ending. */
  clips: { video: string; trim?: number; labels?: Label[]; from?: string }[];
  /** Keep the clips' own sound (e.g. bricks) at this volume. Off if unset. */
  clipVolume?: number;
  /** Named moments: cue name -> spoken word ("Stop", "Lanzo#2"). */
  cues?: Record<string, string>;
  /** Filled in by scripts/edit.mjs: cue name -> seconds. */
  times?: Record<string, number>;
  /** Cue where the clips stop (default: the ending). */
  clipsEnd?: string;
  /** A short black card with one big line, e.g. "Stop watching." */
  card?: { from: string; text: string };
  /** "Start building your first ___": one picture per route. */
  routes?: {
    from: string;
    lead: string;
    items: { from: string; word: string; image: string }[];
  };
  /** The app in a phone: each screen scrolls top to bottom, then the site. */
  showcase?: {
    from: string;
    /** CSS background behind the phone and the end card. */
    bg?: string;
    /** App tab bar kept still at the bottom of the phone. */
    nav?: string;
    /** ratio = height / width, filled in by scripts/edit.mjs. */
    screens: { image: string; from?: string; text: string; ratio?: number }[];
    end: { from: string; text: string };
  };
  /** Big line on top for the first seconds. */
  hook?: string;
  /** Line kept on top for the whole story part (e.g. "How X actually works"). */
  title?: string;
  /** Step chips under the title, each from its spoken cue to the next one. */
  steps?: { text: string; at: string }[];
  /** App screens for the ending (when there is no showcase). */
  outro?: { images: string[]; text?: string };
  /** Filled in by scripts/edit.mjs from the voiceover. */
  words?: { w: string; t: number }[];
  duration?: number;
  outroAt?: number;
};

export const editFrames = (spec: EditSpec) =>
  Math.ceil(((spec.duration ?? 20) + 0.9) * FPS);

const Clip: React.FC<{
  video: string;
  trim?: number;
  slot: number;
  volume?: number;
  labels?: Label[];
}> = ({ video, trim = 0, slot, volume, labels = [] }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, slot], [1.0, 1.06]);
  const fade = interpolate(frame, [0, 5], [0, 1], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: fade }}>
      <OffthreadVideo
        src={staticFile(`assets/${video}`)}
        muted={!volume}
        volume={volume}
        startFrom={Math.round(trim * FPS)}
        // Slow a short clip down a little rather than freezing on it.
        playbackRate={Math.max(0.7, Math.min(1, (8 * FPS) / slot))}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 25%, transparent 60%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      {labels.map((l) => {
        const from = (l.from ?? 0) * FPS;
        const to = (l.to ?? 99) * FPS;
        const o = interpolate(
          frame,
          [from, from + 6, to - 6, to],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );
        return (
          <div
            key={l.text}
            style={{
              position: "absolute",
              left: l.x,
              top: l.y,
              transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * o})`,
              opacity: o,
              fontFamily: "Geist",
              fontWeight: 700,
              fontSize: 34,
              letterSpacing: 6,
              color: "#fff",
              background: "rgba(0,0,0,0.55)",
              border: "2px solid rgba(255,255,255,0.85)",
              borderRadius: 999,
              padding: "10px 26px",
              whiteSpace: "nowrap",
            }}
          >
            {l.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const fadeIn = (frame: number, at = 0, len = 6) =>
  interpolate(frame, [at, at + len], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/** A gold chip that pops in for one step of the explanation. */
const StepChip: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 200 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 500,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`,
          opacity: interpolate(s, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          }),
          background: GOLD,
          color: "#000",
          fontFamily: "Bricolage Grotesque",
          fontWeight: 800,
          fontSize: 58,
          borderRadius: 999,
          padding: "16px 44px",
          whiteSpace: "nowrap",
          boxShadow: "0 10px 50px rgba(245,184,46,0.45)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** One big line on black: the turn of the story. */
const Card: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: "Bricolage Grotesque",
          fontWeight: 800,
          fontSize: 130,
          lineHeight: 1,
          color: "#fff",
          textAlign: "center",
          textTransform: "uppercase",
          transform: `scale(${interpolate(s, [0, 1], [1.4, 1])})`,
          opacity: interpolate(s, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Rich text={text} />
      </div>
    </AbsoluteFill>
  );
};

/** Full-screen route picture, slowly zooming, under the rotating line. */
const RouteShot: React.FC<{ image: string; frames: number }> = ({
  image,
  frames,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: fadeIn(frame, 0, 4) }}>
      <Img
        src={staticFile(`assets/${image}`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${interpolate(frame, [0, frames], [1.04, 1.16])})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 32%, transparent 50%, rgba(0,0,0,0.4) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const RouteWord: React.FC<{ word: string }> = ({ word }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });
  return (
    <div
      style={{
        color: GOLD,
        transform: `translateY(${interpolate(s, [0, 1], [50, 0])}px)`,
        opacity: interpolate(s, [0, 0.4], [0, 1], {
          extrapolateRight: "clamp",
        }),
      }}
    >
      {word}
    </div>
  );
};

/** A tall app screenshot scrolling inside a phone. */
const PhoneScroll: React.FC<{
  image: string;
  frames: number;
  ratio: number;
  nav?: string;
}> = ({ image, frames, ratio, nav }) => {
  const frame = useCurrentFrame();
  // A tall page scrolls in a 600 x 1130 phone; a single screen fits whole.
  const tall = ratio > 2.4;
  const W = tall ? 600 : 540;
  const H = tall ? 1130 : Math.round(540 * ratio);
  // Scroll from the top to the bottom of the picture, easing at both ends.
  const p = interpolate(frame, [8, frames - 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
  const travel = Math.max(0, W * ratio - H);
  return (
    <div
      style={{
        width: W,
        height: H,
        borderRadius: 72,
        border: "14px solid #1c1c1f",
        outline: "3px solid rgba(255,255,255,0.25)",
        boxShadow: "0 0 160px rgba(255,255,255,0.16)",
        overflow: "hidden",
        background: "#fff",
        position: "relative",
        opacity: fadeIn(frame, 0, 5),
      }}
    >
      <Img
        src={staticFile(`assets/${image}`)}
        style={{
          position: "absolute",
          top: 0,
          width: "100%",
          transform: `translateY(${-travel * eased}px)`,
        }}
      />
      {nav && tall ? (
        <Img
          src={staticFile(`assets/${nav}`)}
          style={{ position: "absolute", bottom: 0, width: "100%" }}
        />
      ) : null}
    </div>
  );
};

const Showcase: React.FC<{
  nav?: string;
  bg?: string;
  screens: {
    image: string;
    text: string;
    at: number;
    until: number;
    ratio: number;
  }[];
}> = ({ screens, nav, bg }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          bg ?? "radial-gradient(circle at 50% 55%, #2a2a2a, #000 70%)",
        alignItems: "center",
      }}
    >
      {screens.map((s, i) => (
        <Sequence key={i} from={s.at} durationInFrames={s.until - s.at}>
          <AbsoluteFill style={{ alignItems: "center" }}>
            <div
              style={{
                marginTop: 200,
                height: 200,
                display: "flex",
                alignItems: "center",
                fontFamily: "Bricolage Grotesque",
                fontWeight: 800,
                fontSize: 84,
                lineHeight: 1.05,
                color: "#fff",
                textAlign: "center",
                opacity: fadeIn(frame - s.at, 0, 6),
              }}
            >
              {/* A span: flex boxes drop the spaces around coloured words. */}
              <span>
                <Rich text={s.text} />
              </span>
            </div>
            <div style={{ marginTop: 10 }}>
              <PhoneScroll
                image={s.image}
                frames={s.until - s.at}
                ratio={s.ratio}
                nav={nav}
              />
            </div>
          </AbsoluteFill>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

/** Last card: the icon, one line and the site. */
const EndCard: React.FC<{ text: string; bg?: string }> = ({ text, bg }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (d: number) => {
    const s = spring({ frame: frame - d, fps, config: { damping: 13 } });
    return {
      opacity: interpolate(s, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
      transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`,
    };
  };
  return (
    <AbsoluteFill
      style={{
        background:
          bg ?? "radial-gradient(circle at 50% 45%, #262626, #000 70%)",
        alignItems: "center",
        justifyContent: "center",
        gap: 50,
      }}
    >
      <Img
        src={staticFile("brand/lanzo-icon-512.png")}
        style={{ width: 260, height: 260, borderRadius: 60, ...pop(0) }}
      />
      <div
        style={{
          ...pop(4),
          fontFamily: "Bricolage Grotesque",
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.05,
          color: "#fff",
          textAlign: "center",
        }}
      >
        <Rich text={text} />
      </div>
      <div
        style={{
          ...pop(8),
          background: "#fff",
          color: "#000",
          fontFamily: "Bricolage Grotesque",
          fontWeight: 800,
          fontSize: 72,
          borderRadius: 999,
          padding: "18px 70px",
        }}
      >
        lanzo.io
      </div>
    </AbsoluteFill>
  );
};

export const Edit: React.FC<EditSpec> = (spec) => {
  const total = editFrames(spec);
  const outroStart = Math.round(
    (spec.outroAt ?? (spec.duration ?? 20) - 3.5) * FPS,
  );
  const at = (cue: string) => {
    const t = spec.times?.[cue];
    if (t === undefined) throw new Error(`Cue "${cue}" was not found`);
    return Math.round(t * FPS);
  };
  const story = spec.showcase ? at(spec.showcase.from) : outroStart;
  const clipsEnd = spec.clipsEnd ? at(spec.clipsEnd) : story;
  const slot = Math.floor(clipsEnd / Math.max(1, spec.clips.length));
  const words = (spec.words ?? []).filter((w) => w.t * FPS < clipsEnd);
  // A clip may start on a spoken cue; otherwise clips share the time evenly.
  const clipStart = (i: number) => {
    const c = spec.clips[i];
    return i === 0 ? 0 : c.from ? at(c.from) : i * slot;
  };
  const clipEnd = (i: number) =>
    i + 1 < spec.clips.length ? clipStart(i + 1) : clipsEnd;
  const routeEnd = story;
  const routes = spec.routes
    ? spec.routes.items.map((r, i, all) => ({
        ...r,
        at: at(r.from),
        until: i + 1 < all.length ? at(all[i + 1].from) : routeEnd,
      }))
    : [];
  const routeStart = spec.routes ? at(spec.routes.from) : routeEnd;
  const firstRoute = routes[0]?.at ?? routeEnd;
  const shots = spec.showcase
    ? spec.showcase.screens.map((s, i, all) => ({
        image: s.image,
        text: s.text,
        ratio: s.ratio ?? 2.16,
        at: (s.from ? at(s.from) : story) - story,
        until:
          (i + 1 < all.length
            ? at(all[i + 1].from ?? spec.showcase!.from)
            : at(spec.showcase!.end.from)) - story,
      }))
    : [];
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {spec.clips.map((c, i) => (
        <Sequence
          key={i}
          from={clipStart(i)}
          durationInFrames={clipEnd(i) - clipStart(i)}
        >
          <Clip
            video={c.video}
            trim={c.trim}
            slot={clipEnd(i) - clipStart(i)}
            volume={spec.clipVolume}
            labels={c.labels}
          />
        </Sequence>
      ))}
      {spec.title ? (
        <Sequence durationInFrames={clipsEnd}>
          <div
            style={{
              position: "absolute",
              top: 190,
              left: 70,
              right: 70,
              textAlign: "center",
              fontFamily: "Bricolage Grotesque",
              fontWeight: 800,
              fontSize: 80,
              lineHeight: 1.05,
              color: "#fff",
              textShadow: "0 4px 30px rgba(0,0,0,0.9)",
            }}
          >
            <Rich text={spec.title} />
          </div>
        </Sequence>
      ) : null}
      {(spec.steps ?? []).map((st, i, all) => {
        const from = at(st.at);
        const to = i + 1 < all.length ? at(all[i + 1].at) : clipsEnd;
        return (
          <Sequence
            key={i}
            from={from}
            durationInFrames={Math.max(1, to - from)}
          >
            <StepChip text={st.text} />
          </Sequence>
        );
      })}
      {spec.hook ? (
        <Sequence durationInFrames={Math.min(clipsEnd, 3 * FPS)}>
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 80,
              right: 80,
              textAlign: "center",
              fontFamily: "Bricolage Grotesque",
              fontWeight: 800,
              fontSize: 96,
              lineHeight: 1.05,
              color: "#fff",
              textShadow: "0 4px 30px rgba(0,0,0,0.9)",
            }}
          >
            <Rich text={spec.hook} />
          </div>
        </Sequence>
      ) : null}
      {clipsEnd > 0 ? (
        <Sequence durationInFrames={clipsEnd}>
          <Captions
            text={words.map((w) => w.w).join(" ")}
            frames={clipsEnd}
            mono
            timed={words}
          />
        </Sequence>
      ) : null}
      {spec.card ? (
        <Sequence
          from={at(spec.card.from)}
          durationInFrames={firstRoute - at(spec.card.from)}
        >
          <Card text={spec.card.text} />
        </Sequence>
      ) : null}
      {routes.map((r) => (
        <Sequence key={r.from} from={r.at} durationInFrames={r.until - r.at}>
          <RouteShot image={r.image} frames={r.until - r.at} />
        </Sequence>
      ))}
      {spec.routes ? (
        <Sequence
          from={Math.min(routeStart, firstRoute)}
          durationInFrames={routeEnd - Math.min(routeStart, firstRoute)}
        >
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 60,
              right: 60,
              textAlign: "center",
              fontFamily: "Bricolage Grotesque",
              fontWeight: 800,
              fontSize: 92,
              lineHeight: 1.05,
              color: "#fff",
              textShadow: "0 4px 30px rgba(0,0,0,0.9)",
            }}
          >
            <Rich text={spec.routes.lead} />
            {routes.map((r) => (
              <Sequence
                key={r.from}
                from={r.at - Math.min(routeStart, firstRoute)}
                durationInFrames={r.until - r.at}
                layout="none"
              >
                <RouteWord word={r.word} />
              </Sequence>
            ))}
          </div>
        </Sequence>
      ) : null}
      {spec.showcase ? (
        <>
          <Sequence
            from={story}
            durationInFrames={at(spec.showcase.end.from) - story}
          >
            <Showcase
              screens={shots}
              nav={spec.showcase.nav}
              bg={spec.showcase.bg}
            />
          </Sequence>
          <Sequence from={at(spec.showcase.end.from)}>
            <EndCard text={spec.showcase.end.text} bg={spec.showcase.bg} />
          </Sequence>
        </>
      ) : (
        <Sequence from={outroStart}>
          <Outro
            scene={{
              kind: "outro",
              images: spec.outro?.images ?? [],
              text: spec.outro?.text,
            }}
          />
        </Sequence>
      )}
      <Html5Audio src={staticFile(`assets/${spec.voice}`)} />
      {spec.music ? (
        <Html5Audio
          src={staticFile(`assets/${spec.music}`)}
          loop
          volume={(f) =>
            (spec.musicVolume ?? 0.16) *
            interpolate(f, [0, 15, total - 40, total], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
