import Link from "next/link";
import LeafMark from "./LeafMark";
import Wordmark from "./Wordmark";

type LogoProps = {
  /** Size of the leaf mark in px; the wordmark scales to match. */
  size?: number;
  inverse?: boolean;
  showTagline?: boolean;
  /** Overrides Wordmark's default tagline text (e.g. "Since 2026" for brand moments). */
  tagline?: string;
  href?: string | null;
  className?: string;
};

export default function Logo({
  size = 40,
  inverse = false,
  showTagline = false,
  tagline,
  href = "/",
  className,
}: LogoProps) {
  const textClassName = size >= 64 ? "text-display-sm" : "text-heading-md";

  const content = (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <LeafMark size={size} />
      <Wordmark
        textClassName={textClassName}
        inverse={inverse}
        showTagline={showTagline}
        {...(tagline ? { tagline } : {})}
      />
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center" aria-label="Remintlist home">
      {content}
    </Link>
  );
}
