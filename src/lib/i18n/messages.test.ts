import { describe, expect, it } from "vitest";

import { de } from "./messages/de";
import { es } from "./messages/es";
import { fr } from "./messages/fr";

const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(",");
const edges = (s: string) => [/^\s*/.exec(s)![0], /\s*$/.exec(s)![0]];

describe.each([
  ["es", es],
  ["fr", fr],
  ["de", de],
])("%s screen text", (_, messages) => {
  it("has the same phrases as Spanish", () => {
    expect(Object.keys(messages).sort()).toEqual(Object.keys(es).sort());
  });
  it("keeps every {placeholder} and the spaces at both ends", () => {
    const wrong = Object.entries(messages).filter(
      ([en, tr]) =>
        !tr.trim() ||
        holes(en) !== holes(tr) ||
        edges(en).join("|") !== edges(tr).join("|"),
    );
    expect(wrong).toEqual([]);
  });
  it("has 7 weekday letters", () => {
    expect([...messages.MTWTFSS]).toHaveLength(7);
  });
});
