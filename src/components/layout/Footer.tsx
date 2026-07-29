"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Logo from "@/components/brand/Logo";
import { siteConfig } from "@/lib/siteConfig";

const CTA_HREF = "/pricing";
// Matches Navbar's CTA label — "Book a Call" is reserved sitewide for CTAs
// that actually reach the lead-capture form (Hero, calculators, /#lead-form
// links); this one goes to /pricing, so it's labeled accordingly.
const CTA_LABEL = "Get Started";

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-green-deep text-background">
      {/* Subtle ambient drift, decorative only */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30">
        <motion.div
          className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-green-mid blur-3xl"
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, 30, -10, 0], y: [0, -20, 10, 0] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 24, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }
          }
        />
        <motion.div
          className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-amber blur-3xl"
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, -25, 15, 0], y: [0, 15, -15, 0] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: 28,
                  repeat: Infinity,
                  ease: [0.65, 0, 0.35, 1],
                  delay: 1,
                }
          }
        />
      </div>

      <div className="relative mx-auto max-w-container-xl px-6 py-section-y-md md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo size={48} inverse showTagline />
            <p className="mt-4 text-body-md text-background/75">
              We turn dormant email lists into a steady, managed revenue
              channel — so your list works for you, not the other way
              around.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-body-xs font-semibold uppercase tracking-[0.2em] text-background/50">
              Explore
            </span>
            <ul className="flex flex-col gap-2">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-md text-background/85 transition-colors duration-fast hover:text-amber"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start gap-4">
            <span className="text-body-xs font-semibold uppercase tracking-[0.2em] text-background/50">
              Ready when you are
            </span>
            <motion.a
              href={CTA_HREF}
              whileHover={{ y: -2, boxShadow: "0 10px 24px -8px rgba(227,160,56,0.55)" }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center rounded-md bg-amber px-6 py-3 text-body-sm font-semibold text-green-deep shadow-sm"
            >
              {CTA_LABEL}
            </motion.a>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-center justify-between gap-4 border-t border-background/15 pt-8 md:flex-row">
          <p className="text-body-xs text-background/55">
            &copy; {year} {siteConfig.siteName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            {siteConfig.socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body-xs text-background/55 transition-colors duration-fast hover:text-amber"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
