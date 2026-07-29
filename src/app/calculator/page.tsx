import type { Metadata } from "next";
import RevenueCalculator from "@/components/sections/RevenueCalculator";

export const metadata: Metadata = {
  title: "Revenue Calculator",
  description:
    "See what your dormant email list could be worth. Enter your list size and average product price for an instant, honest revenue estimate.",
};

export default function CalculatorPage() {
  return (
    <main>
      <RevenueCalculator />
    </main>
  );
}
