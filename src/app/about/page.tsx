import type { Metadata } from "next";
import About from "@/components/sections/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "Founded in 2026, Remintlist turns dormant email lists into a managed revenue channel using in-house software and proven copy patterns. Here's how it works.",
};

export default function AboutPage() {
  return (
    <main>
      <About />
    </main>
  );
}
