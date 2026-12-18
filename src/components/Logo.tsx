export function BarsMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="2" y="22" width="9" height="16" rx="3" fill="#fff" />
      <rect x="15.5" y="14" width="9" height="24" rx="3" fill="#fff" />
      <rect x="29" y="3" width="9" height="35" rx="3" fill="rgb(62 224 154)" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <BarsMark />
      <span className="font-display text-2xl font-bold leading-none tracking-tight text-white">
        remintlist
      </span>
    </span>
  );
}
