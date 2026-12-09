"use client";

import type { ReactNode } from "react";

/**
 * Jumps to the price box. The boat page renders two price boxes (mobile in the main column,
 * desktop in the sidebar) and hides one with CSS, so a plain "#prices" anchor can point at the
 * hidden one and do nothing. This scrolls to whichever box is visible.
 */
export function PricesLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      href="#prices"
      className={className}
      onClick={(e) => {
        const box = Array.from(document.querySelectorAll<HTMLElement>("[data-price-box]")).find((el) => el.offsetParent !== null);
        if (!box) return;
        e.preventDefault();
        box.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", "#prices");
      }}
    >
      {children}
    </a>
  );
}
