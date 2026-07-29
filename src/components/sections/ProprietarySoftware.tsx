"use client";

import { motion, type Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const BARS = [
  { label: "Opens", height: 0.55 },
  { label: "Clicks", height: 0.8 },
  { label: "Revenue", height: 0.95 },
];

function DashboardMockup() {
  return (
    <motion.div
      variants={item}
      className="relative w-full max-w-md rounded-xl border border-border bg-background p-6 shadow-xl"
    >
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-amber" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-mid" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-light" />
        <span className="ml-3 text-body-xs text-muted">
          Remintlist Dashboard
        </span>
      </div>

      <div className="mt-6 flex items-end gap-4">
        {BARS.map((bar) => (
          <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-24 w-full items-end overflow-hidden rounded-md bg-cream-alt">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${bar.height * 100}%` }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="w-full rounded-md bg-green-mid"
              />
            </div>
            <span className="text-body-xs text-muted">{bar.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-md bg-cream-alt p-4">
        <svg viewBox="0 0 220 70" className="w-full" aria-hidden="true">
          <motion.path
            d="M4,55 C30,50 40,20 65,25 C90,30 95,55 120,45 C145,35 150,10 175,14 C195,17 205,30 216,18"
            fill="none"
            stroke="var(--amber)"
            strokeWidth={3}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>
    </motion.div>
  );
}

export default function ProprietarySoftware() {
  return (
    <section className="bg-background-alt py-section-y-lg">
      <div className="mx-auto grid max-w-container-xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:px-10">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            variants={item}
            className="text-body-xs font-semibold uppercase tracking-[0.2em] text-amber-text"
          >
            Proprietary Technology
          </motion.span>
          <motion.h2
            variants={item}
            className="mt-4 font-display text-display-sm text-green-deep md:text-display-md"
          >
            Built in-house. Purpose-built for list monetization.
          </motion.h2>
          <motion.p variants={item} className="mt-6 text-body-lg text-muted">
            Most agencies bolt together the same off-the-shelf tools everyone
            else uses. We didn&apos;t. Remintlist runs on email marketing
            software we built ourselves — designed from day one around a
            single job: turning a dormant list into a dependable revenue
            channel. It&apos;s not a repurposed newsletter tool, and it&apos;s
            not available anywhere else.
          </motion.p>
          <motion.p variants={item} className="mt-4 text-body-lg text-muted">
            Because we own the stack end-to-end, we can move faster, test
            more, and tune campaigns in ways a generic platform simply
            won&apos;t let us.
          </motion.p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="flex justify-center md:justify-end"
        >
          <DashboardMockup />
        </motion.div>
      </div>
    </section>
  );
}
