"use client";

import Link from "next/link";
import type { ReactNode, MouseEvent } from "react";

/** Record navigation during the tap, before an asynchronous page fetch can lose Safari's user activation. */
export default function InvitationLink({ href, className, children }: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  function recordNavigation(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = new URL(href, window.location.href);
    if (destination.origin !== window.location.origin || destination.href === window.location.href) return;
    window.history.pushState(null, "", destination.href);
  }

  // The entry already exists; the router replaces it while rendering the page,
  // keeping the shared music player mounted and avoiding a duplicate Back step.
  return <Link href={href} replace className={className} onClick={recordNavigation}>{children}</Link>;
}
