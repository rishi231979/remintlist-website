import type { Metadata } from "next";
import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import { cashbackSteps, site } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Our partner: Deel",
  description: "Remintlist is an independent Deel partner. Sign up with Deel through us and get $500 cashback.",
};

export default function Deel() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-page px-6 py-20 lg:py-28">
          <h1 className="max-w-4xl font-display text-6xl font-bold leading-[0.95] md:text-8xl">
            Deel is our partner. Sign up through us and get <span className="text-mint">{site.cashback} back.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
            Deel provides software for hiring, paying and managing teams across countries. We refer businesses to Deel
            through email and LinkedIn outreach, as an independent partner.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <TrackedLink
              event="deel_referral_link_clicked"
              placement="deel_hero"
              href={site.deelLink}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="rounded-full bg-mint px-7 py-3.5 font-semibold text-ink"
            >
              Go to Deel and claim the cashback
            </TrackedLink>
            <Link href="/deel-cashback-terms" className="font-semibold underline decoration-mint decoration-4 underline-offset-4">
              Read the cashback terms
            </Link>
          </div>
        </div>
      </section>

      <section className="on-paper mx-auto grid max-w-page gap-14 px-6 py-24 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="font-display text-5xl font-bold leading-[0.98] md:text-6xl">How you get the {site.cashback}.</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">
            Every step has to happen, in this order, and you have to start from our link. We pay the cashback into your
            company&apos;s bank account, never a personal one.
          </p>
        </div>
        <ol className="divide-y divide-line border-y border-line">
          {cashbackSteps.map((s, i) => (
            <li key={s} className="flex items-baseline gap-5 py-5">
              <span className="w-8 font-display text-3xl font-bold text-ink/40">{i + 1}</span>
              <span className="text-lg">{s}</span>
            </li>
          ))}
        </ol>
        <div className="lg:col-span-2">
          <TrackedLink
            event="deel_referral_link_clicked"
            placement="deel_steps"
            href={site.deelLink}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-block rounded-full bg-ink px-7 py-3.5 font-semibold text-white"
          >
            Go to Deel through our link
          </TrackedLink>
        </div>
      </section>

      <section className="on-paper border-t border-line bg-white">
        <div className="mx-auto max-w-page px-6 py-14">
          <p className="max-w-3xl text-[15px] leading-relaxed text-slate">
            <span className="font-semibold text-ink">Please read: we are not Deel.</span> {site.disclosure} Deel is not
            responsible for the cashback.
          </p>
        </div>
      </section>
    </>
  );
}
