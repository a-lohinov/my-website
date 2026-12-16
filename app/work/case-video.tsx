"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "../use-reduced-motion";

export type CaseVideoSource = {
  video: string;
  webm?: string;
  poster: { src: string; width: number; height: number };
  label: string;
  captions?: { src: string; srcLang: string; label: string };
};

export function CaseVideo({ media }: { media: CaseVideoSource }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reducedMotion || !("IntersectionObserver" in window)) return;

    let visible = false;
    let pausedByUser = false;
    let pausedByViewport = false;
    let shouldPlay = false;

    function updatePlayback() {
      if (!video) return;
      shouldPlay = visible && !document.hidden;
      if (shouldPlay && !pausedByUser && video.paused && !video.ended) {
        void video.play().catch(() => {});
      } else if (!shouldPlay && !video.paused) {
        pausedByViewport = true;
        video.pause();
      }
    }

    function rememberPause() {
      if (!pausedByViewport && !video?.ended) pausedByUser = true;
      pausedByViewport = false;
    }

    function resumeManually() {
      if (shouldPlay) pausedByUser = false;
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.5;
      updatePlayback();
    }, { threshold: 0.5 });
    observer.observe(video);
    document.addEventListener("visibilitychange", updatePlayback);
    video.addEventListener("pause", rememberPause);
    video.addEventListener("play", resumeManually);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
      video.removeEventListener("pause", rememberPause);
      video.removeEventListener("play", resumeManually);
      video.pause();
    };
  }, [reducedMotion]);

  return (
    <video
      ref={ref}
      aria-label={media.label}
      controls
      muted
      playsInline
      preload="none"
      poster={media.poster.src}
      width={media.poster.width}
      height={media.poster.height}
    >
      {media.webm && <source src={media.webm} type="video/webm" />}
      <source src={media.video} type="video/mp4" />
      {media.captions && <track kind="captions" {...media.captions} />}
      <a download href={media.video}>Download the demonstration</a>
    </video>
  );
}
