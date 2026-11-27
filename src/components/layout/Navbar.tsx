"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <div className="bg-lime px-4 py-1.5 text-center text-xs font-medium text-ink">
        {siteConfig.disclosureShort}
      </div>
      <nav className="mx-auto flex max-w-page items-center justify-between px-6 py-3">
        <Link href="/" className="font-display text-xl font-bold tracking-tight">
          Remint<span className="text-lime">list</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {siteConfig.navLinks.map((l) => {
            const active = pathname === l.href || pathname === `${l.href}/`;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`text-sm font-medium transition-colors hover:text-lime ${
                    active ? "text-lime" : "text-muted"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/quiz"
          className="hidden rounded-lg bg-lime px-4 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 md:inline-block"
        >
          Take the quiz
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-line md:hidden"
        >
          <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-ink px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {siteConfig.navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-fg"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/quiz"
                onClick={() => setOpen(false)}
                className="inline-block rounded-lg bg-lime px-4 py-2 text-sm font-semibold text-ink"
              >
                Take the quiz
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
