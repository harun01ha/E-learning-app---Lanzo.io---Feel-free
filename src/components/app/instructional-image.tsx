"use client";

import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { type MouseEvent, useRef, useState } from "react";
import { useT } from "@/components/app/i18n";

export type ImageSource = {
  src: string;
  srcSet?: string;
  full: string;
  width?: number;
  height?: number;
  alt: string;
};

const MAX_ZOOM = 3;

/**
 * The zoom a picture opens at: on a phone, wide screenshots (a laptop
 * screen) are unreadable at full width, so they open about twice as big, at
 * their left edge, where reading starts. On a bigger screen, and for every
 * other picture, it opens whole.
 */
export function startZoom(width?: number, height?: number, screen = 390) {
  if (!width || !height || screen >= 640) return 1;
  return width / height >= 1.4 && width >= 1000 ? 2 : 1;
}

/**
 * A lesson screenshot. Tap it to open it full screen, where it can be
 * zoomed (buttons, double tap on the spot to look at, or pinch on a phone)
 * and closed with the Close button or Escape. Keeps its real proportions
 * everywhere, inside the lesson's own margins.
 */
export function InstructionalImage({
  image,
  caption,
}: {
  image: ImageSource;
  caption?: string;
}) {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);

  /** Zoom to z, keeping the point (x, y) of the pane where it is. */
  const zoomTo = (z: number, x?: number, y?: number) => {
    const el = pane.current;
    const next = Math.min(MAX_ZOOM, Math.max(1, z));
    if (!el) return setZoom(next);
    const px = x ?? el.clientWidth / 2;
    const py = y ?? el.clientHeight / 2;
    const fx = (el.scrollLeft + px) / el.scrollWidth;
    const fy = (el.scrollTop + py) / el.scrollHeight;
    setZoom(next);
    requestAnimationFrame(() => {
      el.scrollLeft = fx * el.scrollWidth - px;
      el.scrollTop = fy * el.scrollHeight - py;
    });
  };

  const open = () => {
    setZoom(startZoom(image.width, image.height, window.innerWidth));
    dialog.current?.showModal();
    requestAnimationFrame(() => {
      const el = pane.current;
      if (!el) return;
      el.scrollLeft = 0;
      el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
    });
  };

  const doubleTap = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    zoomTo(zoom === 1 ? 2 : 1, e.clientX - box.left, e.clientY - box.top);
  };
  const close = () => dialog.current?.close();

  return (
    <figure className="space-y-2">
      <button
        type="button"
        onClick={open}
        className="group focus-visible:ring-ring/50 relative block w-full overflow-hidden rounded-2xl border bg-white outline-none focus-visible:ring-[3px]"
      >
        {/* Plain <img>: lesson images come from the CMS with their own sizes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes="(max-width: 640px) 100vw, 576px"
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
        {/* Small, so it hides as little of the picture as possible. */}
        <span className="bg-background/90 text-foreground absolute right-2 bottom-2 inline-flex size-8 items-center justify-center rounded-full border shadow-sm">
          <Maximize2 className="size-4" aria-hidden="true" />
          <span className="sr-only">{t("Enlarge picture")}</span>
        </span>
      </button>
      {caption && (
        <figcaption className="text-muted-foreground text-sm leading-snug">
          {caption}
        </figcaption>
      )}

      <dialog
        ref={dialog}
        aria-label={caption || image.alt || t("Picture")}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="bg-background text-foreground m-0 h-dvh max-h-none w-screen max-w-none p-0 backdrop:bg-black/80"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-2 border-b px-3 py-2">
            <p className="min-w-0 flex-1 truncate text-sm font-medium">
              {caption || image.alt}
            </p>
            <button
              type="button"
              onClick={() => zoomTo(zoom - 1)}
              disabled={zoom === 1}
              className="focus-visible:ring-ring/50 flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px] disabled:opacity-40"
            >
              <ZoomOut className="size-5" aria-hidden="true" />
              <span className="sr-only">{t("Zoom out")}</span>
            </button>
            <button
              type="button"
              onClick={() => zoomTo(zoom + 1)}
              disabled={zoom === MAX_ZOOM}
              className="focus-visible:ring-ring/50 flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px] disabled:opacity-40"
            >
              <ZoomIn className="size-5" aria-hidden="true" />
              <span className="sr-only">{t("Zoom in")}</span>
            </button>
            <button
              type="button"
              onClick={close}
              autoFocus
              className="focus-visible:ring-ring/50 inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]"
            >
              <X className="size-4" aria-hidden="true" />
              {t("Close")}
            </button>
          </div>
          <div
            ref={pane}
            className="flex-1 overflow-auto overscroll-contain"
            style={{ touchAction: "pan-x pan-y pinch-zoom" }}
            onDoubleClick={doubleTap}
          >
            <div
              className="flex min-h-full items-center justify-center p-3"
              style={{ width: `${zoom * 100}%` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.full}
                width={image.width}
                height={image.height}
                alt={image.alt}
                className={`rounded-lg bg-white shadow-sm ${
                  zoom === 1
                    ? "h-auto max-h-[calc(100dvh-8rem)] w-auto max-w-full"
                    : "h-auto w-full"
                }`}
              />
            </div>
          </div>
          <p className="text-muted-foreground border-t px-3 py-2 text-center text-xs">
            {zoom > 1
              ? t("Drag to look around. Double tap to see it whole.")
              : t("Double tap a spot to zoom in on it.")}
          </p>
        </div>
      </dialog>
    </figure>
  );
}
