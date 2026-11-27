import { siteConfig } from "@/lib/siteConfig";

export default function AffiliateButton({
  label = `Go to Deel and get ${siteConfig.cashbackAmount} cashback`,
  variant = "primary",
}: {
  label?: string;
  variant?: "primary" | "ghost";
}) {
  const styles =
    variant === "primary"
      ? "bg-lime text-ink hover:-translate-y-0.5"
      : "border border-line text-fg hover:border-lime hover:text-lime";
  return (
    <a
      href={siteConfig.affiliateUrl}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={`inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-base font-semibold transition-all whitespace-nowrap ${styles}`}
    >
      {label}
    </a>
  );
}
