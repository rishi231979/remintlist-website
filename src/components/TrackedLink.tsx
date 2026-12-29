"use client";

import Link from "next/link";
import posthog from "posthog-js";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href" | "onClick"> & {
  href: string;
  event: string;
  placement: string;
};

/** A link that captures a PostHog event when clicked, so server components can track their links. */
export default function TrackedLink({ href, event, placement, ...props }: Props) {
  const onClick = () => posthog.capture(event, { placement });

  return href.startsWith("/") ? (
    <Link href={href} onClick={onClick} {...props} />
  ) : (
    <a href={href} onClick={onClick} {...props} />
  );
}
