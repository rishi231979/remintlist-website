export type BillingPeriod = "monthly" | "quarterly" | "yearly";

export type PricingTier = {
  id: string;
  name: string;
  listSizeRange: string;
  basePriceMonthly: number;
  bullets: string[];
  highlighted?: boolean;
};

/**
 * Single source of truth for plan pricing. Both the Pricing page and the
 * Payment/order-summary page read from this file so prices never drift
 * out of sync between the two.
 */

/** Discount off the base monthly price, as a percentage, per billing period. */
export const DISCOUNTS: Record<BillingPeriod, number> = {
  monthly: 0,
  quarterly: 10,
  yearly: 25,
};

export const TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    listSizeRange: "5,000–25,000 subscribers",
    basePriceMonthly: 1500,
    bullets: [
      "Full access to our proprietary software",
      "Campaign strategy built on proven copy patterns",
      "Monthly performance reporting",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    listSizeRange: "25,000–100,000 subscribers",
    basePriceMonthly: 3000,
    bullets: [
      "Full access to our proprietary software",
      "Dedicated strategy built on proven copy patterns",
      "Monthly performance reporting",
      "Priority send scheduling",
    ],
    highlighted: true,
  },
  {
    id: "scale",
    name: "Scale",
    listSizeRange: "100,000+ subscribers",
    basePriceMonthly: 5000,
    bullets: [
      "Full access to our proprietary software",
      "Dedicated strategy built on proven copy patterns",
      "Weekly performance reporting",
      "Priority send scheduling",
      "Dedicated account strategist",
    ],
  },
];

/** Derives the effective monthly price for a period from the base price + discount above. */
export function effectiveMonthlyPrice(
  basePriceMonthly: number,
  period: BillingPeriod
) {
  return basePriceMonthly * (1 - DISCOUNTS[period] / 100);
}

export function getTierById(id: string | null | undefined) {
  return TIERS.find((tier) => tier.id === id);
}

export function isBillingPeriod(value: string | null | undefined): value is BillingPeriod {
  return value === "monthly" || value === "quarterly" || value === "yearly";
}
