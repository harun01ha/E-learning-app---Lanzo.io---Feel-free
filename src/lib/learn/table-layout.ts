/**
 * Decides how a lesson table is shown on a phone.
 *
 * "cards": an explanation table (features, definitions, comparisons in
 * words). Each row becomes a small card, which reads top to bottom instead
 * of across. "table": real tabular data (money, numbers, spreadsheet
 * examples, worksheets to fill in) stays a table.
 *
 * When unsure, it keeps the table: a table that should have been cards is
 * harder to read, but cards that should have been a table can break a
 * lesson (a spreadsheet the student has to copy, for example).
 */
export type TableLayout = "cards" | "table";

// Headers that mean "numbers or a spreadsheet": keep the grid.
const KEEP_HEADER =
  /\b(column|cell|formula|sheet|row|total|sum|cost|price|fee|margin|profit|revenue|amount|budget|month|rate|score|points|qty|quantity|units?|views|ctr|roas|cpa|cpc|cpm|your number|your answer)\b|[%$€£#]/i;

const clean = (s: string) => s.replace(/[*`_]/g, "").trim();

/** A short cell that is mostly a number, money or a percentage. */
function looksNumeric(cell: string) {
  const c = clean(cell);
  if (!c) return false;
  if (/[$€£%]/.test(c)) return true;
  const digits = c.replace(/\D/g, "").length;
  return digits > 0 && (c.length <= 14 || digits / c.length > 0.25);
}

export function tableLayout(rows: string[][]): TableLayout {
  const [header, ...body] = rows;
  if (!header || body.length < 2) return "table";
  const columns = header.length;
  if (columns < 2 || columns > 4) return "table";
  if (body.some((r) => r.length !== columns)) return "table";
  if (header.some((h) => KEEP_HEADER.test(clean(h)))) return "table";

  const rest = body.flatMap((r) => r.slice(1));
  // Blank cells: a worksheet the student fills in.
  if (rest.filter((c) => !clean(c)).length / rest.length > 0.2) return "table";
  if (rest.filter(looksNumeric).length / rest.length >= 0.25) return "table";
  // Very long first cells make poor card titles.
  if (body.some((r) => clean(r[0]).length > 60 || !clean(r[0]))) return "table";
  return "cards";
}
