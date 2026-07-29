"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLenis, scrollToId } from "@/components/layout/SmoothScrollProvider";
import { useAnimatedNumber } from "@/lib/useAnimatedNumber";
import { formatCurrency } from "@/lib/format";
import { calculateRevenue } from "@/lib/calculateRevenue";

export default function CalculatorTeaser() {
  const lenis = useLenis();
  const prefersReducedMotion = useReducedMotion();
  const [listSize, setListSize] = useState(5000);
  const [avgPrice, setAvgPrice] = useState(50);

  const target = useMemo(
    () => calculateRevenue({ listSize, avgPrice }).estimatedRevenue,
    [listSize, avgPrice]
  );

  const display = useAnimatedNumber(target, Boolean(prefersReducedMotion));

  return (
    <section className="bg-background-alt py-section-y-lg">
      <div className="mx-auto max-w-container-lg px-6 md:px-10">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-body-xs font-semibold uppercase tracking-[0.2em] text-amber-text">
            Quick Estimate
          </span>
          <h2 className="mt-4 font-display text-display-sm text-green-deep md:text-display-md">
            What could your list be worth?
          </h2>
        </div>

        <div className="relative mx-auto mt-12 max-w-2xl overflow-hidden rounded-xl border-2 border-amber/30 bg-background p-8 shadow-xl md:p-10">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-amber" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="text-body-sm font-medium text-green-deep">
                Email list size
              </span>
              <input
                type="number"
                min={0}
                step={100}
                value={listSize}
                onChange={(e) => setListSize(Number(e.target.value))}
                className="mt-2 w-full rounded-md border border-border bg-background px-4 py-3 text-body-md text-green-deep transition-colors duration-fast focus:border-green-mid"
              />
            </label>

            <label className="block">
              <span className="text-body-sm font-medium text-green-deep">
                Average product price
              </span>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body-md text-muted">
                  $
                </span>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={avgPrice}
                  onChange={(e) => setAvgPrice(Number(e.target.value))}
                  className="w-full rounded-md border border-border bg-background py-3 pl-8 pr-4 text-body-md text-green-deep transition-colors duration-fast focus:border-green-mid"
                />
              </div>
            </label>
          </div>

          <div className="mt-8 rounded-lg bg-cream-alt px-6 py-8 text-center">
            <span className="text-body-sm text-muted">
              Estimated recoverable revenue
            </span>
            <motion.div className="mt-2 font-display text-display-md text-green-deep">
              {formatCurrency(display)}
            </motion.div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <motion.button
              type="button"
              onClick={() => scrollToId(lenis, "lead-form")}
              whileHover={{ y: -2, boxShadow: "0 10px 24px -8px rgba(227,160,56,0.55)" }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center justify-center rounded-md bg-amber px-7 py-3.5 text-body-md font-semibold text-green-deep shadow-sm"
            >
              Want to see how we&apos;d get you there? Book a call
            </motion.button>

            <Link
              href="/calculator"
              className="text-body-sm text-muted underline-offset-4 transition-colors duration-fast hover:text-green-mid hover:underline"
            >
              Want a more detailed breakdown? Try the full calculator →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
