"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { imageAspect, PortfolioArtwork } from "../portfolio-image";
import type { CaseImage } from "./components";

export function CaseImageLightbox({ image, children }: { image: CaseImage; children: ReactNode }) {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function openImage() {
    const modal = dialog.current;
    if (!modal) return;

    modal.showModal();
    setOpen(true);
  }

  return (
    <>
      <button
        className="case-image-trigger"
        ref={trigger}
        type="button"
        aria-label={`Enlarge image: ${image.alt}`}
        aria-haspopup="dialog"
        onClick={openImage}
      >
        {children}
      </button>
      <dialog
        className="case-image-dialog"
        ref={dialog}
        aria-label={image.alt}
        style={{ "--image-aspect": imageAspect(image) } as CSSProperties}
        onClick={() => dialog.current?.close()}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        {open && <PortfolioArtwork image={image} />}
      </dialog>
    </>
  );
}
