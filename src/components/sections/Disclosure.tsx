import { siteConfig } from "@/lib/siteConfig";

export default function Disclosure() {
  return (
    <aside
      aria-label="Affiliate disclosure"
      className="rounded-2xl border border-lime/40 bg-lime/5 p-6"
    >
      <p className="text-sm font-semibold uppercase tracking-widest text-lime">
        Please read: we are not Deel
      </p>
      <p className="mt-2 text-base text-fg/90">{siteConfig.disclosureLong}</p>
    </aside>
  );
}
