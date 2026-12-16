"use client";

import { useRef, useState } from "react";
import { YachtCard } from "@/components/YachtCard";
import { COUNTRY_NAMES, FilterBar, FilterSelect, LargerNote, portLabel } from "@/components/FilterBar";
import { CABIN_OPTIONS, GUEST_OPTIONS, cabinLabel, filterByGuests, matchesCabins } from "@/lib/guest-fit";
import type { FeatureOption } from "@/components/CategoryBoats";
import type { Yacht } from "@/lib/content";
import { boatCategories } from "@/lib/categories";

type Initial = { country?: string; port?: string; type?: string; guests?: number };

export function BoatExplorer({ yachts, features, initial }: { yachts: Yacht[]; features: FeatureOption[]; initial: Initial }) {
  const [where, setWhere] = useState(initial.country ? (initial.port ? `${initial.country}:${initial.port}` : initial.country) : "");
  const [type, setType] = useState(initial.type ?? "");
  const [guests, setGuests] = useState(initial.guests ?? 0);
  const [cabins, setCabins] = useState(0);
  const [feature, setFeature] = useState("");
  const results = useRef<HTMLDivElement>(null);

  const countries = Object.keys(COUNTRY_NAMES).filter((c) => yachts.some((y) => y.country === c));
  const [country = "", port = ""] = where.split(":");
  const pool = yachts.filter((y) => (!country || y.country === country) && (!port || y.port === port));
  const types = boatCategories.filter((c) => pool.some((y) => y.category === c.slug));
  const featureBoats = new Set(features.find((f) => f.slug === feature)?.boats ?? []);
  const { boats: list, larger } = filterByGuests(
    pool.filter((y) => (!type || y.category === type) && matchesCabins(y, cabins) && (!feature || featureBoats.has(y.slug))),
    guests,
  );
  const active = Boolean(where || type || guests || cabins || feature);
  const reset = () => { setWhere(""); setType(""); setGuests(0); setCabins(0); setFeature(""); };

  return (
    <div id="boats" className="scroll-mt-20">
      <FilterBar
        count={list.length}
        active={active}
        onReset={reset}
        onShow={() => results.current?.scrollIntoView({ behavior: "smooth" })}
        cols="lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr_auto]"
      >
        <div className="col-span-2 lg:col-span-1">
          <FilterSelect label="Destination" value={where} onChange={(v) => { setWhere(v); setType(""); }}>
            <option value="">All destinations</option>
            {countries.map((c) => {
              const ports = [...new Set(yachts.filter((y) => y.country === c).map((y) => y.port))];
              return (
                <optgroup key={c} label={COUNTRY_NAMES[c]}>
                  <option value={c}>All of {COUNTRY_NAMES[c]} ({yachts.filter((y) => y.country === c).length})</option>
                  {ports.map((p) => <option key={p} value={`${c}:${p}`}>{portLabel(p)}</option>)}
                </optgroup>
              );
            })}
          </FilterSelect>
        </div>
        <FilterSelect label="Boat type" value={type} onChange={setType}>
          <option value="">Any boat</option>
          {types.map((t) => <option key={t.slug} value={t.slug}>{t.label}</option>)}
        </FilterSelect>
        <FilterSelect label="Guests" value={guests} onChange={(v) => setGuests(Number(v))}>
          <option value={0}>Any number</option>
          {GUEST_OPTIONS.map((n) => <option key={n} value={n}>{n} guests</option>)}
        </FilterSelect>
        <FilterSelect label="Cabins" value={cabins} onChange={(v) => setCabins(Number(v))}>
          <option value={0}>Any cabins</option>
          {CABIN_OPTIONS.map((n) => <option key={n} value={n}>{cabinLabel(n)}</option>)}
        </FilterSelect>
        <div className="col-span-2 lg:col-span-1">
          <FilterSelect label="Feature" value={feature} onChange={setFeature}>
            <option value="">Any feature</option>
            {features.map((f) => <option key={f.slug} value={f.slug}>{f.title}</option>)}
          </FilterSelect>
        </div>
      </FilterBar>
      {larger && list.length > 0 && <LargerNote guests={guests} />}
      <div ref={results} className="mt-6 grid scroll-mt-24 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}
      </div>
      {!list.length && (
        <p className="py-10 text-center text-slate-600">
          No yachts match.{" "}
          <button type="button" onClick={reset} className="font-semibold text-sea-700 underline">Clear filters</button>, or ask us: we have more boats than we list.
        </p>
      )}
    </div>
  );
}
