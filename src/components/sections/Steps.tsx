import { cashbackSteps } from "@/lib/siteConfig";

export default function Steps() {
  return (
    <ol className="grid gap-4 md:grid-cols-5">
      {cashbackSteps.map((s, i) => (
        <li key={s.title} className="rounded-2xl border border-line bg-surface p-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet font-display text-base font-bold text-white">
            {i + 1}
          </span>
          <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
          <p className="mt-2 text-sm text-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
