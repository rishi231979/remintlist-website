import Link from "next/link";
import HeroVisual from "@/components/HeroVisual";
import Pipeline from "@/components/Pipeline";
import TrackedLink from "@/components/TrackedLink";
import { site } from "@/lib/siteConfig";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="mx-auto grid max-w-page items-center gap-4 px-6 pb-8 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pb-0 lg:pt-10">
          <div className="relative z-10 py-6 lg:py-24">
            <h1 className="font-display text-[clamp(3.4rem,8vw,6.6rem)] font-bold leading-[0.92]">
              Qualified leads. <span className="text-mint">Closed deals.</span>
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-white/75">
              Remintlist is a sales and lead generation partner for B2B companies. We find the buyers, start the
              conversation and qualify them. You choose how you pay.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <TrackedLink
                event="partner_cta_clicked"
                placement="home_hero"
                href="/partner"
                className="rounded-full bg-mint px-7 py-3.5 font-semibold text-ink"
              >
                Book a partner call
              </TrackedLink>
              <Link
                href="/pricing"
                className="rounded-full border border-white/35 px-7 py-3.5 font-semibold text-white hover:border-mint"
              >
                See how pricing works
              </Link>
            </div>
          </div>
          <div className="relative h-[360px] sm:h-[460px] lg:h-[640px]">
            <HeroVisual />
          </div>
        </div>
      </section>

      <section className="on-paper mx-auto max-w-page px-6 py-24">
        <h2 className="max-w-3xl font-display text-5xl font-bold leading-[0.98] md:text-6xl">
          We sell your product the way a good salesperson would, one conversation at a time.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">
          Most outreach gets ignored because it is sent to everyone and means nothing to anyone. We pick the companies
          that fit, write to the person who decides, and only pass on the ones worth your team&apos;s time.
        </p>
        <div className="mt-16">
          <Pipeline />
        </div>
      </section>

      <section className="on-paper border-y border-line bg-white">
        <div className="mx-auto grid max-w-page gap-10 px-6 py-20 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-display text-5xl font-bold leading-[0.98]">Pay the way that suits your business.</h2>
            <Link href="/pricing" className="mt-6 inline-block font-semibold underline decoration-mint decoration-4 underline-offset-4">
              How we price
            </Link>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {[
              ["Per lead", "Pay for each qualified lead we deliver."],
              ["Per closing commission", "Pay a commission only when a deal closes."],
              ["Monthly retainer", "A fixed monthly fee for a defined project, on a minimum 3 month contract."],
            ].map(([t, d]) => (
              <li key={t} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-8">
                <span className="w-56 shrink-0 font-display text-3xl font-bold">{t}</span>
                <span className="text-slate">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-paper mx-auto max-w-page px-6 py-24">
        <div className="grid items-center gap-10 rounded-3xl bg-ink p-8 text-white md:grid-cols-[1.3fr_1fr] md:p-14">
          <div>
            <h2 className="font-display text-5xl font-bold leading-[0.98] md:text-6xl">Deel is our current partner.</h2>
            <p className="mt-5 max-w-lg text-white/75">
              We refer businesses to Deel through email and LinkedIn outreach. If you sign up with Deel through us,
              we give you {site.cashback} cashback.
            </p>
          </div>
          <div className="md:text-right">
            <Link href="/deel" className="inline-block rounded-full bg-mint px-7 py-3.5 font-semibold text-ink">
              See the Deel partnership
            </Link>
          </div>
        </div>
      </section>

      <section className="on-paper mx-auto max-w-page px-6 pb-28">
        <h2 className="max-w-2xl font-display text-5xl font-bold leading-[0.98] md:text-6xl">
          Selling a B2B product and want more qualified conversations?
        </h2>
        <div className="mt-8 flex flex-wrap gap-4">
          <TrackedLink
            event="partner_cta_clicked"
            placement="home_bottom"
            href="/partner"
            className="rounded-full bg-ink px-7 py-3.5 font-semibold text-white"
          >
            Partner with us
          </TrackedLink>
          <TrackedLink
            event="email_link_clicked"
            placement="home_bottom"
            href={`mailto:${site.email}`}
            className="rounded-full border border-ink/30 px-7 py-3.5 font-semibold hover:border-ink"
          >
            Email {site.email}
          </TrackedLink>
        </div>
      </section>
    </>
  );
}
