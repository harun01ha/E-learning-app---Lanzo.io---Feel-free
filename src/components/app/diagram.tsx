import { ArrowDown, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

export type DiagramData = {
  kind: "flow" | "compare" | "split";
  title: string;
  columnA?: string | null;
  columnB?: string | null;
  items?:
    | {
        label: string;
        a?: string | null;
        b?: string | null;
        value?: number | null;
        id?: string | null;
      }[]
    | null;
  caption?: string | null;
};

/** Colours for the parts of a split, in order. A result part is green. */
const SPLIT_TONES = [
  "bg-primary",
  "bg-reward",
  "bg-mistake-ink",
  "bg-heads-up-ink",
  "bg-muted-foreground",
  "bg-primary-ink",
  "bg-accent-foreground",
];

/**
 * A lesson drawing made from text: steps with arrows, two options side by
 * side, or how an amount splits into parts. Real text, so it stays sharp,
 * reads out with a screen reader and follows dark mode.
 */
export function Diagram({ data }: { data: DiagramData }) {
  const items = (data.items ?? []).filter((i) => i.label);
  if (items.length < 2) return null;
  return (
    <figure className="bg-card space-y-4 rounded-3xl border p-4 shadow-sm">
      <p className="font-display text-lg leading-snug font-bold">
        {data.title}
      </p>
      {data.kind === "flow" ? (
        <Flow items={items} />
      ) : data.kind === "compare" ? (
        <Compare a={data.columnA ?? ""} b={data.columnB ?? ""} items={items} />
      ) : (
        <Split items={items} />
      )}
      {data.caption && (
        <figcaption className="text-muted-foreground text-sm leading-relaxed">
          {data.caption}
        </figcaption>
      )}
    </figure>
  );
}

type Item = NonNullable<DiagramData["items"]>[number];

function Flow({ items }: { items: Item[] }) {
  // Side by side only when there's room: up to 4 steps on a wide screen.
  const row = items.length <= 4;
  return (
    <ol
      className={cn(
        "flex flex-col items-stretch gap-1",
        row && "sm:flex-row sm:items-stretch sm:gap-1",
      )}
    >
      {items.map((item, i) => (
        <li
          key={item.id ?? i}
          className={cn(
            "flex flex-col items-center gap-1",
            row && "sm:flex-1 sm:flex-row",
          )}
        >
          <div className="bg-primary-soft flex w-full flex-1 items-start gap-3 rounded-2xl p-3">
            <span
              aria-hidden="true"
              className="bg-primary text-primary-foreground flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold"
            >
              {i + 1}
            </span>
            <div className="min-w-0">
              <p className="leading-snug font-semibold">{item.label}</p>
              {item.a && (
                <p className="text-muted-foreground mt-0.5 text-sm leading-snug">
                  {item.a}
                </p>
              )}
            </div>
          </div>
          {i < items.length - 1 && (
            <>
              <ArrowDown
                aria-hidden="true"
                className={cn(
                  "text-primary-ink size-5 shrink-0",
                  row && "sm:hidden",
                )}
              />
              {row && (
                <ArrowRight
                  aria-hidden="true"
                  className="text-primary-ink hidden size-5 shrink-0 sm:block"
                />
              )}
            </>
          )}
        </li>
      ))}
    </ol>
  );
}

function Compare({ a, b, items }: { a: string; b: string; items: Item[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-separate border-spacing-1 text-left text-sm">
        <thead>
          <tr>
            <td />
            <th
              scope="col"
              className="bg-primary text-primary-foreground rounded-xl px-2.5 py-2 font-semibold"
            >
              {a}
            </th>
            <th
              scope="col"
              className="bg-reward text-reward-foreground rounded-xl px-2.5 py-2 font-semibold"
            >
              {b}
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={item.id ?? i}>
              <th
                scope="row"
                className="text-muted-foreground px-1 py-2 align-top font-semibold"
              >
                {item.label}
              </th>
              <td className="bg-primary-soft rounded-xl px-2.5 py-2 align-top leading-snug">
                {item.a}
              </td>
              <td className="bg-reward-soft rounded-xl px-2.5 py-2 align-top leading-snug">
                {item.b}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Split({ items }: { items: Item[] }) {
  const parts = items.map((item) => ({
    ...item,
    n: Math.max(0, item.value ?? 0),
  }));
  const total = parts.reduce((t, p) => t + p.n, 0) || 1;
  const result = (i: number) => parts[i].b === "result";
  const tone = (i: number) =>
    result(i) ? "bg-success" : SPLIT_TONES[i % SPLIT_TONES.length];
  return (
    <div className="space-y-3">
      <div
        aria-hidden="true"
        className="flex h-8 w-full overflow-hidden rounded-full"
      >
        {parts.map((p, i) => (
          <span
            key={p.id ?? i}
            className={cn(
              "border-card h-full border-r-2 last:border-r-0",
              tone(i),
            )}
            style={{ width: `${(p.n / total) * 100}%` }}
          />
        ))}
      </div>
      <ul className="space-y-1.5">
        {parts.map((p, i) => (
          <li
            key={p.id ?? i}
            className={cn(
              "flex items-center gap-2.5 rounded-xl px-2 py-1.5",
              result(i) && "bg-success-soft font-semibold",
            )}
          >
            <span
              aria-hidden="true"
              className={cn("size-3.5 shrink-0 rounded-sm", tone(i))}
            />
            <span className="min-w-0 flex-1 leading-snug">{p.label}</span>
            <span className="shrink-0 tabular-nums">{p.a}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
