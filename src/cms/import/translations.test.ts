import { readdirSync, readFileSync, existsSync } from "fs";
import path from "path";

import { describe, expect, it } from "vitest";
import { parse } from "yaml";

import { parseLesson } from "./parse-lesson";
import { TRANSLATED_LOCALES, translationProblems } from "./translations";

const CONTENT = path.resolve(__dirname, "../../../content");

function lessonFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && e.name.endsWith(".md"))
    .map((e) => path.relative(dir, path.join(e.parentPath, e.name)))
    .sort();
}

const english = (rel: string) =>
  parseLesson(
    readFileSync(path.join(CONTENT, "lessons", rel), "utf8"),
    `lessons/${rel}`,
  );

describe("translation checker", () => {
  const source = `---
slug: a
title: Hello
summary: One line.
---

::: step Open the site [screenshot a.png]
Click **Go**.
:::

::: check Which is right?

- [x] This one :: Yes.
- [ ] That one :: No.
      :::
`;
  const en = parseLesson(source);
  it("accepts the same lesson in other words", () => {
    const es = parseLesson(
      source
        .replace("Hello", "Hola")
        .replace("One line.", "Una línea.")
        .replace("Open the site", "Abre el sitio")
        .replace("Which is right?", "¿Cuál es correcta?"),
    );
    expect(translationProblems(en, es)).toEqual([]);
  });
  it("catches a moved right answer or another screenshot", () => {
    const moved = parseLesson(
      source
        .replace("- [x] This", "- [ ] This")
        .replace("- [ ] That", "- [x] That"),
    );
    expect(translationProblems(en, moved)).toHaveLength(1);
    const shot = parseLesson(source.replace("a.png", "b.png"));
    expect(translationProblems(en, shot)[0]).toMatch(/block 1/);
  });
});

describe.each(TRANSLATED_LOCALES)("%s lesson translations", (locale) => {
  const dir = path.join(CONTENT, "translations", locale, "lessons");
  const files = lessonFiles(dir);
  it("has only files that have an English lesson", () => {
    for (const rel of files)
      expect(existsSync(path.join(CONTENT, "lessons", rel)), rel).toBe(true);
  });
  it.each(files)("%s matches its English file", (rel) => {
    const translated = parseLesson(
      readFileSync(path.join(dir, rel), "utf8"),
      `translations/${locale}/lessons/${rel}`,
    );
    expect(translationProblems(english(rel), translated)).toEqual([]);
  });
});

/** The parts of an outline or pack that must not change in a translation. */
const KEEP = ["slug", "ref", "file", "kind", "accessTier", "lessons", "free"];
const skeleton = (v: unknown, key?: string): unknown =>
  Array.isArray(v)
    ? v.map((x) => skeleton(x, key))
    : v && typeof v === "object"
      ? Object.fromEntries(
          Object.entries(v)
            .filter(([k]) => k !== "resources" && k !== "tools")
            .map(([k, x]) => [k, skeleton(x, k)]),
        )
      : typeof v === "string" && !KEEP.includes(key ?? "")
        ? "text"
        : v;

describe.each(TRANSLATED_LOCALES)(
  "%s outline and pack translations",
  (locale) => {
    const files = ["routes", "shared", "packs"].flatMap((dir) => {
      const root = path.join(CONTENT, "translations", locale, dir);
      return existsSync(root)
        ? readdirSync(root, { recursive: true, encoding: "utf8" })
            .filter((f) => f.endsWith(".yaml"))
            .map((f) => path.join(dir, f))
        : [];
    });
    it.each(files.length ? files : ["(none yet)"])(
      "%s keeps its shape",
      (rel) => {
        if (rel === "(none yet)") return;
        const read = (p: string) => skeleton(parse(readFileSync(p, "utf8")));
        expect(read(path.join(CONTENT, "translations", locale, rel))).toEqual(
          read(path.join(CONTENT, rel)),
        );
      },
    );
  },
);
