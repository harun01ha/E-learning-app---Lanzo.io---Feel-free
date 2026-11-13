import { describe, expect, it } from "vitest";

import { parsePack } from "./packs";

const ok = `
slug: starter-x
title: X starter pack
unlockedBy: quick-win-x
items:
  - { title: Tracker, kind: spreadsheet, file: x.xlsx }
`;

describe("parsePack", () => {
  it("reads a pack", () => {
    expect(parsePack(ok)).toEqual({
      slug: "starter-x",
      title: "X starter pack",
      summary: undefined,
      route: undefined,
      unlockedBy: "quick-win-x",
      items: [
        {
          title: "Tracker",
          kind: "spreadsheet",
          description: undefined,
          file: "x.xlsx",
        },
      ],
    });
  });

  it("refuses a pack that can't be unlocked or has odd files", () => {
    expect(() => parsePack(ok.replace("unlockedBy: quick-win-x", ""))).toThrow(
      /unlockedBy/,
    );
    expect(() => parsePack(ok.replace("x.xlsx", "x.exe"))).toThrow(
      /file must be/,
    );
    expect(() => parsePack(ok.replace("spreadsheet", "video"))).toThrow(/kind/);
  });
});
