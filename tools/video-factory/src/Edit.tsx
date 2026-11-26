// "Edit" = a finished voiceover (e.g. ElevenLabs) cut over AI video clips
// (e.g. Google Flow), with exact word subtitles, quiet music and the Lanzo
// app ending. Made by scripts/edit.mjs.
import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

import { Captions, FPS, Outro, Rich } from "./Short";

export type EditSpec = {
  id: string;
  /** Voiceover file in assets/ (mp3 or wav). */
  voice: string;
  music?: string;
  musicVolume?: number;
  /** Video clips in assets/, played in order until the ending. */
  clips: { video: string; trim?: number }[];
  /** Big line on top for the first seconds. */
  hook?: string;
  /** App screens for the ending. */
  outro: { images: string[]; text?: string };
  /** Filled in by scripts/edit.mjs from the voiceover. */
  words?: { w: string; t: number }[];
  duration?: number;
  outroAt?: number;
};

export const editFrames = (spec: EditSpec) =>
  Math.ceil(((spec.duration ?? 20) + 0.9) * FPS);

const Clip: React.FC<{ video: string; trim?: number; slot: number }> = ({
  video,
  trim = 0,
  slot,
}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, slot], [1.0, 1.06]);
  const fade = interpolate(frame, [0, 5], [0, 1], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: fade }}>
      <OffthreadVideo
        src={staticFile(`assets/${video}`)}
        muted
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
    </AbsoluteFill>
  );
};

export const Edit: React.FC<EditSpec> = (spec) => {
  const total = editFrames(spec);
  const outroStart = Math.round(
    (spec.outroAt ?? (spec.duration ?? 20) - 3.5) * FPS,
  );
  const slot = Math.floor(outroStart / spec.clips.length);
  const words = (spec.words ?? []).filter((w) => w.t * FPS < outroStart);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {spec.clips.map((c, i) => (
        <Sequence
          key={i}
          from={i * slot}
          durationInFrames={
            i === spec.clips.length - 1 ? outroStart - i * slot : slot
          }
        >
          <Clip video={c.video} trim={c.trim} slot={slot} />
        </Sequence>
      ))}
      {spec.hook ? (
        <Sequence durationInFrames={Math.min(outroStart, 3 * FPS)}>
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
      <Sequence durationInFrames={outroStart}>
        <Captions
          text={words.map((w) => w.w).join(" ")}
          frames={outroStart}
          mono
          timed={words}
        />
      </Sequence>
      <Sequence from={outroStart}>
        <Outro
          scene={{
            kind: "outro",
            images: spec.outro.images,
            text: spec.outro.text,
          }}
        />
      </Sequence>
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
