import { describe, expect, it } from "vitest";

import { LessonParseError, parseLesson } from "./parse-lesson";

const wrap = (body: string) => `---
slug: d
title: D
---

${body}
`;

describe("::: diagram", () => {
  it("reads a flow with details", () => {
    const spec = parseLesson(
      wrap(`::: diagram flow How an order moves
- Customer pays you :: $30
- You pay the supplier
Caption: Money first, then shipping.
:::`),
    );
    expect(spec.blocks).toEqual([
      {
        blockType: "diagram",
        kind: "flow",
        title: "How an order moves",
        items: [
          { label: "Customer pays you", a: "$30" },
          { label: "You pay the supplier" },
        ],
        caption: "Money first, then shipping.",
      },
    ]);
  });

  it("reads a compare with two columns", () => {
    const spec = parseLesson(
      wrap(`::: diagram compare Two ways to sell
A: Print on demand
B: Holding stock
- Upfront cost :: $0 | $500 or more
- Shipping speed :: 3-7 days | 1-3 days
:::`),
    );
    const d = spec.blocks[0];
    expect(d).toMatchObject({
      kind: "compare",
      columnA: "Print on demand",
      columnB: "Holding stock",
    });
    expect(d.blockType === "diagram" && d.items[1]).toEqual({
      label: "Shipping speed",
      a: "3-7 days",
      b: "1-3 days",
    });
  });

  it("reads the amounts of a split", () => {
    const spec = parseLesson(
      wrap(`::: diagram split Where a $25 sale goes
- Product and shipping :: $11.50
- Fees :: $1,250.75
- Profit :: $4
:::`),
    );
    const d = spec.blocks[0];
    expect(d.blockType === "diagram" && d.items.map((i) => i.value)).toEqual([
      11.5, 1250.75, 4,
    ]);
  });

  it("explains what is wrong", () => {
    expect(() =>
      parseLesson(wrap("::: diagram pie Title\n- a :: 1\n- b :: 2\n:::")),
    ).toThrow(/flow, compare or split/);
    expect(() =>
      parseLesson(wrap("::: diagram split Title\n- a :: $1\n- b\n:::")),
    ).toThrow(LessonParseError);
    expect(() =>
      parseLesson(
        wrap(
          "::: diagram compare Title\nA: x\n- a :: 1 | 2\n- b :: 3 | 4\n:::",
        ),
      ),
    ).toThrow(/A: \.\.\." and "B: \.\.\."/);
    expect(() =>
      parseLesson(wrap("::: diagram flow Title\n- only one\n:::")),
    ).toThrow(/2 to 10/);
  });
});
