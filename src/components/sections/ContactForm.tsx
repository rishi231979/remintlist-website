"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/siteConfig";

type Status = "idle" | "submitting" | "success" | "error";

const field =
  "mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 text-base text-fg placeholder:text-muted/60 focus:border-lime";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid work email.");
      return;
    }
    setError("");
    setStatus("submitting");
    try {
      const res = await fetch(siteConfig.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-lime/40 bg-lime/5 p-8 text-center">
        <p className="font-display text-2xl font-bold text-lime">Message sent.</p>
        <p className="mt-2 text-muted">
          We&apos;ll reply from {siteConfig.email} shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-line bg-surface p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium">Your name</span>
          <input name="name" required className={field} placeholder="Jordan Rivera" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Work email</span>
          <input
            name="email"
            type="email"
            required
            className={field}
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="mt-5 block">
        <span className="text-sm font-medium">Company</span>
        <input name="company" className={field} placeholder="Company name" />
      </label>
      <label className="mt-5 block">
        <span className="text-sm font-medium">How can we help?</span>
        <textarea
          name="message"
          rows={4}
          className={field}
          placeholder="Questions about the cashback, or tell us what you're looking to do with Deel."
        />
      </label>
      {error && <p className="mt-3 text-sm text-lime">{error}</p>}
      {status === "error" && (
        <p className="mt-3 text-sm text-lime">
          Something went wrong. Please email us at {siteConfig.email}.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 w-full rounded-xl bg-lime px-6 py-3.5 text-base font-semibold text-ink transition-opacity disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send message"}
      </button>
      <p className="mt-4 text-xs text-muted">
        Or email us directly at{" "}
        <a className="underline hover:text-lime" href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </a>
        .
      </p>
    </form>
  );
}
