"use client";

import Image from "next/image";
import { useState } from "react";

export type ZoomableImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  /** Accessible verb for the trigger, e.g. "enlarge" — supplied per locale. */
  zoomLabel: string;
  /** Text of the close button — supplied per locale. */
  closeLabel: string;
};

// Guarded because StrictMode attaches refs twice, and older browsers throw on a second call.
const showModal = (dialog: HTMLDialogElement | null) => {
  if (dialog && !dialog.open) dialog.showModal();
};

/**
 * A gallery image that opens full-screen when clicked — the original's "View
 * fullsize" lightbox.
 *
 * Client component because it holds open/closed state, and deliberately the smallest
 * possible one: the surrounding gallery, its captions and its layout are all server
 * rendered. The full-size view reuses the same `next/image` source, so opening it
 * costs one larger transform of a file already in cache, not a new download of an
 * unoptimised original.
 *
 * A native modal `<dialog>`: the browser handles Escape, focus and the inert page behind.
 */
export function ZoomableImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  zoomLabel,
  closeLabel,
}: ZoomableImageProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group block w-full cursor-zoom-in overflow-hidden bg-mist/40"
        aria-label={`${alt} — ${zoomLabel}`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full transition-transform duration-700 ease-gentle group-hover:scale-[1.02]"
        />
      </button>

      {open && (
        <dialog
          ref={showModal}
          aria-label={alt}
          onClose={() => setOpen(false)}
          // Also catches the button's click, which bubbles here.
          onClick={(event) => event.currentTarget.close()}
          className="fixed inset-0 flex h-dvh max-h-none w-full max-w-none cursor-zoom-out items-center justify-center bg-ink/95 p-4 sm:p-8"
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="100vw"
            className="max-h-full w-auto max-w-full object-contain"
          />
          <button
            type="button"
            className="absolute top-2 right-3 cursor-pointer bg-ink/70 p-3 caption-label text-paper"
          >
            {closeLabel}
          </button>
        </dialog>
      )}
    </>
  );
}
