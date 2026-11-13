import { describe, expect, it } from "vitest";

import { startZoom } from "./instructional-image";

describe("startZoom", () => {
  it("opens wide laptop screenshots big enough to read", () => {
    expect(startZoom(1350, 640)).toBe(2);
    expect(startZoom(1350, 717)).toBe(2);
  });

  it("opens phone shots, squares and small pictures whole", () => {
    expect(startZoom(870, 717)).toBe(1);
    expect(startZoom(1080, 1920)).toBe(1);
    expect(startZoom(900, 500)).toBe(1);
    expect(startZoom(undefined, 600)).toBe(1);
  });

  it("opens everything whole on a laptop or tablet", () => {
    expect(startZoom(1350, 640, 1280)).toBe(1);
    expect(startZoom(1350, 640, 768)).toBe(1);
  });
});
