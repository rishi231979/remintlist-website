"use client";

import { useState } from "react";
import posthog from "posthog-js";
import { site } from "@/lib/siteConfig";

type Status = "idle" | "sending" | "sent" | "error";

const input =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-slate/60 focus:border-ink";

export default function PartnerForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("_gotcha")) return;
    const email = String(data.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr("Enter a valid work email.");
      return;
    }
    setErr("");
    setStatus("sending");
    try {
      const res = await fetch(site.formspree, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        // No name or email is sent to analytics, only the non-identifying answers.
        posthog.capture("partner_form_submitted", {
          pricing_structure: String(data.get("pricing_structure") ?? ""),
          country: String(data.get("country") ?? ""),
        });
      }
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-ink p-8 text-white">
        <p className="font-display text-4xl font-bold">Thanks, we have your details.</p>
        <p className="mt-3 text-white/75">
          We&apos;ll reply from {site.email}. To speed things up, you can also book a call straight away.
        </p>
        <a
          href={site.calendar}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-full bg-mint px-6 py-3 font-semibold text-ink"
        >
          Book a 30 minute call
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-white p-7 md:p-9">
      <input type="hidden" name="_subject" value="New partner enquiry from getremintlist.com" />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <label className="block">
        <span className="text-sm font-semibold">Your name</span>
        <input name="name" required autoComplete="name" className={input} />
      </label>
      <label className="mt-5 block">
        <span className="text-sm font-semibold">Company name</span>
        <input name="company" required autoComplete="organization" className={input} />
      </label>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">Country</span>
          <input name="country" required autoComplete="country-name" className={input} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Preferred pricing structure</span>
          <select name="pricing_structure" required defaultValue="" className={input}>
            <option value="" disabled>Choose one</option>
            <option>Per lead</option>
            <option>Per closing commission</option>
            <option>Monthly retainer (3 month minimum)</option>
            <option>Not sure yet</option>
          </select>
        </label>
      </div>
      <label className="mt-5 block">
        <span className="text-sm font-semibold">Work email</span>
        <input name="email" type="email" required autoComplete="email" className={input} />
      </label>

      {err && <p className="mt-4 text-sm font-medium text-red-700">{err}</p>}
      {status === "error" && (
        <p className="mt-4 text-sm font-medium text-red-700">
          The form didn&apos;t send. Email us at {site.email} instead.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-7 w-full rounded-full bg-ink px-6 py-3.5 text-base font-semibold text-white disabled:opacity-60"
      >
        {status === "sending" ? "Sending" : "Send my details"}
      </button>
      <p className="mt-4 text-xs text-slate">
        We only use these details to reply to your enquiry.
      </p>
    </form>
  );
}
