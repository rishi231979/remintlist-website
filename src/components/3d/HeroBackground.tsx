"use client";

import dynamic from "next/dynamic";

// three.js is client-only; load it after first paint so the hero text shows instantly.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function HeroBackground() {
  return <HeroScene />;
}
