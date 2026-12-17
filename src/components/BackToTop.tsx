"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Round "back to top" button that appears once the visitor has scrolled down.
 * Phones: above the bottom Get A Quote / WhatsApp bar. Desktop: right above the round WhatsApp / chat button.
 */
export function BackToTop({ label = "Back to top" }: { label?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-24 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-sea-100 bg-white text-sea-900 shadow-lg transition duration-300 hover:bg-sea-900 hover:text-white print:hidden lg:bottom-[6.5rem] lg:right-[1.875rem] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp size={20} aria-hidden />
    </button>
  );
}
