"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AmbientHeroScene from "@/components/3d/AmbientHeroScene";
import { useLenis, scrollToId } from "@/components/layout/SmoothScrollProvider";

/**
 * Headline options — pick one:
 *
 * 1. "Your email list has been sitting on untapped revenue. Let's go get it."
 * 2. "Turn the list you already have into the revenue channel you don't have yet."
 * 3. "There's real revenue sitting quiet in your email list. We know how to wake it up."
 *
 * Using #2 below — most directly benefit-driven and specific to the "you already
 * have this asset" insight without leaning on a generic "unlock revenue" cliché.
 */
const HEADLINE = "Turn the list you already have into the revenue channel you don't have yet.";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function Hero() {
  const lenis = useLenis();

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-background">
      <AmbientHeroScene />

      <div className="relative mx-auto max-w-container-xl px-6 pt-28 pb-20 md:px-10">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
          className="max-w-3xl"
        >
          <motion.h1
            variants={reveal}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-display-md text-green-deep sm:text-display-lg md:text-display-xl"
          >
            {HEADLINE}
          </motion.h1>

          <motion.p
            variants={reveal}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-body-lg text-muted"
          >
            Powered by email marketing software we built ourselves, and
            copy patterns proven across thousands of send tests —
            Remintlist runs the campaigns, you keep the upside.
          </motion.p>

          <motion.div
            variants={reveal}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <motion.button
              type="button"
              onClick={() => scrollToId(lenis, "lead-form")}
              whileHover={{ y: -2, boxShadow: "0 10px 24px -8px rgba(227,160,56,0.55)" }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center justify-center rounded-md bg-amber px-7 py-3.5 text-body-md font-semibold text-green-deep shadow-sm"
            >
              Book a Call
            </motion.button>

            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-md border border-border px-7 py-3.5 text-body-md font-medium text-green-deep transition-colors duration-fast hover:border-green-mid hover:text-green-mid"
            >
              View Pricing
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
