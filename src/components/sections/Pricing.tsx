"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import BillingToggle from "./BillingToggle";
import PricingCard from "./PricingCard";
import {
  TIERS,
  DISCOUNTS,
  effectiveMonthlyPrice,
  type BillingPeriod,
} from "@/lib/pricing";

/**
 * Headline options:
 * 1. "Simple, list-size-based pricing."
 * 2. "Pricing that scales with your list, not your headcount."
 *
 * Using #2 — more specific to how Remintlist actually prices (by list size)
 * and implicitly contrasts with typical per-seat agency/tool pricing.
 */
const HEADLINE = "Pricing that scales with your list, not your headcount.";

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

export default function Pricing() {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");

  return (
    <section className="bg-background pb-section-y-lg pt-36 md:pt-44">
      <div className="mx-auto max-w-container-xl px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={container}
          className="flex flex-col items-center text-center"
        >
          <motion.div variants={item} className="max-w-2xl">
            <h1 className="font-display text-display-md text-green-deep md:text-display-lg">
              {HEADLINE}
            </h1>
            <p className="mt-4 text-body-lg text-muted">
              One flat monthly rate based on the size of your list — no
              setup fees, no per-campaign charges, no surprises.
            </p>
          </motion.div>

          <motion.div variants={item} className="mt-10">
            <BillingToggle value={period} onChange={setPeriod} />
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
          className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {TIERS.map((tier) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              period={period}
              effectivePrice={effectiveMonthlyPrice(tier.basePriceMonthly, period)}
              discountPercent={DISCOUNTS[period]}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
