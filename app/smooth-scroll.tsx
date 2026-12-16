"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { useReducedMotion } from "./use-reduced-motion";

export function SmoothScroll() {
  const reduced = useReducedMotion();

  const pathname = usePathname();

  useLayoutEffect(() => {
    if (pathname.startsWith("/work/") && !location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname]);

  useLayoutEffect(() => {
    if (reduced) return;
    const scroll = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.13,
      prevent: (node) => node.matches("dialog, [role='dialog']"),
    });
    return () => scroll.destroy();
  }, [reduced, pathname]);

  return null;
}
