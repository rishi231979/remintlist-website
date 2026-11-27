"use client";

import { useState } from "react";
import Link from "next/link";
import AffiliateButton from "@/components/sections/AffiliateButton";
import { computeResult, products, questions } from "@/lib/quiz";
import { siteConfig } from "@/lib/siteConfig";

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const done = step >= questions.length;

  function choose(optionIndex: number) {
    setAnswers((prev) => [...prev.slice(0, step), optionIndex]);
    setStep((s) => s + 1);
  }

  function back() {
    setStep((s) => Math.max(0, s - 1));
  }

  function restart() {
    setAnswers([]);
    setStep(0);
  }

  if (done) {
    const result = computeResult(answers);
    const primary = products[result.primary];
    const secondary = result.secondary ? products[result.secondary] : null;

    return (
      <div>
        <div className="rounded-2xl border border-lime/40 bg-lime/5 p-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-lime">
            Our recommendation
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            {primary.name}
          </h2>
          <p className="mt-3 text-lg text-fg/90">{primary.summary}</p>
          <p className="mt-3 text-muted">
            <span className="font-semibold text-fg">Best for:</span>{" "}
            {primary.bestFor}
          </p>
        </div>

        {(secondary || result.extras.length > 0) && (
          <div className="mt-6 rounded-2xl border border-line bg-surface p-8">
            <h3 className="font-display text-xl font-semibold">
              Also worth a look
            </h3>
            <ul className="mt-4 space-y-4">
              {secondary && (
                <li>
                  <p className="font-semibold">{secondary.name}</p>
                  <p className="text-sm text-muted">{secondary.summary}</p>
                </li>
              )}
              {result.extras.map((id) => (
                <li key={id}>
                  <p className="font-semibold">{products[id].name}</p>
                  <p className="text-sm text-muted">{products[id].summary}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-line bg-surface p-8">
          <h3 className="font-display text-2xl font-bold">
            Get your {siteConfig.cashbackAmount} cashback
          </h3>
          <p className="mt-2 text-muted">
            Go to Deel through the button below. Then do the demo call, buy, and
            make your first payment. We transfer {siteConfig.cashbackAmount} to
            your company&apos;s bank account {siteConfig.payoutDelayDays} days
            after that payment.{" "}
            <Link href="/how-it-works" className="text-lime underline">
              See the full terms
            </Link>
            .
          </p>
          <div className="mt-6">
            <AffiliateButton />
          </div>
          <p className="mt-4 text-xs text-muted">
            This is an affiliate link. {siteConfig.disclosureShort}
          </p>
        </div>

        <div className="mt-6 flex gap-6 text-sm">
          <button onClick={back} className="text-muted underline hover:text-lime">
            Change my last answer
          </button>
          <button onClick={restart} className="text-muted underline hover:text-lime">
            Start over
          </button>
        </div>
      </div>
    );
  }

  const q = questions[step];
  const progress = (step / questions.length) * 100;

  return (
    <div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuenow={step}
        aria-label="Quiz progress"
        className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2"
      >
        <div
          className="h-full rounded-full bg-lime transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-6 text-sm text-muted">
        Question {step + 1} of {questions.length}
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
        {q.title}
      </h2>
      <div className="mt-6 grid gap-3">
        {q.options.map((o, i) => (
          <button
            key={o.label}
            onClick={() => choose(i)}
            className={`rounded-xl border bg-surface px-5 py-4 text-left text-base font-medium transition-all hover:-translate-y-0.5 hover:border-lime ${
              answers[step] === i ? "border-lime" : "border-line"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
      {step > 0 && (
        <button
          onClick={back}
          className="mt-6 text-sm text-muted underline hover:text-lime"
        >
          Back
        </button>
      )}
    </div>
  );
}
