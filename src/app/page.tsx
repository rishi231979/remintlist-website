import Link from "next/link";
import AffiliateButton from "@/components/sections/AffiliateButton";
import Disclosure from "@/components/sections/Disclosure";
import HeroBackground from "@/components/3d/HeroBackground";
import Steps from "@/components/sections/Steps";
import ContactForm from "@/components/sections/ContactForm";
import { products } from "@/lib/quiz";
import { siteConfig } from "@/lib/siteConfig";

const featured = ["contractors", "eor", "payroll"] as const;

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="glow-violet absolute inset-0" />
        <div className="relative mx-auto grid max-w-page items-center gap-6 px-6 pb-20 pt-14 md:grid-cols-2 md:pt-16">
          <div className="text-center md:text-left">
            <p className="inline-block rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-muted">
              Independent Deel affiliate, not Deel
            </p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl">
              Sign up with Deel through us.{" "}
              <span className="text-lime">Get {siteConfig.cashbackAmount} back.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted text-balance md:max-w-lg">
              A flat {siteConfig.cashbackAmount} cashback after you sign up with Deel
              through our link and make your first payment. Not sure which Deel
              product you need? Answer five quick questions first.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 md:items-start xl:flex-row">
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center rounded-xl bg-lime px-7 py-4 text-base font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                Find my Deel product (1 min)
              </Link>
              <AffiliateButton
                variant="ghost"
                label="Skip to Deel with my cashback"
              />
            </div>
          </div>
          <div className="relative hidden h-[520px] md:block">
            <HeroBackground />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-page px-6 pb-20">
        <Disclosure />
      </section>

      <section className="mx-auto max-w-page px-6 pb-24">
        <h2 className="font-display text-3xl font-bold md:text-5xl">
          Why go through us?
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-surface p-7">
            <p className="font-display text-5xl font-bold text-lime">
              {siteConfig.cashbackAmount}
            </p>
            <h3 className="mt-3 font-display text-xl font-semibold">
              Flat cashback, no tiers
            </h3>
            <p className="mt-2 text-muted">
              The amount is the same whichever Deel product you buy.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-7">
            <p className="font-display text-5xl font-bold text-lime">
              {siteConfig.payoutDelayDays}
            </p>
            <h3 className="mt-3 font-display text-xl font-semibold">
              Days after your first payment
            </h3>
            <p className="mt-2 text-muted">
              We transfer the cashback to your company&apos;s bank account.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-7">
            <p className="font-display text-5xl font-bold text-lime">$0</p>
            <h3 className="mt-3 font-display text-xl font-semibold">
              Extra cost to you
            </h3>
            <p className="mt-2 text-muted">
              Using our link doesn&apos;t change what you pay Deel. The cashback
              comes out of our commission.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/50 py-24">
        <div className="mx-auto max-w-page px-6">
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            How you earn the {siteConfig.cashbackAmount}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Every step has to happen for the cashback to apply.{" "}
            <Link href="/how-it-works" className="text-lime underline">
              Full terms and FAQ
            </Link>
          </p>
          <div className="mt-10">
            <Steps />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-page px-6 py-24">
        <h2 className="font-display text-3xl font-bold md:text-5xl">
          Which Deel product fits you?
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Deel has several products. These are the three most businesses start
          with. The quiz will point you to the right one.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {featured.map((id) => (
            <div key={id} className="rounded-2xl border border-line bg-surface p-7">
              <h3 className="font-display text-xl font-semibold">
                {products[id].name}
              </h3>
              <p className="mt-3 text-muted">{products[id].summary}</p>
              <p className="mt-4 text-sm text-fg/80">
                <span className="font-semibold text-lime">Best for: </span>
                {products[id].bestFor}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/quiz"
            className="inline-flex rounded-xl bg-lime px-7 py-4 text-base font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Take the quiz
          </Link>
        </div>
      </section>

      <section id="contact" className="border-t border-line bg-surface/50 py-24">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            Questions? Ask us.
          </h2>
          <p className="mt-3 text-muted">
            Ask about the cashback, or tell us what you&apos;re trying to do and
            we&apos;ll point you the right way.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
