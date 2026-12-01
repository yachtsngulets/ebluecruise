"use client";

import { useState } from "react";
import { YachtCard } from "@/components/YachtCard";
import type { Yacht } from "@/lib/content";
import { boatCategories } from "@/lib/categories";

const COUNTRIES = [
  { slug: "turkey", name: "Turkey" },
  { slug: "greece", name: "Greece" },
  { slug: "croatia", name: "Croatia" },
];
const cap = (s: string) => (s === "gocek" ? "Göcek" : s.charAt(0).toUpperCase() + s.slice(1));
const minCabins = (y: Yacht) => (y.cabins ?? parseInt(y.cabinsLabel, 10)) || 0;

type Initial = { country: string; port?: string; type?: string; guests?: number };

export function BoatExplorer({ yachts, initial }: { yachts: Yacht[]; initial: Initial }) {
  const [country, setCountry] = useState(initial.country);
  const [port, setPort] = useState(initial.port ?? "");
  const [cabins, setCabins] = useState(0);
  const [guests, setGuests] = useState(initial.guests ?? 0);
  const [type, setType] = useState(initial.type ?? "");

  const inCountry = yachts.filter((y) => y.country === country);
  const ports = [...new Set(inCountry.map((y) => y.port))];
  const types = boatCategories.filter((c) => inCountry.some((y) => y.category === c.slug));
  const list = inCountry.filter((y) => (!port || y.port === port) && (!type || y.category === type) && minCabins(y) >= cabins && (y.guests ?? 0) >= guests);

  const select = "rounded-full border border-sea-100 bg-white px-4 py-2 text-sm text-sea-900";
  return (
    <div id="boats" className="scroll-mt-20">
      <div className="sticky top-16 z-20 -mx-4 bg-cream-50/95 px-4 py-4 backdrop-blur">
        <div role="tablist" className="flex gap-2">
          {COUNTRIES.map((c) => (
            <button
              key={c.slug}
              role="tab"
              aria-selected={country === c.slug}
              onClick={() => { setCountry(c.slug); setPort(""); setType(""); }}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${country === c.slug ? "bg-sea-900 text-white" : "bg-white text-sea-900 hover:bg-sea-100"}`}
            >
              {c.name} <span className="opacity-60">({yachts.filter((y) => y.country === c.slug).length})</span>
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <select aria-label="Port" value={port} onChange={(e) => setPort(e.target.value)} className={select}>
            <option value="">All ports</option>
            {ports.map((p) => <option key={p} value={p}>{cap(p)}</option>)}
          </select>
          <select aria-label="Cabins" value={cabins} onChange={(e) => setCabins(Number(e.target.value))} className={select}>
            <option value={0}>Any cabins</option>
            {[3, 4, 5, 6, 7, 8, 9].map((n) => <option key={n} value={n}>{n}+ cabins</option>)}
          </select>
          <select aria-label="Guests" value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={select}>
            <option value={0}>Any guests</option>
            {[2, 4, 6, 8, 10, 12, 16].map((n) => <option key={n} value={n}>{n}+ guests</option>)}
          </select>
          <select aria-label="Boat type" value={type} onChange={(e) => setType(e.target.value)} className={select}>
            <option value="">All boat types</option>
            {types.map((t) => <option key={t.slug} value={t.slug}>{t.label}</option>)}
          </select>
          <span className="self-center text-sm text-slate-500">{list.length} yachts</span>
        </div>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}
      </div>
      {!list.length && <p className="py-10 text-center text-slate-600">No yachts match. Try fewer filters, or ask us: we have more boats than we list.</p>}
    </div>
  );
}
