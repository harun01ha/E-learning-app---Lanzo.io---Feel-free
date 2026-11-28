import Link from "next/link";
import type { ReactNode } from "react";

/**
 * A small Markdown reader for the answer pages: headings (##, ###),
 * paragraphs, bullet and numbered lists, tables, **bold** and [links](url).
 * Text is never treated as HTML, so a file can't inject anything.
 */
export function Markdown({ source }: { source: string }) {
  return <div className="space-y-4 leading-relaxed">{blocks(source)}</div>;
}

type Block =
  | { kind: "h2" | "h3" | "p"; text: string }
  | { kind: "ul" | "ol"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] };

export function parseBlocks(source: string): Block[] {
  const lines = source.replace(/\r/g, "").split("\n");
  const out: Block[] = [];
  let i = 0;
  const cells = (l: string) =>
    l
      .trim()
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.trim());
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
    } else if (line.startsWith("### ")) {
      out.push({ kind: "h3", text: line.slice(4).trim() });
      i++;
    } else if (line.startsWith("## ")) {
      out.push({ kind: "h2", text: line.slice(3).trim() });
      i++;
    } else if (/^\s*[-*] /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*] /.test(lines[i]))
        items.push(lines[i++].replace(/^\s*[-*] /, "").trim());
      out.push({ kind: "ul", items });
    } else if (/^\s*\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\. /.test(lines[i]))
        items.push(lines[i++].replace(/^\s*\d+\. /, "").trim());
      out.push({ kind: "ol", items });
    } else if (line.trim().startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|"))
        rows.push(cells(lines[i++]));
      const [head = [], , ...body] = rows;
      out.push({ kind: "table", head, rows: body });
    } else {
      const para: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{2,3} |\s*[-*] |\s*\d+\. |\s*\|)/.test(lines[i])
      )
        para.push(lines[i++].trim());
      out.push({ kind: "p", text: para.join(" ") });
    }
  }
  return out;
}

function blocks(source: string): ReactNode[] {
  return parseBlocks(source).map((b, i) => {
    switch (b.kind) {
      case "h2":
        return (
          <h2 key={i} className="font-display pt-4 text-2xl font-bold">
            {inline(b.text)}
          </h2>
        );
      case "h3":
        return (
          <h3 key={i} className="font-display pt-2 text-xl font-bold">
            {inline(b.text)}
          </h3>
        );
      case "p":
        return <p key={i}>{inline(b.text)}</p>;
      case "ul":
        return (
          <ul key={i} className="list-disc space-y-1.5 pl-5">
            {b.items.map((t, j) => (
              <li key={j}>{inline(t)}</li>
            ))}
          </ul>
        );
      case "ol":
        return (
          <ol key={i} className="list-decimal space-y-1.5 pl-5">
            {b.items.map((t, j) => (
              <li key={j}>{inline(t)}</li>
            ))}
          </ol>
        );
      case "table":
        return (
          <div key={i} className="-mx-4 overflow-x-auto px-4">
            <table className="w-full min-w-[28rem] border-collapse text-sm">
              <thead>
                <tr>
                  {b.head.map((h, j) => (
                    <th
                      key={j}
                      className="border-b px-2 py-2 text-left font-semibold"
                    >
                      {inline(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, j) => (
                  <tr key={j}>
                    {r.map((c, k) => (
                      <td key={k} className="border-b px-2 py-2 align-top">
                        {inline(c)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
    }
  });
}

/** **bold** and [text](url); everything else is plain text. */
export function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(<strong key={m.index}>{m[1]}</strong>);
    } else {
      const href = m[3];
      const cls = "text-primary-ink font-medium underline underline-offset-4";
      out.push(
        href.startsWith("/") ? (
          <Link key={m.index} href={href} className={cls}>
            {m[2]}
          </Link>
        ) : /^https:\/\//.test(href) ? (
          <a
            key={m.index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cls}
          >
            {m[2]}
          </a>
        ) : (
          m[2]
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export { plain } from "./plain";
