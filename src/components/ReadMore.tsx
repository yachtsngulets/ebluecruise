"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Long text shown short with a "Show more" button. The full text is always in the HTML (only its height is clipped),
 * so Google reads and indexes all of it; the button just opens the block downwards.
 */
export function ReadMore({
  children,
  collapsed = "12rem",
  more = "Show more",
  less = "Show less",
  fade = "from-white",
  className = "",
}: {
  children: ReactNode;
  collapsed?: string;
  more?: string;
  less?: string;
  /** Tailwind gradient start matching the section background. */
  fade?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      <div className="relative overflow-hidden" style={open ? undefined : { maxHeight: collapsed }}>
        {children}
        {!open && <div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t ${fade} to-transparent`} />}
      </div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-sea-700 hover:text-coral-500"
      >
        {open ? less : more} <ChevronDown size={16} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}
