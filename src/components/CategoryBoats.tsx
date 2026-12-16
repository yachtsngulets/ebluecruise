"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type ReactNode } from "react";
import { YachtCard } from "@/components/YachtCard";
import { COUNTRY_NAMES, FilterBar, FilterSelect, LargerNote, portLabel } from "@/components/FilterBar";
import { CABIN_OPTIONS, GUEST_OPTIONS, cabinLabel, filterByGuests, matchesCabins } from "@/lib/guest-fit";
import type { Yacht } from "@/lib/content";

export type FeatureOption = { slug: string; title: string; boats: string[] };

/** Long country lists get a second newsletter and broker block after this many boats. */
const SPLIT_AT = 18;

type Props = {
  label: string; // "Motorsailers"
  slug: string;
  /** Boat types for the mobile-only type dropdown, which replaces the type tabs on small screens. */
  types: { slug: string; label: string; path: string; count: number }[];
  list: Yacht[];
  features: FeatureOption[];
  /** Shown above the boat cards of one country, e.g. the port hub links for Turkish gulets. */
  countryNote?: { country: string; node: ReactNode };
  /** Newsletter and broker block, shown after the first country when there are several. */
  between: ReactNode;
};

/** The filter bar of a boat-type page and the boat lists, grouped by country. Every boat is in the server HTML. */
export function CategoryBoats({ label, slug, types, list, features, countryNote, between }: Props) {
  const [where, setWhere] = useState("");
  const [guests, setGuests] = useState(0);
  const [cabins, setCabins] = useState(0);
  const [feature, setFeature] = useState("");
  const results = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const countries = Object.keys(COUNTRY_NAMES).filter((c) => list.some((y) => y.country === c));
  const [country = "", port = ""] = where.split(":");
  const featureBoats = new Set(features.find((f) => f.slug === feature)?.boats ?? []);
  const { boats: shown, larger } = filterByGuests(
    list.filter(
      (y) =>
        (!country || y.country === country) &&
        (!port || y.port === port) &&
        matchesCabins(y, cabins) &&
        (!feature || featureBoats.has(y.slug)),
    ),
    guests,
  );
  const groups = countries.map((k) => ({ k, items: shown.filter((y) => y.country === k) })).filter((g) => g.items.length);
  const active = Boolean(where || guests || cabins || feature);
  const reset = () => { setWhere(""); setGuests(0); setCabins(0); setFeature(""); };

  return (
    <>
      {list.length > 0 && <div className="mt-6">
        <FilterBar count={shown.length} active={active} onReset={reset} onShow={() => results.current?.scrollIntoView({ behavior: "smooth" })}>
          <div className="col-span-2 lg:col-span-1">
            <FilterSelect label="Destination" value={where} onChange={setWhere}>
              <option value="">All destinations</option>
              {countries.map((c) => {
                const ports = [...new Set(list.filter((y) => y.country === c).map((y) => y.port))];
                return (
                  <optgroup key={c} label={COUNTRY_NAMES[c]}>
                    <option value={c}>All of {COUNTRY_NAMES[c]} ({list.filter((y) => y.country === c).length})</option>
                    {ports.map((p) => <option key={p} value={`${c}:${p}`}>{portLabel(p)}</option>)}
                  </optgroup>
                );
              })}
            </FilterSelect>
          </div>
          <div className="col-span-2 lg:hidden">
            <FilterSelect label="Boat type" value={slug} onChange={(v) => router.push(types.find((t) => t.slug === v)!.path)}>
              {types.map((t) => <option key={t.slug} value={t.slug}>{t.label} ({t.count})</option>)}
            </FilterSelect>
          </div>
          <FilterSelect label="Guests" value={guests} onChange={(v) => setGuests(Number(v))}>
            <option value={0}>Any number</option>
            {GUEST_OPTIONS.map((n) => <option key={n} value={n}>{n} guests</option>)}
          </FilterSelect>
          <FilterSelect label="Cabins" value={cabins} onChange={(v) => setCabins(Number(v))}>
            <option value={0}>Any cabins</option>
            {CABIN_OPTIONS.map((n) => <option key={n} value={n}>{cabinLabel(n)}</option>)}
          </FilterSelect>
          {features.length > 0 && (
            <div className="col-span-2 lg:col-span-1">
              <FilterSelect label="Feature" value={feature} onChange={setFeature}>
                <option value="">Any feature</option>
                {features.map((f) => <option key={f.slug} value={f.slug}>{f.title}</option>)}
              </FilterSelect>
            </div>
          )}
        </FilterBar>
      </div>}

      <div ref={results} className="scroll-mt-28">
        {larger && shown.length > 0 && <LargerNote guests={guests} />}
        {groups.map((g, gi) => (
          <section key={g.k} id={g.k} className="mt-12 scroll-mt-28">
            <h2 className="font-display text-3xl font-bold text-sea-900">
              {label} in {COUNTRY_NAMES[g.k]} <span className="text-lg font-normal text-slate-500">({g.items.length})</span>
            </h2>
            {countryNote?.country === g.k && countryNote.node}
            {(g.items.length > SPLIT_AT + 6 ? [g.items.slice(0, SPLIT_AT), g.items.slice(SPLIT_AT)] : [g.items]).map((part, pi) => (
              <div key={pi} className={`${pi > 0 ? "mt-12" : "mt-5"} grid gap-6 sm:grid-cols-2 lg:grid-cols-3`}>
                {part.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i + pi * SPLIT_AT} />)}
              </div>
            ))}
            {gi === 0 && groups.length > 1 && between}
          </section>
        ))}
        {list.length > 0 && !shown.length && (
          <p className="mt-10 rounded-2xl border border-sea-100 bg-white p-8 text-center text-slate-600">
            No {label.toLowerCase()} match these filters.{" "}
            <button type="button" onClick={reset} className="font-semibold text-sea-700 underline">Clear filters</button>, or ask us: we have more boats than we list.
          </p>
        )}
      </div>
    </>
  );
}
