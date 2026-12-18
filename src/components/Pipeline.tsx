"use client";

import { useEffect, useRef, useState } from "react";

const stages = [
  { title: "Find buyers", body: "We research companies that fit your product and reach the right person by email and LinkedIn." },
  { title: "Start the conversation", body: "Short, honest messages written for one person at a time. No blasts." },
  { title: "Qualify", body: "We check budget, need and timing before anyone reaches your sales team." },
  { title: "Close", body: "Qualified buyers move on to a demo or a deal, and we get paid the way we agreed." },
];

/** Four stages joined by a line that draws itself once, when the section scrolls into view. */
export default function Pipeline() {
  const ref = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={ref} className="relative grid gap-10 md:grid-cols-4 md:gap-6">
      <span aria-hidden="true" className="absolute left-0 right-0 top-[19px] hidden h-0.5 bg-line md:block" />
      <span
        aria-hidden="true"
        className="absolute left-0 top-[19px] hidden h-0.5 bg-mint md:block"
        style={{ width: on ? "100%" : "0%", transition: "width 1.6s cubic-bezier(.4,0,.2,1)" }}
      />
      {stages.map((s, i) => (
        <li key={s.title} className="relative">
          <span
            className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink font-display text-lg font-bold"
            style={{
              background: on ? "rgb(62 224 154)" : "rgb(242 246 248)",
              transition: `background 0.4s ease ${0.3 + i * 0.4}s`,
            }}
          >
            {i + 1}
          </span>
          <h3 className="mt-5 font-display text-3xl font-bold leading-none">{s.title}</h3>
          <p className="mt-3 max-w-[16rem] text-[15px] leading-relaxed text-slate">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
