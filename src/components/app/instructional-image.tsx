"use client";

import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";

export type ImageSource = {
  src: string;
  srcSet?: string;
  full: string;
  width?: number;
  height?: number;
  alt: string;
};

/**
 * A lesson screenshot. Tap it to open it full screen, where it can be
 * zoomed (buttons, double tap, or pinch on a phone) and closed with the
 * Close button or Escape. Keeps its real proportions everywhere.
 */
export function InstructionalImage({
  image,
  caption,
}: {
  image: ImageSource;
  caption?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(1);

  const open = () => {
    setZoom(1);
    dialog.current?.showModal();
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
        <span className="bg-background/90 text-foreground absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold">
          <Maximize2 className="size-3.5" aria-hidden="true" />
          Enlarge
        </span>
      </button>
      {caption && (
        <figcaption className="text-muted-foreground text-sm leading-snug">
          {caption}
        </figcaption>
      )}

      <dialog
        ref={dialog}
        aria-label={caption || image.alt || "Picture"}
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
              onClick={() => setZoom((z) => Math.max(1, z - 1))}
              disabled={zoom === 1}
              className="focus-visible:ring-ring/50 flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px] disabled:opacity-40"
            >
              <ZoomOut className="size-5" aria-hidden="true" />
              <span className="sr-only">Zoom out</span>
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(3, z + 1))}
              disabled={zoom === 3}
              className="focus-visible:ring-ring/50 flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px] disabled:opacity-40"
            >
              <ZoomIn className="size-5" aria-hidden="true" />
              <span className="sr-only">Zoom in</span>
            </button>
            <button
              type="button"
              onClick={close}
              autoFocus
              className="focus-visible:ring-ring/50 inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]"
            >
              <X className="size-4" aria-hidden="true" />
              Close
            </button>
          </div>
          <div
            className="flex-1 overflow-auto"
            style={{ touchAction: "pan-x pan-y pinch-zoom" }}
            onDoubleClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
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
                className="h-auto w-full bg-white"
              />
            </div>
          </div>
          <p className="text-muted-foreground border-t px-3 py-2 text-center text-xs">
            Double tap or use the buttons to zoom. Drag to move around.
          </p>
        </div>
      </dialog>
    </figure>
  );
}
