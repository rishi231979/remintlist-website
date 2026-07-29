"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";

type FormState = {
  email: string;
  name: string;
  date: string;
  timeSlot: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

type Status = "idle" | "submitting" | "success" | "error";

const EMPTY_FORM: FormState = { email: "", name: "", date: "", timeSlot: "" };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!form.email.trim()) {
    errors.email = "Work email is required.";
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.name.trim()) {
    errors.name = "Full name is required.";
  }

  if (!form.date) {
    errors.date = "Pick a date that works for you.";
  }

  if (!form.timeSlot) {
    errors.timeSlot = "Choose a time of day.";
  }

  return errors;
}

const fieldClass =
  "mt-2 w-full rounded-md border bg-background px-4 py-3 text-body-md text-green-deep transition-colors duration-fast focus:border-green-mid";

export default function LeadCaptureForm() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");

    try {
      const response = await fetch(siteConfig.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="lead-form" className="bg-background py-section-y-lg">
      <div className="mx-auto max-w-container-md px-6 md:px-10">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-display-sm text-green-deep md:text-display-md">
            Let&apos;s find the revenue hiding in your list.
          </h2>
          <p className="mt-4 text-body-lg text-muted">
            Tell us a little about you and pick a time — we&apos;ll come
            prepared with ideas specific to your list.
          </p>
        </div>

        <div className="relative mx-auto mt-12 max-w-xl">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border border-border bg-background-alt p-10 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber">
                  <svg width={22} height={18} viewBox="0 0 22 18" aria-hidden="true">
                    <path
                      d="M2,9 L8,15 L20,2"
                      fill="none"
                      stroke="var(--green-deep)"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="mt-5 font-display text-heading-lg text-green-deep">
                  Thanks — that&apos;s in.
                </h3>
                <p className="mt-2 text-body-md text-muted">
                  We&apos;ll reach out shortly to find a time that works.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-border bg-background-alt p-8 shadow-lg md:p-10"
              >
                <div className="grid grid-cols-1 gap-6">
                  <label className="block">
                    <span className="text-body-sm font-medium text-green-deep">
                      Work email
                    </span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className={`${fieldClass} ${
                        errors.email ? "border-amber" : "border-border"
                      }`}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && (
                      <span
                        id="email-error"
                        className="mt-1.5 block text-body-xs text-amber-text"
                      >
                        {errors.email}
                      </span>
                    )}
                  </label>

                  <label className="block">
                    <span className="text-body-sm font-medium text-green-deep">
                      Full name
                    </span>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      className={`${fieldClass} ${
                        errors.name ? "border-amber" : "border-border"
                      }`}
                      placeholder="Jordan Rivera"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && (
                      <span
                        id="name-error"
                        className="mt-1.5 block text-body-xs text-amber-text"
                      >
                        {errors.name}
                      </span>
                    )}
                  </label>

                  {/*
                    Preferred time to schedule a call: a native date input paired
                    with a coarse time-of-day select, rather than a single
                    datetime-local input. datetime-local renders inconsistently
                    across browsers (especially mobile Safari) and implies a
                    precision we don't need for scheduling a call — a date plus
                    Morning/Afternoon/Evening is simpler to style on-brand and
                    more reliable with no backend to reconcile timezones against.
                  */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-body-sm font-medium text-green-deep">
                        Preferred date
                      </span>
                      <input
                        type="date"
                        name="preferred_date"
                        value={form.date}
                        onChange={(e) => updateField("date", e.target.value)}
                        className={`${fieldClass} ${
                          errors.date ? "border-amber" : "border-border"
                        }`}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? "date-error" : undefined}
                      />
                      {errors.date && (
                        <span
                          id="date-error"
                          className="mt-1.5 block text-body-xs text-amber-text"
                        >
                          {errors.date}
                        </span>
                      )}
                    </label>

                    <label className="block">
                      <span className="text-body-sm font-medium text-green-deep">
                        Preferred time of day
                      </span>
                      <select
                        name="preferred_time_slot"
                        value={form.timeSlot}
                        onChange={(e) => updateField("timeSlot", e.target.value)}
                        className={`${fieldClass} ${
                          errors.timeSlot ? "border-amber" : "border-border"
                        }`}
                        aria-invalid={Boolean(errors.timeSlot)}
                        aria-describedby={
                          errors.timeSlot ? "timeSlot-error" : undefined
                        }
                      >
                        <option value="">Select one</option>
                        <option value="Morning">Morning</option>
                        <option value="Afternoon">Afternoon</option>
                        <option value="Evening">Evening</option>
                      </select>
                      {errors.timeSlot && (
                        <span
                          id="timeSlot-error"
                          className="mt-1.5 block text-body-xs text-amber-text"
                        >
                          {errors.timeSlot}
                        </span>
                      )}
                    </label>
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={status === "submitting"}
                  whileHover={
                    status === "submitting"
                      ? undefined
                      : { y: -2, boxShadow: "0 10px 24px -8px rgba(227,160,56,0.55)" }
                  }
                  whileTap={status === "submitting" ? undefined : { y: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8 inline-flex w-full items-center justify-center rounded-md bg-amber px-7 py-3.5 text-body-md font-semibold text-green-deep shadow-sm disabled:opacity-70"
                >
                  {status === "submitting" ? "Sending…" : "Book a Call"}
                </motion.button>

                {status === "error" && (
                  <p className="mt-4 text-center text-body-sm text-amber-text">
                    Something didn&apos;t go through. Mind trying again?
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
