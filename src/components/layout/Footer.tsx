import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-page px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-bold">
              Remint<span className="text-lime">list</span>
            </p>
            <p className="mt-3 text-sm text-muted">
              Independent Deel affiliate. We give you {siteConfig.cashbackAmount}{" "}
              cashback when you sign up through our link.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Pages
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {siteConfig.navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-lime">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-lime">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Affiliate disclosure
            </p>
            <p className="mt-3 text-sm text-muted">{siteConfig.disclosureLong}</p>
          </div>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-xs text-muted">
          &copy; {new Date().getFullYear()} {siteConfig.siteName}. Deel is a
          trademark of its owner and is used here only to identify the product
          we refer.
        </p>
      </div>
    </footer>
  );
}
