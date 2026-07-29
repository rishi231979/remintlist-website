"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { calculateRevenue } from "@/lib/calculateRevenue";
import { useAnimatedNumber } from "@/lib/useAnimatedNumber";
import { formatCurrency } from "@/lib/format";

const LIST_SIZE_MIN = 0;
const LIST_SIZE_MAX = 200000;

function formatNumber(value: number) {
  return Math.round(value).toLocaleString("en-US");
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const breakdownContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};

const breakdownStep: Variants = {
  hidden: { opacity: 0, x: -16 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function RevenueCalculator() {
  const prefersReducedMotion = useReducedMotion();
  const [listSize, setListSize] = useState(5000);
  const [avgPrice, setAvgPrice] = useState(50);

  const breakdown = useMemo(
    () => calculateRevenue({ listSize, avgPrice }),
    [listSize, avgPrice]
  );

  const displayRevenue = useAnimatedNumber(
    breakdown.estimatedRevenue,
    Boolean(prefersReducedMotion)
  );
  const displayEngaged = useAnimatedNumber(
    breakdown.engagedSubscribers,
    Boolean(prefersReducedMotion)
  );

  const hasEnteredValues = listSize > 0 && avgPrice > 0;

  return (
    <section className="bg-background pb-section-y-lg pt-36 md:pt-44">
      <div className="mx-auto max-w-container-lg px-6 md:px-10">
        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span
            variants={item}
            className="text-body-xs font-semibold uppercase tracking-[0.2em] text-amber-text"
          >
            Revenue Calculator
          </motion.span>
          <motion.h1
            variants={item}
            className="mt-4 font-display text-display-md text-green-deep md:text-display-lg"
          >
            See what your list could be worth.
          </motion.h1>
          <motion.p variants={item} className="mt-4 text-body-lg text-muted">
            A rough, honest estimate — enter your numbers below and we&apos;ll
            show you the math.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="mx-auto mt-14 max-w-3xl"
        >
          <motion.div
            variants={item}
            className="relative overflow-hidden rounded-xl border-2 border-amber/30 bg-background-alt p-8 shadow-xl md:p-12"
          >
            <div className="absolute inset-x-0 top-0 h-1.5 bg-amber" />

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="text-body-md font-medium text-green-deep">
                    Email list size
                  </span>
                  <span className="font-display text-heading-md text-green-deep">
                    {formatNumber(listSize)}
                  </span>
                </div>
                <input
                  type="range"
                  className="brand-slider mt-4"
                  min={LIST_SIZE_MIN}
                  max={LIST_SIZE_MAX}
                  step={500}
                  value={listSize}
                  onChange={(e) => setListSize(Number(e.target.value))}
                  aria-label="Email list size"
                />
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={listSize}
                  onChange={(e) => setListSize(Number(e.target.value))}
                  className="mt-4 w-full rounded-md border border-border bg-background px-4 py-3 text-body-lg text-green-deep transition-colors duration-fast focus:border-green-mid"
                />
              </div>

              <div>
                <span className="text-body-md font-medium text-green-deep">
                  Average product price
                </span>
                <div className="relative mt-4">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body-lg text-muted">
                    $
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={avgPrice}
                    onChange={(e) => setAvgPrice(Number(e.target.value))}
                    className="w-full rounded-md border border-border bg-background py-3 pl-8 pr-4 text-body-lg text-green-deep transition-colors duration-fast focus:border-green-mid"
                  />
                </div>
                <p className="mt-4 text-body-sm text-muted">
                  Use whatever your typical order value or product price is
                  — this is what each converted subscriber is worth to you.
                </p>
              </div>
            </div>

            <div className="mt-10 rounded-lg bg-cream-alt px-6 py-10 text-center">
              <span className="text-body-sm text-muted">
                Estimated recoverable revenue
              </span>
              <div className="mt-2 font-display text-display-lg text-green-deep">
                {formatCurrency(displayRevenue)}
              </div>
              <p className="mx-auto mt-3 max-w-md text-body-sm text-muted">
                Based on converting roughly 10% of your list — a
                conservative, honest starting point, not a guarantee.
              </p>
            </div>

            {/* Step-by-step breakdown, reveals once the section is in view */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={breakdownContainer}
              className="mt-8 flex flex-col gap-3"
            >
              <motion.div
                variants={breakdownStep}
                className="flex items-center justify-between rounded-md border border-border bg-background px-5 py-3.5 text-body-sm"
              >
                <span className="text-muted">Your list</span>
                <span className="font-medium text-green-deep">
                  {formatNumber(listSize)} subscribers
                </span>
              </motion.div>

              <motion.div
                variants={breakdownStep}
                className="flex items-center justify-between rounded-md border border-border bg-background px-5 py-3.5 text-body-sm"
              >
                <span className="text-muted">≈10% engaged portion</span>
                <span className="font-medium text-green-deep">
                  {formatNumber(displayEngaged)} subscribers
                </span>
              </motion.div>

              <motion.div
                variants={breakdownStep}
                className="flex items-center justify-between rounded-md border border-border bg-background px-5 py-3.5 text-body-sm"
              >
                <span className="text-muted">× average product price</span>
                <span className="font-medium text-green-deep">
                  {formatCurrency(avgPrice)}
                </span>
              </motion.div>

              <motion.div
                variants={breakdownStep}
                className="flex items-center justify-between rounded-md border-2 border-amber bg-amber-soft px-5 py-3.5 text-body-sm"
              >
                <span className="font-medium text-green-deep">
                  = Estimated recoverable revenue
                </span>
                <span className="font-display text-heading-md text-green-deep">
                  {formatCurrency(displayRevenue)}
                </span>
              </motion.div>
            </motion.div>

            {hasEnteredValues && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 flex justify-center"
              >
                <motion.div
                  whileHover={{ y: -2, boxShadow: "0 10px 24px -8px rgba(227,160,56,0.55)" }}
                  whileTap={{ y: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href="/#lead-form"
                    className="inline-flex items-center justify-center rounded-md bg-amber px-8 py-4 text-body-md font-semibold text-green-deep shadow-sm"
                  >
                    Let&apos;s make this real — schedule a call
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
