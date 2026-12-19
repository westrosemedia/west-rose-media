"use client";

import { useEffect, useRef } from "react";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
    }
  }, []);

  return (
    <figure className="hero-film">
      <video
        ref={ref}
        src="/__cursor/assets/pride-2026-hero.mp4"
        controls
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Okotoks Pride 2026 festival video"
      />
    </figure>
  );
}
