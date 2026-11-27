"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { CaseImage } from "./components";

export function CaseImageInspector({ image, title }: { image: CaseImage; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [actualSize, setActualSize] = useState(false);

  function openImage() {
    const modal = dialog.current;
    if (!modal) return;

    if (!modal.showModal) {
      window.location.assign(image.src);
      return;
    }

    modal.showModal();
    setOpen(true);
  }

  return (
    <>
      <button className="text-link case-inspect" type="button" onClick={openImage} aria-label={`Inspect ${title}`}>
        Inspect image
      </button>
      <dialog
        className="case-image-dialog"
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => {
          setOpen(false);
          setActualSize(false);
        }}
      >
        <header>
          <h2 id={titleId}>{title}</h2>
          <form method="dialog">
            <button className="control case-button" autoFocus>Close</button>
          </form>
        </header>
        <div className="case-inspector-actions">
          <button className="control case-button" type="button" aria-pressed={actualSize} onClick={() => setActualSize(!actualSize)}>
            Actual size
          </button>
          <a className="text-link case-back" href={image.src}>Open image file</a>
        </div>
        <div className="case-image-viewport" role="region" aria-label="Scrollable product image" tabIndex={0} data-native={actualSize}>
          {open && <Image {...image} className="case-media-frame" unoptimized />}
        </div>
      </dialog>
    </>
  );
}
