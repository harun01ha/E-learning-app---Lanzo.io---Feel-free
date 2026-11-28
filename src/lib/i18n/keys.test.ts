import { createRequire } from "node:module";

import { describe, expect, it } from "vitest";

import { es } from "./messages/es";

const require = createRequire(import.meta.url);
const { extract, appFiles } = require("../../../scripts/i18n-keys.cjs") as {
  extract: (files: string[]) => string[];
  appFiles: () => string[];
};

/** Strings in the app files that are code, not text people read. */
const NOT_TEXT = new Set([
  "%s",
  "; secure",
  "_blank",
  "continue_with",
  "lanzo_tester",
  "mx-auto max-w-xl",
  "obapp:intro:",
  "obapp:work:",
  "you@example.com",
]);

describe("screen text", () => {
  it("has a translation for every English phrase in the app", () => {
    const missing = extract(appFiles()).filter(
      (k) => !NOT_TEXT.has(k) && !(k in es),
    );
    // New text? Add it to src/lib/i18n/messages/es.ts, fr.ts and de.ts.
    expect(missing).toEqual([]);
  });
});
