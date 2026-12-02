"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Goes back one step in history. If there is nowhere to go back to (the
 * broken link was opened in a fresh tab), it takes the visitor home instead
 * of doing nothing.
 */
export function BackButton({ className, children }: { className?: string; children: ReactNode }) {
  const router = useRouter();
  const goBack = () => {
    // no referrer means the URL was typed or opened in a new tab: going
    // "back" would land on a blank tab, so go home instead
    if (document.referrer && window.history.length > 1) router.back();
    else router.push("/");
  };
  return (
    <button type="button" className={className} onClick={goBack}>
      {children}
    </button>
  );
}
