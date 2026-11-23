import { readFileSync, readdirSync } from "fs";
import path from "path";

import { describe, expect, it } from "vitest";

import { showcaseRoutes } from "./routes";

const dir = path.resolve(__dirname, "../../../content/routes");

// Reads the few outline fields we show, without a YAML library.
function outline(slug: string) {
  const text = readFileSync(path.join(dir, slug, "outline.yaml"), "utf8");
  const name = /^ {2}name: (.+)$/m.exec(text)?.[1].trim();
  const track = /^ {2}track: \{ slug: [\w-]+, name: (.+) \}$/m.exec(text)?.[1];
  const phaseList = /^phases:\n([\s\S]*?)(?=^\w)/m.exec(text)?.[1] ?? "";
  const phases = phaseList.match(/^ {2}- (slug|ref): /gm)?.length ?? 0;
  return { name, track, phases };
}

describe("routes on the pre-order page", () => {
  it("shows every route in the course, and only those", () => {
    expect(showcaseRoutes.map((r) => r.slug).sort()).toEqual(
      readdirSync(dir).sort(),
    );
  });

  it("uses each route's real name, group and phase count", () => {
    for (const r of showcaseRoutes) {
      expect({ name: r.name, track: r.track, phases: r.phases }).toEqual(
        outline(r.slug),
      );
    }
  });
});
