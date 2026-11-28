import type { ReactNode } from "react";
import { ExternalLink, PlayCircle, Wrench } from "lucide-react";

import { Callout } from "@/components/learn/callout";
import { affiliateUrl } from "@/lib/learn/affiliate";
import { withoutReviewTags } from "@/lib/learn/review-tags";
import type { LessonBlock, Part } from "@/lib/learn/steps";
import type { Media, Resource, Tool } from "@/payload-types";

import { InstructionalImage } from "./instructional-image";
import { AffiliateLabel, RichText, rootNodes } from "./rich-text";
import { Tr } from "./i18n";

const isDoc = <T extends object>(v: unknown): v is T =>
  Boolean(v) && typeof v === "object";

function LessonImage({ media, caption }: { media: Media; caption?: string }) {
  if (!media.url) return null;
  // Only the main file URL: the resized copies (media.sizes) were stored in
  // Blob under different names than the database records, so their links
  // break. See docs/decisions.md (2026-11-13, lesson pictures).
  return (
    <InstructionalImage
      caption={caption}
      image={{
        src: media.url,
        full: media.url,
        width: media.width ?? undefined,
        height: media.height ?? undefined,
        alt: media.alt ?? caption ?? "",
      }}
    />
  );
}

function OutLink({
  href,
  children,
  affiliate,
}: {
  href: string;
  children: ReactNode;
  /** The founder's referral link: labelled, and marked for search engines. */
  affiliate?: boolean;
}) {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-1">
      <a
        href={href}
        target="_blank"
        rel={
          affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"
        }
        className="border-primary text-primary-ink focus-visible:ring-ring/50 inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]"
      >
        {children}
        <ExternalLink className="size-4" aria-hidden="true" />
        <span className="sr-only">
          <Tr>(opens in a new tab)</Tr>
        </span>
      </a>
      {affiliate && <AffiliateLabel />}
    </span>
  );
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.blockType) {
    case "instructionStep":
      return (
        <div className="space-y-4">
          <RichText nodes={rootNodes(block.body)} />
          {isDoc<Media>(block.image) && <LessonImage media={block.image} />}
          {block.link?.url && (
            <OutLink
              href={block.link.url}
              affiliate={Boolean(
                (block.link as { affiliate?: boolean }).affiliate,
              )}
            >
              {block.link.label || <Tr>{"Open the page"}</Tr>}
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
      const video = r.kind === "video";
      const youtube = /(^|\.)(youtube\.com|youtu\.be)$/.test(hostOf(r.url));
      return (
        <aside className="bg-card space-y-3 rounded-2xl border p-4">
          <div className="flex items-start gap-3">
            <PlayCircle
              className="text-primary-ink mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                {video ? "Watch how it's done" : "Go deeper"}
              </p>
              <p className="font-semibold">{r.title}</p>
              {r.publisher && (
                <p className="text-muted-foreground text-sm">{r.publisher}</p>
              )}
              <p className="mt-1 text-base leading-relaxed">{block.why}</p>
            </div>
          </div>
          <OutLink href={r.url}>
            {youtube ? "Watch on YouTube" : video ? "Watch the video" : "Open"}
          </OutLink>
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
                <Tr>Tool</Tr>
              </p>
              <p className="font-semibold">{t.name}</p>
              {t.costText && (
                <p className="text-muted-foreground text-sm">
                  {withoutReviewTags(t.costText)}
                </p>
              )}
              {block.note && (
                <p className="mt-1 text-base leading-relaxed">{block.note}</p>
              )}
            </div>
          </div>
          <OutLink
            href={affiliateUrl(t) ?? t.url}
            affiliate={Boolean(affiliateUrl(t))}
          >
            {`Visit ${t.name}`}
          </OutLink>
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
