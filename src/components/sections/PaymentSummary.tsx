"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  getTierById,
  effectiveMonthlyPrice,
  DISCOUNTS,
  isBillingPeriod,
  type BillingPeriod,
} from "@/lib/pricing";
import { formatCurrency } from "@/lib/format";
import PayPalButtonPlaceholder from "@/components/ui/PayPalButtonPlaceholder";

const PERIOD_LABEL: Record<BillingPeriod, string> = {
  monthly: "Monthly",
  quarterly: "Quarterly",
  yearly: "Yearly",
};

const SAVINGS_LABEL: Record<BillingPeriod, string> = {
  monthly: "",
  quarterly: "quarterly",
  yearly: "annual",
};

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

function NoPlanSelected() {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={container}
      className="mx-auto max-w-lg py-20 text-center"
    >
      <motion.h1
        variants={item}
        className="font-display text-display-sm text-green-deep"
      >
        No plan selected yet
      </motion.h1>
      <motion.p variants={item} className="mt-4 text-body-lg text-muted">
        Head back to pricing to pick the plan that fits your list, and
        we&apos;ll bring you right back here to review it.
      </motion.p>
      <motion.div variants={item} className="mt-8">
        <Link
          href="/pricing"
          className="inline-flex items-center justify-center rounded-md bg-amber px-7 py-3.5 text-body-md font-semibold text-green-deep shadow-sm transition-colors duration-fast"
        >
          View Pricing
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default function PaymentSummary() {
  const searchParams = useSearchParams();
  const planId = searchParams.get("plan");
  const periodParam = searchParams.get("period");

  const tier = getTierById(planId);
  const period: BillingPeriod = isBillingPeriod(periodParam)
    ? periodParam
    : "monthly";

  if (!tier) {
    return (
      <section className="bg-background pb-section-y-lg pt-36 md:pt-44">
        <div className="mx-auto max-w-container-md px-6 md:px-10">
          <NoPlanSelected />
        </div>
      </section>
    );
  }

  const price = effectiveMonthlyPrice(tier.basePriceMonthly, period);
  const discount = DISCOUNTS[period];

  return (
    <section className="bg-background pb-section-y-lg pt-36 md:pt-44">
      <div className="mx-auto max-w-container-lg px-6 md:px-10">
        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="max-w-2xl"
        >
          <motion.span
            variants={item}
            className="text-body-xs font-semibold uppercase tracking-[0.2em] text-amber-text"
          >
            Order Summary
          </motion.span>
          <motion.h1
            variants={item}
            className="mt-4 font-display text-display-sm text-green-deep md:text-display-md"
          >
            Review your order
          </motion.h1>
          <motion.p variants={item} className="mt-4 text-body-lg text-muted">
            You&apos;re one step from a managed revenue channel for your
            list. Here&apos;s what you selected.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]"
        >
          {/* Left column: order details + future billing details */}
          <motion.div variants={item} className="flex flex-col gap-8">
            <div className="rounded-xl border border-border bg-background-alt p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-heading-lg text-green-deep">
                    {tier.name}
                  </h2>
                  <p className="mt-1 text-body-sm text-muted">
                    For lists of {tier.listSizeRange}
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-display text-display-sm text-green-deep">
                    {formatCurrency(price)}
                  </div>
                  <div className="text-body-xs text-muted">per month</div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-body-sm">
                <span className="text-muted">Billing period</span>
                <span className="font-medium text-green-deep">
                  {PERIOD_LABEL[period]}
                </span>
              </div>

              {discount > 0 && (
                <div className="mt-4 rounded-md bg-amber-soft px-4 py-3 text-body-sm font-medium text-green-deep">
                  You&apos;re saving {discount}% with {SAVINGS_LABEL[period]}{" "}
                  billing.
                </div>
              )}
            </div>

            <div className="rounded-xl border border-border bg-background-alt p-8 opacity-70">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-heading-md text-green-deep">
                  Billing details
                </h3>
                <span className="rounded-full bg-cream-alt px-3 py-1 text-body-xs font-semibold uppercase tracking-wide text-muted">
                  Coming soon
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-4">
                <label className="block">
                  <span className="text-body-sm font-medium text-green-deep">
                    Billing email
                  </span>
                  <input
                    type="email"
                    disabled
                    placeholder="you@company.com"
                    className="mt-2 w-full cursor-not-allowed rounded-md border border-border bg-cream-alt px-4 py-3 text-body-md text-muted"
                  />
                </label>
                <label className="block">
                  <span className="text-body-sm font-medium text-green-deep">
                    Company name
                  </span>
                  <input
                    type="text"
                    disabled
                    placeholder="Acme Inc."
                    className="mt-2 w-full cursor-not-allowed rounded-md border border-border bg-cream-alt px-4 py-3 text-body-md text-muted"
                  />
                </label>
              </div>
            </div>
          </motion.div>

          {/* Right column: payment */}
          <motion.div variants={item}>
            <div className="sticky top-28 rounded-xl border-2 border-amber/30 bg-background p-8 shadow-xl">
              <span className="text-body-sm text-muted">Amount due</span>
              <div className="mt-1 font-display text-display-sm text-green-deep">
                {formatCurrency(price)}
                <span className="text-body-sm font-sans text-muted">/mo</span>
              </div>

              <div className="mt-6">
                <PayPalButtonPlaceholder amount={price} planId={tier.id} />
              </div>

              <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-border" />
                <span className="text-body-xs text-muted">or</span>
                <span className="h-px flex-1 bg-border" />
              </div>

              <Link
                href="/#lead-form"
                className="flex items-center justify-center rounded-md border border-border px-6 py-3.5 text-body-md font-medium text-green-deep transition-colors duration-fast hover:border-green-mid hover:text-green-mid"
              >
                Prefer to talk first? Book a call instead
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
