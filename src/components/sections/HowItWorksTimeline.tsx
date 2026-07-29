"use client";

import { motion, type Variants } from "framer-motion";

type Step = {
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    title: "We analyze your list",
    description:
      "We start by looking at your list's health, engagement history, and where the untapped potential actually sits.",
  },
  {
    title: "We deploy our software and proven patterns",
    description:
      "Campaigns run on the proprietary software we built in-house, using copy patterns tested across thousands of sends.",
  },
  {
    title: "We send, measure, and refine",
    description:
      "Every send feeds back into the strategy — we keep tuning as real performance data comes in.",
  },
  {
    title: "You start seeing revenue",
    description:
      "A dormant list becomes a steady, managed line of income — without adding to your team's plate.",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HowItWorksTimeline() {
  return (
    <div className="relative mx-auto max-w-2xl">
      <div
        aria-hidden="true"
        className="absolute bottom-4 left-4 top-4 w-px bg-border"
      />
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "top" }}
        className="absolute bottom-4 left-4 top-4 w-px bg-amber"
      />

      <motion.ol
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="flex flex-col gap-10"
      >
        {STEPS.map((step, i) => (
          <motion.li key={step.title} variants={item} className="relative flex gap-6">
            <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber font-display text-body-sm font-semibold text-green-deep">
              {i + 1}
            </span>
            <div className="pt-0.5">
              <h3 className="font-display text-heading-md text-green-deep">
                {step.title}
              </h3>
              <p className="mt-2 text-body-md text-muted">
                {step.description}
              </p>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  );
}
