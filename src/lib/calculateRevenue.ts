/**
 * Portion of a list assumed to convert/engage — the basis for the
 * "estimated recoverable revenue" figure shown on the landing page
 * teaser and the full calculator page.
 */
export const ENGAGEMENT_RATE = 0.01;

export type RevenueEstimateInputs = {
  listSize: number;
  avgPrice: number;
};

export type RevenueEstimateBreakdown = {
  listSize: number;
  avgPrice: number;
  engagedSubscribers: number;
  estimatedRevenue: number;
};

/** Single source of truth for the revenue estimate formula: (listSize × 0.01) × avgPrice. */
export function calculateRevenue({
  listSize,
  avgPrice,
}: RevenueEstimateInputs): RevenueEstimateBreakdown {
  const size = Number.isFinite(listSize) ? listSize : 0;
  const price = Number.isFinite(avgPrice) ? avgPrice : 0;
  const engagedSubscribers = size * ENGAGEMENT_RATE;

  return {
    listSize: size,
    avgPrice: price,
    engagedSubscribers,
    estimatedRevenue: engagedSubscribers * price,
  };
}
