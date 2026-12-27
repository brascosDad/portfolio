"use client";

import { useEffect, useRef } from "react";
import { clsx } from "clsx";

interface LightboxProps {
  src: string;
  alt: string;
  phoneSrc?: string; // a taller picture for phones
  note?: string; // a line under the picture
  onClose: () => void;
}

// A picture at full size. It's a real dialog, like the video viewer: the keyboard stays
// inside while it's open, Escape closes it, and focus goes back to the picture you opened.
export function Lightbox({ src, alt, phoneSrc, note, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const opener = document.activeElement as HTMLElement | null;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      dialog.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={alt}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={onClose}
      className={clsx("fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none cursor-zoom-out flex-col items-center justify-center gap-20 p-0 backdrop:bg-transparent open:flex", note ? "bg-black/90" : "bg-black/80")}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-10 right-10 p-10 text-white transition-colors hover:text-white/70 focus-visible:outline-2 focus-visible:outline-white"
        aria-label="Close"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <picture className="contents">
        {phoneSrc && <source media="(max-width: 767px)" srcSet={phoneSrc} />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={clsx("max-w-[90vw] object-contain", note ? "max-h-[75vh]" : "max-h-[90vh]")}
          onClick={(e) => e.stopPropagation()}
        />
      </picture>
      {note && <p className="max-w-[90vw] text-center text-balance text-body text-white">{note}</p>}
    </dialog>
  );
}
