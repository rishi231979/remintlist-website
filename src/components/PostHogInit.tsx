"use client";

import posthog from "posthog-js";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();

// Runs once, when the module first loads in the browser (never during the static prerender).
if (typeof window !== "undefined") {
  if (token && host) {
    posthog.init(token, {
      api_host: host,
      defaults: "2026-08-30",
      capture_exceptions: true,
      // Labels the records sent through posthog.logger. Console output is not forwarded from here.
      logs: { serviceName: "remintlist-website", environment: process.env.NODE_ENV },
    });
  } else if (process.env.NODE_ENV === "development") {
    const missing = token ? "NEXT_PUBLIC_POSTHOG_HOST" : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";
    console.error(
      `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
    );
  }
}

/** Mounted in the root layout so the init above ships with every page (Next 14 has no instrumentation-client). */
export default function PostHogInit() {
  return null;
}
