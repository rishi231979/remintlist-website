import type { Metadata } from "next";
import Pricing from "@/components/sections/Pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "List-size-based pricing for Remintlist's managed email revenue service. Choose Monthly, Quarterly, or Yearly billing and see savings instantly.",
};

export default function PricingPage() {
  return (
    <main>
      <Pricing />
    </main>
  );
}
