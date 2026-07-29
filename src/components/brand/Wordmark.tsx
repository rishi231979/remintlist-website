type WordmarkProps = {
  /** Text size for the wordmark itself (Tailwind font-size class). */
  textClassName?: string;
  /** Use the light/cream ink for dark backgrounds (e.g. the footer). */
  inverse?: boolean;
  /** Show the small tracked-out tagline beneath the wordmark. */
  showTagline?: boolean;
  tagline?: string;
  className?: string;
};

export default function Wordmark({
  textClassName = "text-heading-lg",
  inverse = false,
  showTagline = false,
  tagline = "Managed Email Revenue",
  className,
}: WordmarkProps) {
  return (
    <span className={`inline-flex flex-col ${className ?? ""}`}>
      <span
        className={`font-display font-semibold tracking-tight ${textClassName} ${
          inverse ? "text-background" : "text-green-deep"
        }`}
      >
        REMINTLIST
      </span>
      {showTagline && (
        <span
          className={`mt-1 text-body-xs font-sans uppercase tracking-[0.2em] ${
            inverse ? "text-background/70" : "text-muted"
          }`}
        >
          {tagline}
        </span>
      )}
    </span>
  );
}
