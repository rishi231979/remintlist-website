import Link from "next/link";
import Logo from "./Logo";
import TrackedLink from "./TrackedLink";
import { site } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="mx-auto grid max-w-page gap-10 px-6 py-16 md:grid-cols-[1.2fr_1fr_1.4fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm">
            A sales and lead generation partner for B2B companies.
          </p>
        </div>
        <div className="text-sm">
          <ul className="space-y-2">
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-mint">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-2">
            <li>
              <TrackedLink
                event="email_link_clicked"
                placement="footer"
                href={`mailto:${site.email}`}
                className="hover:text-mint"
              >
                {site.email}
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                event="linkedin_link_clicked"
                placement="footer"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-mint"
              >
                LinkedIn
              </TrackedLink>
            </li>
            <li>{site.address}</li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">About our links</p>
          <p className="mt-2">{site.disclosure}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        &copy; {new Date().getFullYear()} Remintlist. Deel is a trademark of its owner and is used only to name
        the company we partner with.
      </div>
    </footer>
  );
}
