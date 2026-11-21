import React from "react";
import { Composition } from "remotion";

import { FPS, Short, totalFrames } from "./Short";
import type { VideoSpec } from "./types";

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
);
