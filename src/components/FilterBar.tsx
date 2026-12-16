"use client";

import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

/** One labelled dropdown of the boat filter bar. */
export function FilterSelect({ label, value, onChange, children }: { label: string; value: string | number; onChange: (v: string) => void; children: ReactNode }) {
  return (
    <label className="relative block min-w-0 rounded-xl bg-cream-100/70 px-4 pb-2 pt-2.5 transition focus-within:ring-2 focus-within:ring-sea-500 hover:bg-sea-100/70">
      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer appearance-none truncate bg-transparent pr-6 text-[15px] font-semibold text-sea-900 focus:outline-none"
      >
        {children}
      </select>
      <ChevronDown size={18} aria-hidden className="pointer-events-none absolute bottom-3 right-3 text-sea-700" />
    </label>
  );
}

/** White card that holds the dropdowns and the result button, in one row on desktop. */
export function FilterBar({ children, count, onShow, onReset, active, cols = "lg:grid-cols-[1.4fr_1fr_1fr_1.3fr_auto]" }: { children: ReactNode; count: number; onShow: () => void; onReset: () => void; active: boolean; cols?: string }) {
  return (
    <div role="search" aria-label="Filter boats" className="rounded-2xl border border-sea-100 bg-white p-2 shadow-lg shadow-sea-900/5">
      <div className={`grid grid-cols-2 gap-2 ${cols}`}>
        {children}
        <button
          type="button"
          onClick={onShow}
          className="col-span-2 rounded-xl bg-coral-500 px-6 py-3 text-sm font-bold uppercase tracking-wide text-sea-950 transition hover:brightness-95 lg:col-span-1"
        >
          Show {count} {count === 1 ? "boat" : "boats"}
        </button>
      </div>
      {active && (
        <button type="button" onClick={onReset} className="ml-3 mt-1.5 pb-1 text-xs font-semibold text-sea-700 underline hover:text-coral-500">
          Clear filters
        </button>
      )}
    </div>
  );
}

export const portLabel = (s: string) => (s === "gocek" ? "Göcek" : s.charAt(0).toUpperCase() + s.slice(1));
export const COUNTRY_NAMES: Record<string, string> = { turkey: "Turkey", greece: "Greece", croatia: "Croatia" };
export const CABIN_STEPS = [3, 4, 5, 6, 7, 8, 9];

/** Shown when no boat is sized for the group and the nearest larger boats are listed instead. */
export function LargerNote({ guests }: { guests: number }) {
  return (
    <p className="mt-6 rounded-xl bg-sea-50 px-4 py-3 text-sm text-sea-900">
      No boat here is sized just for {guests} guests, so these are the nearest larger boats, smallest first.
    </p>
  );
}
