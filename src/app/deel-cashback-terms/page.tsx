import type { Metadata } from "next";
import TrackedLink from "@/components/TrackedLink";
import { cashbackSteps, site } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Deel cashback terms",
  description: "The terms of Remintlist's $500 cashback for businesses that sign up with Deel through our link.",
};

export default function Terms() {
  return (
    <div className="on-paper mx-auto max-w-3xl px-6 py-20 lg:py-28">
      <h1 className="font-display text-6xl font-bold leading-[0.95] md:text-7xl">Deel cashback terms</h1>
      <p className="mt-6 rounded-xl border border-line bg-white p-4 text-sm text-slate">
        Draft. The full terms will be written and published here. Until then, this page summarises the offer.
      </p>

      <h2 className="mt-12 font-display text-4xl font-bold">The offer</h2>
      <p className="mt-3 text-lg leading-relaxed">
        Remintlist gives a flat {site.cashback} cashback to a business that signs up with Deel through our link and
        completes every step below. The cashback is Remintlist&apos;s own offer. Deel does not provide it and is not
        responsible for it.
      </p>

      <h2 className="mt-12 font-display text-4xl font-bold">What has to happen</h2>
      <ol className="mt-4 list-decimal space-y-2 pl-6 text-lg">
        {cashbackSteps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>

      <h2 className="mt-12 font-display text-4xl font-bold">Who we are</h2>
      <p className="mt-3 text-lg leading-relaxed">{site.disclosure}</p>

      <h2 className="mt-12 font-display text-4xl font-bold">Questions</h2>
      <p className="mt-3 text-lg">
        Email{" "}
        <TrackedLink
          event="email_link_clicked"
          placement="cashback_terms"
          href={`mailto:${site.email}`}
          className="font-semibold underline decoration-mint decoration-4 underline-offset-4"
        >
          {site.email}
        </TrackedLink>{" "}
        before you start signing up, especially if you have already begun with Deel through another route.
      </p>
    </div>
  );
}
