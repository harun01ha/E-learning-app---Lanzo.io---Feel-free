import { describe, expect, it } from "vitest";

import { trimTableCells } from "./markdown";

describe("trimTableCells", () => {
  it("removes cell padding in table rows only", () => {
    const input = [
      "Intro | not a table",
      "| Plan  | Price |",
      "| ----- | ----- |",
      "| Basic | $39   |",
    ].join("\n");
    expect(trimTableCells(input)).toBe(
      [
        "Intro | not a table",
        "|Plan|Price|",
        "|-----|-----|",
        "|Basic|$39|",
      ].join("\n"),
    );
  });
});
