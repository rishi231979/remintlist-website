"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function HeroVisual() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <HeroScene />
    </div>
  );
}
