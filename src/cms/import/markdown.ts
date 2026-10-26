/**
 * Removes the padding Prettier adds inside table cells ("| Basic    |"),
 * which the editor would otherwise keep as leading and trailing spaces.
 */
export function trimTableCells(markdown: string): string {
  return markdown
    .split("\n")
    .map((line) =>
      /^\s*\|.*\|\s*$/.test(line)
        ? line
            .trim()
            .split("|")
            .map((cell) => cell.trim())
            .join("|")
        : line,
    )
    .join("\n");
}
