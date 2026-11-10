import { ExternalLink, PlayCircle, Wrench } from "lucide-react";

import { Callout } from "@/components/learn/callout";
import type { LessonBlock, Part } from "@/lib/learn/steps";
import type { Media, Resource, Tool } from "@/payload-types";

import { RichText, rootNodes } from "./rich-text";

const isDoc = <T extends object>(v: unknown): v is T =>
  Boolean(v) && typeof v === "object";

function LessonImage({ media, caption }: { media: Media; caption?: string }) {
  if (!media.url) return null;
  const big = media.sizes?.content;
  const small = media.sizes?.card;
  const srcSet = [
    small?.url && small.width ? `${small.url} ${small.width}w` : null,
    big?.url && big.width ? `${big.url} ${big.width}w` : null,
    media.width ? `${media.url} ${media.width}w` : null,
  ]
    .filter(Boolean)
    .join(", ");
  return (
    <figure className="space-y-2">
      <a
        href={big?.url ?? media.url}
        target="_blank"
        rel="noopener"
        className="focus-visible:ring-ring/50 block overflow-hidden rounded-2xl border outline-none focus-visible:ring-[3px]"
      >
        {/* Plain <img>: lesson images come from the CMS with their own sizes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={small?.url ?? media.url}
          srcSet={srcSet || undefined}
          sizes="(max-width: 640px) 100vw, 576px"
          width={media.width ?? undefined}
          height={media.height ?? undefined}
          alt={media.alt ?? caption ?? ""}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
        <span className="sr-only"> (open the full-size picture)</span>
      </a>
      {caption && (
        <figcaption className="text-muted-foreground text-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function OutLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="border-primary text-primary-ink focus-visible:ring-ring/50 inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]"
    >
      {children}
      <ExternalLink className="size-4" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.blockType) {
    case "instructionStep":
      return (
        <div className="space-y-4">
          <RichText nodes={rootNodes(block.body)} />
          {isDoc<Media>(block.image) && <LessonImage media={block.image} />}
          {block.link?.url && (
            <OutLink href={block.link.url}>
              {block.link.label || "Open the page"}
            </OutLink>
          )}
        </div>
      );
    case "image":
      return isDoc<Media>(block.image) ? (
        <LessonImage media={block.image} caption={block.caption ?? undefined} />
      ) : null;
    case "callout":
      return (
        <Callout kind={block.kind}>
          <RichText nodes={rootNodes(block.body)} className="text-base" />
        </Callout>
      );
    case "resource": {
      const r = block.resource;
      if (!isDoc<Resource>(r)) return null;
      return (
        <aside className="bg-card space-y-3 rounded-2xl border p-4">
          <div className="flex items-start gap-3">
            <PlayCircle
              className="text-primary-ink mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                Worth your time{r.kind ? ` · ${r.kind}` : ""}
              </p>
              <p className="font-semibold">{r.title}</p>
              {r.publisher && (
                <p className="text-muted-foreground text-sm">{r.publisher}</p>
              )}
              <p className="mt-1 text-base leading-relaxed">{block.why}</p>
            </div>
          </div>
          <OutLink href={r.url}>Open</OutLink>
        </aside>
      );
    }
    case "tool": {
      const t = block.tool;
      if (!isDoc<Tool>(t)) return null;
      return (
        <aside className="bg-card space-y-3 rounded-2xl border p-4">
          <div className="flex items-start gap-3">
            <Wrench
              className="text-primary-ink mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                Tool
              </p>
              <p className="font-semibold">{t.name}</p>
              {t.costText && (
                <p className="text-muted-foreground text-sm">{t.costText}</p>
              )}
              {block.note && (
                <p className="mt-1 text-base leading-relaxed">{block.note}</p>
              )}
            </div>
          </div>
          <OutLink href={t.url}>{`Visit ${t.name}`}</OutLink>
        </aside>
      );
    }
    default:
      return null;
  }
}

/** The body of one lesson step, rendered on the server. */
export function StepBody({ parts }: { parts: Part[] }) {
  return (
    <div className="space-y-5">
      {parts.map((p, i) =>
        p.kind === "text" ? (
          <RichText key={i} nodes={p.nodes} />
        ) : (
          <Block key={p.block.id ?? i} block={p.block} />
        ),
      )}
    </div>
  );
}

export { LessonImage };
