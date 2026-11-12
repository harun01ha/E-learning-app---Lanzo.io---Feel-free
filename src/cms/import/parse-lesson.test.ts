import { describe, expect, it } from "vitest";

import { LessonParseError, parseLesson } from "./parse-lesson";

const lesson = `---
slug: create-shopify-account
title: Create your Shopify account
summary: Open a store account.
estMinutes: 20
difficulty: easy
accessTier: premium
sources:
  - label: Jordan Welch video
    url: https://www.youtube.com/watch?v=DNdBJ5tgyjI
---

::: why
Your store needs a home.
:::

Intro paragraph with **bold**.

::: step Go to shopify.com [screenshot]
Click **Start free trial**.
:::

::: callout warning
Use a business email.
:::

::: resource https://www.youtube.com/watch?v=DNdBJ5tgyjI
Shows the whole flow.
:::

::: tool Shopify
:::

::: checklist Before you continue
- Account created
- Two-factor login on (optional)
:::

::: assignment link Create your account
Send the link to your admin page.
:::
`;

describe("parseLesson", () => {
  it("reads a screenshot file name on a step", () => {
    const spec = parseLesson(
      lesson.replace("[screenshot]", "[screenshot 5-1-a.png]"),
    );
    expect(spec.blocks).toContainEqual(
      expect.objectContaining({
        blockType: "instructionStep",
        title: "Go to shopify.com",
        needsScreenshot: true,
        screenshotFile: "5-1-a.png",
      }),
    );
  });

  it("reads an image block with a caption", () => {
    const spec = parseLesson(
      lesson.replace(
        "::: callout warning",
        "::: image yt-numbers-01-a.png\nThe Overview tab.\n:::\n\n::: callout warning",
      ),
    );
    expect(spec.blocks).toContainEqual({
      blockType: "image",
      file: "yt-numbers-01-a.png",
      caption: "The Overview tab.",
    });
  });

  it("rejects an image without a file name", () => {
    expect(() =>
      parseLesson(
        lesson.replace(
          "::: callout warning",
          "::: image\n:::\n\n::: callout warning",
        ),
      ),
    ).toThrow(/file name/);
  });

  it("reads front matter", () => {
    const spec = parseLesson(lesson);
    expect(spec).toMatchObject({
      slug: "create-shopify-account",
      title: "Create your Shopify account",
      estMinutes: 20,
      difficulty: "easy",
      accessTier: "premium",
      whyItMatters: "Your store needs a home.",
    });
    expect(spec.sources[0].url).toContain("youtube.com");
  });

  it("turns the body into blocks in order", () => {
    const { blocks } = parseLesson(lesson);
    expect(blocks.map((b) => b.blockType)).toEqual([
      "richText",
      "instructionStep",
      "callout",
      "resource",
      "tool",
      "checklist",
      "assignment",
    ]);
    expect(blocks[1]).toMatchObject({
      title: "Go to shopify.com",
      needsScreenshot: true,
    });
    expect(blocks[5]).toMatchObject({
      title: "Before you continue",
      items: [
        { text: "Account created", required: true },
        { text: "Two-factor login on", required: false },
      ],
    });
    expect(blocks[6]).toMatchObject({
      title: "Create your account",
      proofType: "link",
    });
  });

  it("closes a checklist whose ::: Prettier indented under the list", () => {
    const spec = parseLesson(
      "---\nslug: a\ntitle: A\n---\n::: checklist\n\n- One\n- Two\n  :::\n\n::: assignment note Do it\nNow.\n:::",
    );
    expect(spec.blocks.map((b) => b.blockType)).toEqual([
      "checklist",
      "assignment",
    ]);
  });

  it("reads a knowledge check with feedback and a hint", () => {
    const md = `---
slug: s
title: T
---

::: check Which is right?
Hint: Think about it.

- [ ] Wrong one :: Not this.
- [x] Right one :: Because.
      :::
`;
    expect(parseLesson(md).blocks).toEqual([
      {
        blockType: "knowledgeCheck",
        question: "Which is right?",
        hint: "Think about it.",
        options: [
          { text: "Wrong one", correct: false, feedback: "Not this." },
          { text: "Right one", correct: true, feedback: "Because." },
        ],
      },
    ]);
  });

  it("rejects a knowledge check without exactly one right answer", () => {
    const md = (answers: string) =>
      `---\nslug: s\ntitle: T\n---\n\n::: check Q?\n${answers}\n:::\n`;
    expect(() => parseLesson(md("- [ ] a\n- [ ] b"))).toThrow(LessonParseError);
    expect(() => parseLesson(md("- [x] a\n- [x] b"))).toThrow(LessonParseError);
    expect(() => parseLesson(md("- [x] a"))).toThrow(LessonParseError);
  });

  it("rejects a source note split by an unquoted comma", () => {
    expect(() =>
      parseLesson(
        "---\nslug: a\ntitle: A\nsources:\n  - { label: X, note: one, two }\n---\n",
      ),
    ).toThrow(/unknown keys/);
  });

  it("defaults to free access", () => {
    const spec = parseLesson("---\nslug: a\ntitle: A\n---\nHello");
    expect(spec.accessTier).toBe("free");
  });

  it("rejects missing slugs, unclosed and unknown blocks", () => {
    expect(() => parseLesson("---\ntitle: A\n---\n")).toThrow(LessonParseError);
    expect(() =>
      parseLesson("---\nslug: a\ntitle: A\n---\n::: step X\nno end"),
    ).toThrow(/never closed/);
    expect(() =>
      parseLesson("---\nslug: a\ntitle: A\n---\n::: video\n:::"),
    ).toThrow(/unknown block/);
  });
});
