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

const ANGLES = [-60, -40, -20, 0, 20, 40, 60];
const WINNER_INDEX = 3;
const RADIUS = 128;

function EmailFan() {
  return (
    <motion.div
      variants={item}
      className="relative flex h-64 w-full max-w-md items-end justify-center"
    >
      {ANGLES.map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const targetX = Math.sin(rad) * RADIUS;
        const targetY = -Math.cos(rad) * RADIUS * 0.6;
        const isWinner = i === WINNER_INDEX;

        return (
          <motion.div
            key={angle}
            className="absolute bottom-4"
            initial={{ x: 0, y: 0, rotate: 0, opacity: 0, scale: 0.5 }}
            whileInView={{
              x: targetX,
              y: targetY,
              rotate: angle,
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.8,
              delay: 0.15 + i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <svg width={56} height={38} viewBox="0 0 56 38" aria-hidden="true">
              <rect
                x={1}
                y={1}
                width={54}
                height={36}
                rx={5}
                fill={isWinner ? "var(--amber-soft)" : "var(--background)"}
                stroke={isWinner ? "var(--amber)" : "var(--border)"}
                strokeWidth={isWinner ? 2 : 1.5}
              />
              <path
                d="M3,4 L28,21 L53,4"
                fill="none"
                stroke={isWinner ? "var(--amber)" : "var(--muted)"}
                strokeWidth={1.5}
                strokeLinejoin="round"
              />
            </svg>

            {isWinner && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + ANGLES.length * 0.08 + 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-amber shadow-sm"
              >
                <svg width={12} height={10} viewBox="0 0 12 10" aria-hidden="true">
                  <path
                    d="M1,5 L4.5,8.5 L11,1"
                    fill="none"
                    stroke="var(--green-deep)"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
}

export default function ProvenPatterns() {
  return (
    <section className="bg-background py-section-y-lg">
      <div className="mx-auto grid max-w-container-xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:px-10">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="order-2 flex justify-center md:order-1 md:justify-start"
        >
          <EmailFan />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="order-1 md:order-2"
        >
          <motion.span
            variants={item}
            className="text-body-xs font-semibold uppercase tracking-[0.2em] text-amber-text"
          >
            Tested At Scale
          </motion.span>
          <motion.h2
            variants={item}
            className="mt-4 font-display text-display-sm text-green-deep md:text-display-md"
          >
            Thousands of tests. One pattern that converts.
          </motion.h2>
          <motion.p variants={item} className="mt-6 text-body-lg text-muted">
            We&apos;ve run and measured a huge volume of email copy variants —
            subject lines, structures, offers, sends — across real inboxes.
            That history is what tells us which pattern is likely to convert
            for your list, before we ever hit send on your behalf.
          </motion.p>
          <motion.p variants={item} className="mt-4 text-body-lg text-muted">
            You get the benefit of that testing from day one, instead of
            paying to relearn it on your own list.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
