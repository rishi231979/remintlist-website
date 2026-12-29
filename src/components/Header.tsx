"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import TrackedLink from "./TrackedLink";
import { site } from "@/lib/siteConfig";

export default function Header() {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? path === "/" : path.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-page items-center justify-between px-6 py-4">
        <Link href="/" aria-label="Remintlist home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {site.nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`text-[15px] font-medium transition-colors hover:text-mint ${
                isActive(l.href) ? "text-mint" : "text-white/75"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <TrackedLink
          event="partner_cta_clicked"
          placement="header"
          href="/partner"
          className="hidden rounded-full bg-mint px-5 py-2.5 text-[15px] font-semibold text-ink lg:inline-block"
        >
          Book a call
        </TrackedLink>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white lg:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-white/10 bg-ink px-6 py-5 lg:hidden">
          <ul className="flex flex-col gap-4">
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-lg font-medium text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
