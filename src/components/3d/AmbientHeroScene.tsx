"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const HeroBackground = dynamic(() => import("./HeroBackground"), {
  ssr: false,
});

/**
 * Client-only orchestration around the R3F hero background: skips
 * rendering entirely for prefers-reduced-motion, pauses the scene via
 * IntersectionObserver when scrolled out of view, and simplifies geometry
 * count/pixel ratio on small screens. The canvas itself is CSS-blurred to
 * get a soft-focus ambient look without a postprocessing dependency.
 */
export default function AmbientHeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    setIsMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (!mounted || reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-green-light/20 via-amber-soft/25 to-transparent"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 blur-2xl md:blur-3xl"
    >
      {inView && <HeroBackground isMobile={isMobile} />}
    </div>
  );
}
