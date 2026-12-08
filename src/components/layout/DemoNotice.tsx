"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";

/**
 * Demo disclosure banner.
 *
 * This exists so that nobody — client, customer or reviewer — can mistake the
 * sample catalogue for a live shop. It is dismissible but reappears on reload.
 * Set `demoNotice: null` in config/site.ts to remove it in production.
 */
export function DemoNotice() {
  const [dismissed, setDismissed] = useState(false);
  if (!siteConfig.demoNotice || dismissed) return null;

  return (
    <div className="border-b border-line bg-cream">
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-5 py-2.5 sm:px-8 lg:px-12">
        <p className="text-[10px] leading-relaxed tracking-[0.02em] text-muted sm:text-[11px]">
          <span className="mr-2 font-medium uppercase tracking-[0.14em] text-gold-deep">
            Demo
          </span>
          {siteConfig.demoNotice}
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss demo notice"
          className="-mr-2 flex h-8 w-8 shrink-0 items-center justify-center text-muted hover:text-ink"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  );
}
