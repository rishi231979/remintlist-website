import type { Metadata } from "next";
import { Suspense } from "react";
import PaymentSummary from "@/components/sections/PaymentSummary";

export const metadata: Metadata = {
  title: "Order Summary",
  description:
    "Review your selected Remintlist plan and billing period before completing setup.",
  // Order summaries are personal to the visitor's selection — keep out of search results.
  robots: { index: false, follow: true },
};

export default function PaymentPage() {
  return (
    <main>
      {/* useSearchParams requires a Suspense boundary in the App Router */}
      <Suspense fallback={null}>
        <PaymentSummary />
      </Suspense>
    </main>
  );
}
