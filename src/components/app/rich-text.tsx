import {
  type JSXConvertersFunction,
  RichText as PayloadRichText,
} from "@payloadcms/richtext-lexical/react";
import type { ReactNode } from "react";

import { plainText, type RichNode } from "@/lib/learn/steps";
import { tableLayout } from "@/lib/learn/table-layout";
import { cn } from "@/lib/utils";

type LinkFields = { url?: string; newTab?: boolean; linkType?: string };
type Render = (nodes: RichNode[]) => ReactNode;

const rowsOf = (table: RichNode) =>
  (table.children ?? []).map((row) => row.children ?? []);

/**
 * An explanation table shown as cards: one card per row, the first cell as
 * its title and the other cells under their column names. Reads top to
 * bottom on a phone instead of across.
 */
function InfoCards({ table, render }: { table: RichNode; render: Render }) {
  const [header, ...body] = rowsOf(table);
  const labels = header.map((cell) => plainText(cell).trim());
  return (
    <ul className="info-cards">
      {body.map((cells, r) => (
        <li key={r} className="info-card">
          <h4 className="info-card-title">
            {render(cells[0]?.children ?? [])}
          </h4>
          <dl>
            {cells.slice(1).map((cell, c) => (
              <div key={c}>
                {labels[c + 1] && <dt>{labels[c + 1]}</dt>}
                <dd>{render(cell.children ?? [])}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}

/**
 * A real data table (numbers, a spreadsheet to copy). It keeps its grid and
 * scrolls sideways on small screens; keyboard users can scroll it too.
 */
function DataTable({ table, render }: { table: RichNode; render: Render }) {
  const [header, ...body] = rowsOf(table);
  const wide = header.length > 2;
  return (
    <div
      className="data-table"
      role="region"
      aria-label={
        wide ? "Table. Scroll sideways to see every column." : "Table"
      }
      tabIndex={0}
    >
      <table>
        <thead>
          <tr>
            {header.map((cell, i) => (
              <th key={i} scope="col">
                {render(cell.children ?? [])}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((cells, r) => (
            <tr key={r}>
              {cells.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row">
                    {render(cell.children ?? [])}
                  </th>
                ) : (
                  <td key={c}>{render(cell.children ?? [])}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  // Links to other sites open in a new tab, so the lesson stays open.
  link: ({ node, nodesToJSX }) => {
    const fields = (node as unknown as { fields: LinkFields }).fields;
    const href = fields.url ?? "#";
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {nodesToJSX({ nodes: node.children })}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  },
  table: ({ node, nodesToJSX }) => {
    const table = node as unknown as RichNode;
    // Paragraphs inside a cell are unwrapped so cells stay compact.
    const render: Render = (nodes) =>
      nodes.map((n, i) => (
        <span key={i} className="cell-line">
          {nodesToJSX({
            nodes: (n.type === "paragraph" ? n.children : [n]) as never,
          })}
        </span>
      ));
    const rows = rowsOf(table).map((cells) =>
      cells.map((cell) => plainText(cell)),
    );
    return tableLayout(rows) === "cards" ? (
      <InfoCards table={table} render={render} />
    ) : (
      <DataTable table={table} render={render} />
    );
  },
});

/** Lesson text from the CMS, styled for easy reading (see .lesson-prose). */
export function RichText({
  nodes,
  className,
}: {
  nodes: RichNode[];
  className?: string;
}) {
  if (!nodes.length) return null;
  const data = {
    root: {
      type: "root",
      children: nodes,
      direction: "ltr",
      format: "",
      indent: 0,
      version: 1,
    },
  };
  return (
    <PayloadRichText
      data={data as never}
      converters={converters}
      disableTextAlign
      className={cn("lesson-prose", className)}
    />
  );
}

export function rootNodes(value: unknown): RichNode[] {
  const root = (value as { root?: { children?: RichNode[] } } | null)?.root;
  return Array.isArray(root?.children) ? root.children : [];
}
