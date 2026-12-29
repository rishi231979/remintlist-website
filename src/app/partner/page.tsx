import type { Metadata } from "next";
import PartnerForm from "@/components/PartnerForm";
import TrackedLink from "@/components/TrackedLink";
import { site } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Partner with Remintlist",
  description: "Tell us about your B2B product, or book a 30 minute call, to start working with Remintlist.",
};

export default function Partner() {
  return (
    <div className="on-paper mx-auto grid max-w-page gap-14 px-6 py-20 lg:grid-cols-[1fr_1.1fr] lg:py-28">
      <div>
        <h1 className="font-display text-6xl font-bold leading-[0.95] md:text-7xl">
          Let&apos;s talk about selling your product.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-slate">
          Tell us what you sell and how you would like to pay, and we&apos;ll reply with how we would approach it. Prefer
          to talk now? Book 30 minutes with us.
        </p>
        <TrackedLink
          event="booking_link_clicked"
          placement="partner_page"
          href={site.calendar}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full bg-mint px-7 py-3.5 font-semibold text-ink"
        >
          Book a 30 minute call
        </TrackedLink>
        <dl className="mt-14 space-y-6 border-t border-line pt-8">
          <div>
            <dt className="font-display text-2xl font-bold">What happens next</dt>
            <dd className="mt-1 max-w-sm text-slate">
              We&apos;ll get on a call with you to understand your business and work out how we can help.
            </dd>
          </div>
          <div>
            <dt className="font-display text-2xl font-bold">What we need to know</dt>
            <dd className="mt-1 max-w-sm text-slate">
              Your company, where you sell, and how you&apos;d prefer to pay (per lead, per closed deal or monthly). If you can, also share your customer lifetime value (LTV), the total revenue a typical customer brings you over their time with you.
            </dd>
          </div>
        </dl>
      </div>
      <PartnerForm />
    </div>
  );
}
