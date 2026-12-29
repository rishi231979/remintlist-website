"use client";

import posthog from "posthog-js";
import NextError from "next/error";
import { useEffect } from "react";
// Makes sure posthog.init has run, even if the root layout is what failed.
import "@/components/PostHogInit";

/** React render errors never reach window.onerror, so autocapture misses them; report them here. */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    posthog.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
