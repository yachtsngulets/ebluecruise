"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { boatCategories } from "@/lib/categories";
import { GUEST_OPTIONS, filterByGuests } from "@/lib/guest-fit";

export type SearchBoat = { country: string; port: string; category: string; guests: number | null; cabins: number | null; cabinsLabel: string };

const COUNTRY_NAMES: Record<string, string> = { turkey: "Turkey", greece: "Greece", croatia: "Croatia" };
const cap = (s: string) => (s === "gocek" ? "Göcek" : s.charAt(0).toUpperCase() + s.slice(1));

type Props = { yachts: SearchBoat[]; variant?: "hero" | "sidebar"; initialWhere?: string };

export function YachtSearch({ yachts, variant = "hero", initialWhere = "turkey" }: Props) {
  const router = useRouter();
  const side = variant === "sidebar";
  const [where, setWhere] = useState(initialWhere);
  const [type, setType] = useState("");
  const [guests, setGuests] = useState(0);

  const countries = Object.keys(COUNTRY_NAMES).filter((c) => yachts.some((y) => y.country === c));
  const [country, port = ""] = where.split(":");
  const pool = yachts.filter((y) => y.country === country && (!port || y.port === port));
  const types = boatCategories.filter((c) => pool.some((y) => y.category === c.slug));
  const count = filterByGuests(pool.filter((y) => !type || y.category === type), guests).boats.length;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams({ country });
    if (port) q.set("port", port);
    if (type) q.set("type", type);
    if (guests) q.set("guests", String(guests));
    router.push(`/all-boats?${q}#boats`);
  };

  const field = side
    ? "w-full appearance-none rounded-lg border border-sea-100 bg-cream-50 px-3 py-2.5 text-sm font-semibold text-sea-900 focus:border-sea-500 focus:outline-none"
    : "w-full appearance-none rounded-xl border border-sea-100 bg-white px-4 py-3 text-base font-semibold text-sea-900 focus:border-sea-500 focus:outline-none";
  const label = "mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500";
  return (
    <form
      onSubmit={submit}
      role="search"
      aria-label="Find a yacht"
      className={
        side
          ? "grid grid-cols-2 gap-3 rounded-2xl border border-sea-100 bg-white p-5 text-left text-sea-900 shadow-sm"
          : "mx-auto grid max-w-4xl grid-cols-2 gap-3 rounded-3xl bg-white/95 p-4 text-left text-sea-900 shadow-2xl backdrop-blur sm:grid-cols-[1.3fr_1fr_1fr_auto] sm:items-end sm:p-5"
      }
    >
      {side && (
        <p className="col-span-2 font-display text-xl font-bold text-sea-900">
          Find your yacht
          <span className="mt-1 block font-sans text-sm font-normal text-slate-500">Private gulets and yachts with crew, with monthly prices.</span>
        </p>
      )}
      <label className={side ? "col-span-2" : "col-span-2 sm:col-span-1"}>
        <span className={label}>Destination</span>
        <select value={where} onChange={(e) => { setWhere(e.target.value); setType(""); }} className={field}>
          {countries.map((c) => {
            const ports = [...new Set(yachts.filter((y) => y.country === c).map((y) => y.port))];
            return (
              <optgroup key={c} label={COUNTRY_NAMES[c]}>
                <option value={c}>All of {COUNTRY_NAMES[c]}</option>
                {ports.map((p) => <option key={p} value={`${c}:${p}`}>{cap(p)}</option>)}
              </optgroup>
            );
          })}
        </select>
      </label>
      <label>
        <span className={label}>Boat type</span>
        <select value={type} onChange={(e) => setType(e.target.value)} className={field}>
          <option value="">Any boat</option>
          {types.map((t) => <option key={t.slug} value={t.slug}>{t.label}</option>)}
        </select>
      </label>
      <label>
        <span className={label}>Guests</span>
        <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={field}>
          <option value={0}>Any number</option>
          {GUEST_OPTIONS.map((n) => <option key={n} value={n}>{n} guests</option>)}
        </select>
      </label>
      <button type="submit" className={`col-span-2 rounded-xl bg-coral-500 font-bold uppercase tracking-wide text-sea-950 transition hover:brightness-95 ${side ? "py-3 text-sm" : "px-7 py-3 text-base sm:col-span-1"}`}>
        Search{count ? ` ${count} boats` : ""}
      </button>
    </form>
  );
}
