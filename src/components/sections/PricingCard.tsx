"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useAnimatedNumber } from "@/lib/useAnimatedNumber";
import { formatCurrency } from "@/lib/format";
import type { BillingPeriod, PricingTier } from "@/lib/pricing";

const CADENCE_LABEL: Record<BillingPeriod, string> = {
  monthly: "billed monthly",
  quarterly: "billed quarterly",
  yearly: "billed yearly",
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

type PricingCardProps = {
  tier: PricingTier;
  period: BillingPeriod;
  effectivePrice: number;
  discountPercent: number;
};

export default function PricingCard({
  tier,
  period,
  effectivePrice,
  discountPercent,
}: PricingCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const displayPrice = useAnimatedNumber(effectivePrice, Boolean(prefersReducedMotion));

  return (
    <motion.div
      variants={item}
      className={`relative flex flex-col rounded-xl border bg-background p-8 ${
        tier.highlighted
          ? "border-2 border-amber shadow-xl md:-translate-y-3"
          : "border-border shadow-sm"
      }`}
    >
      {tier.highlighted && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-amber px-4 py-1 text-body-xs font-semibold uppercase tracking-wide text-green-deep shadow-sm">
          Most Popular
        </span>
      )}

      <h2 className="font-display text-heading-lg text-green-deep">
        {tier.name}
      </h2>
      <p className="mt-2 text-body-sm text-muted">
        For lists of {tier.listSizeRange}
      </p>

      <div className="mt-6 flex items-baseline gap-2">
        <span className="font-display text-display-sm text-green-deep">
          {formatCurrency(displayPrice)}
        </span>
        <span className="text-body-sm text-muted">/mo</span>
        {discountPercent > 0 && (
          <span className="ml-1 rounded-full bg-amber-soft px-2.5 py-1 text-body-xs font-semibold text-green-deep">
            Save {discountPercent}%
          </span>
        )}
      </div>
      <span className="mt-1 text-body-xs text-muted">
        {CADENCE_LABEL[period]}
      </span>

      <ul className="mt-8 flex flex-1 flex-col gap-3">
        {tier.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3">
            <svg
              width={16}
              height={16}
              viewBox="0 0 16 16"
              className="mt-1 shrink-0"
              aria-hidden="true"
            >
              <circle cx={8} cy={8} r={8} fill="var(--green-light)" />
              <path
                d="M4.5,8.2 L6.8,10.5 L11.5,5.5"
                fill="none"
                stroke="var(--green-deep)"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-body-sm text-muted">{bullet}</span>
          </li>
        ))}
      </ul>

      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ y: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8"
      >
        <Link
          href={`/payment?plan=${tier.id}&period=${period}`}
          className={`flex items-center justify-center rounded-md px-6 py-3.5 text-body-md font-semibold shadow-sm transition-colors duration-fast ${
            tier.highlighted
              ? "bg-amber text-green-deep"
              : "border border-border text-green-deep hover:border-green-mid"
          }`}
        >
          Choose {tier.name}
        </Link>
      </motion.div>
    </motion.div>
  );
}
