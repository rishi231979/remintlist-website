"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import posthog from "posthog-js";

// Public project key (safe in client code). US cloud region.
const KEY = "phc_rP6adNnLRRSskjRm7cniRWwZTvF9ji34YZ4eFgBn9G7W";
const HOST = "https://us.i.posthog.com";

let started = false;

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  posthog.init(KEY, {
    api_host: HOST,
    // Cookieless: nothing is stored in the browser, so no cookie banner is needed.
    persistence: "memory",
    person_profiles: "identified_only",
    capture_pageview: false, // sent manually on each route change below
    autocapture: true,
    disable_session_recording: true,
  });
}

/** Loads PostHog, sends a pageview on every route change, and tags clicks on the Deel and booking links. */
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    start();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const label = (a.textContent ?? "").trim().slice(0, 80);
      if (href.includes("get.deel.com")) {
        posthog.capture("deel_link_click", { page: window.location.pathname, label });
      } else if (href.includes("cal.com")) {
        posthog.capture("book_call_click", { page: window.location.pathname, label });
      } else if (href.startsWith("mailto:")) {
        posthog.capture("email_click", { page: window.location.pathname });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    start();
    posthog.capture("$pageview", { $current_url: window.location.href });
  }, [pathname]);

  return null;
}
