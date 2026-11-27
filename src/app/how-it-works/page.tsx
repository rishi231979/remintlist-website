import type { Metadata } from "next";
import AffiliateButton from "@/components/sections/AffiliateButton";
import Disclosure from "@/components/sections/Disclosure";
import Steps from "@/components/sections/Steps";
import { faqs, siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "How the $500 cashback works",
  description:
    "The exact steps and terms for the $500 Remintlist cashback when you sign up with Deel through our link.",
};

export default function HowItWorks() {
  return (
    <div className="mx-auto max-w-page px-6 py-16 md:py-24">
      <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
        How the <span className="text-lime">{siteConfig.cashbackAmount}</span>{" "}
        cashback works
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Here are the exact steps and terms, so nothing is a surprise.
      </p>

      <div className="mt-10">
        <Disclosure />
      </div>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold md:text-3xl">The steps</h2>
        <div className="mt-6">
          <Steps />
        </div>
      </section>

      <section className="mt-16 rounded-2xl border border-line bg-surface p-8">
        <h2 className="font-display text-2xl font-bold">Terms in plain words</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
          <li>The cashback is a flat {siteConfig.cashbackAmount}.</li>
          <li>You must sign up with Deel through our link on this site.</li>
          <li>
            You must do the demo call, buy a Deel product and make your first
            payment to Deel.
          </li>
          <li>
            We pay {siteConfig.payoutDelayDays} days after your first payment to
            Deel.
          </li>
          <li>
            We pay into your company&apos;s bank account, never an
            individual&apos;s personal account.
          </li>
          <li>
            The cashback is offered by Remintlist, not by Deel. Deel is not
            responsible for it.
          </li>
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold md:text-3xl">FAQ</h2>
        <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-surface">
          {faqs.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
                {f.q}
                <span className="text-lime transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-16 flex flex-col gap-4 sm:flex-row">
        <AffiliateButton />
        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex items-center justify-center rounded-xl border border-line px-6 py-3.5 text-base font-semibold hover:border-lime hover:text-lime"
        >
          Email {siteConfig.email}
        </a>
      </div>
    </div>
  );
}
