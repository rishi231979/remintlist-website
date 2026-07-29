"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import Logo from "@/components/brand/Logo";
import HowItWorksTimeline from "./HowItWorksTimeline";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  return (
    <>
      {/* Story header */}
      <section className="bg-background pb-section-y-lg pt-36 md:pt-44">
        <div className="mx-auto max-w-container-md px-6 md:px-10">
          <motion.div
            initial="hidden"
            animate="show"
            variants={container}
            className="mx-auto max-w-2xl text-center"
          >
            <motion.span
              variants={item}
              className="text-body-xs font-semibold uppercase tracking-[0.2em] text-amber-text"
            >
              Our Story
            </motion.span>
            <motion.h1
              variants={item}
              className="mt-4 font-display text-display-md text-green-deep md:text-display-lg"
            >
              Founded in 2026 on a simple belief: your email list is already
              a revenue channel.
            </motion.h1>
            <motion.p variants={item} className="mt-6 text-body-lg text-muted">
              Most companies collect email addresses for years and then let
              them sit — a newsletter here, a promo there, mostly ignored.
              We started Remintlist because we saw that same list, sitting
              quietly, as exactly the kind of asset most businesses already
              have and most businesses under-use.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-background-alt py-section-y-lg">
        <div className="mx-auto max-w-container-lg px-6 md:px-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={container}
            className="mx-auto max-w-xl text-center"
          >
            <motion.span
              variants={item}
              className="text-body-xs font-semibold uppercase tracking-[0.2em] text-amber-text"
            >
              How It Works
            </motion.span>
            <motion.h2
              variants={item}
              className="mt-4 font-display text-display-sm text-green-deep md:text-display-md"
            >
              From quiet list to managed revenue.
            </motion.h2>
          </motion.div>

          <div className="mt-16">
            <HowItWorksTimeline />
          </div>
        </div>
      </section>

      {/* Narrative USP reuse */}
      <section className="bg-background py-section-y-lg">
        <div className="mx-auto max-w-container-md px-6 md:px-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={container}
          >
            <motion.span
              variants={item}
              className="text-body-xs font-semibold uppercase tracking-[0.2em] text-amber-text"
            >
              The Difference
            </motion.span>
            <motion.h2
              variants={item}
              className="mt-4 font-display text-display-sm text-green-deep md:text-display-md"
            >
              What we actually bring to the table.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={container}
            className="mt-12 flex flex-col gap-12"
          >
            <motion.div variants={item}>
              <h3 className="font-display text-heading-lg text-green-deep">
                Software built for one job
              </h3>
              <p className="mt-4 text-body-lg text-muted">
                We didn&apos;t want to run campaigns on the same off-the-shelf
                tools as everyone else, so early on we built our own. Our
                software exists for one reason — turning a list that&apos;s
                gone quiet back into a channel worth watching. It&apos;s not
                a side project bolted onto a bigger platform; it&apos;s the
                only thing our software is built to do.
              </p>
            </motion.div>

            <motion.div variants={item}>
              <h3 className="font-display text-heading-lg text-green-deep">
                A history of what actually works
              </h3>
              <p className="mt-4 text-body-lg text-muted">
                Every email we send adds to a growing body of evidence about
                what actually gets read, clicked, and bought. We&apos;ve run
                that experiment enough times to know which patterns tend to
                convert — and we bring that history to your list from day
                one, instead of starting from zero.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Big brand moment */}
      <section className="bg-green-deep py-section-y-lg">
        <div className="mx-auto max-w-container-md px-6 text-center md:px-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <Logo size={96} inverse showTagline tagline="Since 2026" href={null} />
            <p className="mt-8 max-w-md text-body-lg text-background/75">
              A small, focused team turning dormant lists into dependable
              revenue — one campaign at a time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-background py-section-y-lg">
        <div className="mx-auto max-w-container-md px-6 text-center md:px-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={container}
          >
            <motion.h2
              variants={item}
              className="font-display text-display-sm text-green-deep md:text-display-md"
            >
              See if your list qualifies.
            </motion.h2>
            <motion.p variants={item} className="mx-auto mt-4 max-w-md text-body-lg text-muted">
              Pricing is based on list size — take a look and find the tier
              that fits.
            </motion.p>
            <motion.div variants={item} className="mt-8">
              <motion.div
                className="inline-block"
                whileHover={{ y: -2, boxShadow: "0 10px 24px -8px rgba(227,160,56,0.55)" }}
                whileTap={{ y: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center rounded-md bg-amber px-8 py-4 text-body-md font-semibold text-green-deep shadow-sm"
                >
                  See Pricing
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
