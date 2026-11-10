import {
  type JSXConvertersFunction,
  RichText as PayloadRichText,
} from "@payloadcms/richtext-lexical/react";

import type { RichNode } from "@/lib/learn/steps";
import { cn } from "@/lib/utils";

type LinkFields = { url?: string; newTab?: boolean; linkType?: string };

/** Links to other sites open in a new tab, so the lesson stays open. */
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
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
