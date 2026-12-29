import type { Metadata } from "next";
import TrackedLink from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Remintlist prices in one of three ways: per lead, per closing commission, or a monthly retainer.",
};

const models = [
  {
    name: "Per lead",
    what: "You pay for each qualified lead we deliver. Before we start, we agree in writing what counts as qualified.",
    fit: "Suits products with a clear buyer profile where your own team runs the sales conversation.",
  },
  {
    name: "Per closing commission",
    what: "We sell on your behalf and earn a commission on every deal that closes. If nothing closes, you pay nothing.",
    fit: "Suits companies that want to pay only when revenue arrives.",
  },
  {
    name: "Monthly retainer",
    what: "A fixed monthly fee for a defined project, such as a campaign in one market. Retainers run on a minimum 3 month contract.",
    fit: "Suits ongoing outreach with a set scope and a steady need for pipeline.",
  },
];

export default function Pricing() {
  return (
    <div className="on-paper mx-auto max-w-page px-6 py-20 lg:py-28">
      <h1 className="max-w-3xl font-display text-6xl font-bold leading-[0.95] md:text-7xl">
        Three ways to pay. You pick the one that fits.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">
        We don&apos;t publish a price list because every product, market and sales cycle is different. We price each
        partnership after a conversation, using one of these structures.
      </p>

      <ol className="mt-16 border-t border-ink">
        {models.map((m) => (
          <li key={m.name} className="grid gap-4 border-b border-line py-10 md:grid-cols-[1fr_1.3fr_1fr] md:gap-10">
            <h2 className="font-display text-5xl font-bold leading-none">{m.name}</h2>
            <p className="text-lg leading-relaxed">{m.what}</p>
            <p className="text-slate">{m.fit}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 flex flex-col items-start gap-6 rounded-3xl bg-ink p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
        <p className="max-w-lg font-display text-4xl font-bold leading-[1.02]">
          Not sure which fits? Tell us what you sell and we&apos;ll recommend one.
        </p>
        <TrackedLink
          event="partner_cta_clicked"
          placement="pricing_bottom"
          href="/partner"
          className="rounded-full bg-mint px-7 py-3.5 font-semibold text-ink"
        >
          Partner with us
        </TrackedLink>
      </div>
    </div>
  );
}
