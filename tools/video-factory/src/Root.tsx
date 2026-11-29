import React from "react";
import { Composition } from "remotion";

import { Edit, editFrames, type EditSpec } from "./Edit";
import { FPS, Short, totalFrames } from "./Short";
import type { VideoSpec } from "./types";
import { REEL_FPS, Reel, reelFrames, reelPreview } from "./reel/Reel";
import type { ReelSpec } from "./reel/types";

const preview: VideoSpec = {
  id: "preview",
  scenes: [
    {
      kind: "hook",
      text: "Your first *online business* in 15 minutes",
      pose: "go",
    },
    { kind: "cta", text: "Stop consuming. *Start building.*" },
  ],
};

export const Root: React.FC = () => (
  <>
    <Composition
      id="Edit"
      component={Edit as unknown as React.FC<Record<string, unknown>>}
      width={1080}
      height={1920}
      fps={FPS}
      durationInFrames={300}
      defaultProps={{ id: "edit", voice: "", clips: [], outro: { images: [] } }}
      calculateMetadata={({ props }) => ({
        durationInFrames: editFrames(props as unknown as EditSpec),
      })}
    />
    <Composition
      id="Short"
      component={Short as unknown as React.FC<Record<string, unknown>>}
      width={1080}
      height={1920}
      fps={FPS}
      durationInFrames={totalFrames(preview)}
      defaultProps={preview as unknown as Record<string, unknown>}
      calculateMetadata={({ props }) => ({
        durationInFrames: totalFrames(props as unknown as VideoSpec),
      })}
    />
    <Composition
      id="Reel"
      component={Reel as unknown as React.FC<Record<string, unknown>>}
      width={1080}
      height={1920}
      fps={REEL_FPS}
      durationInFrames={90}
      defaultProps={reelPreview as unknown as Record<string, unknown>}
      calculateMetadata={({ props }) => ({
        durationInFrames: reelFrames(props as unknown as ReelSpec),
      })}
    />
  </>
);
