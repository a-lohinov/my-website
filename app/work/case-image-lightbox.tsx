import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import type { CSSProperties, ReactNode } from "react";
import { imageAspect, PortfolioArtwork } from "../portfolio-image";
import type { CaseImage } from "./components";

export function CaseImageLightbox({ image, children }: { image: CaseImage; children: ReactNode }) {
  return (
    <Dialog modal closeOnOutsidePress>
      <DialogTrigger
        className="case-image-trigger"
        aria-label={`Enlarge image: ${image.alt}`}
      >
        {children}
      </DialogTrigger>
      <DialogBackdrop className="case-image-backdrop" />
      <DialogContent
        className="case-image-dialog"
        initialFocus="content"
        style={{ "--image-aspect": imageAspect(image) } as CSSProperties}
      >
        <DialogTitle className="visually-hidden">{image.alt}</DialogTitle>
        <DialogClose className="case-image-close" aria-label="Close enlarged image">
          <PortfolioArtwork image={image} decorative />
          <svg className="case-image-close-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
