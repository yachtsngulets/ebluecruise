import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PlaceCard } from "@/components/PlaceCard";
import { countries, placesIn } from "@/lib/content";

export const metadata: Metadata = {
  title: "Places to Visit in the Mediterranean on a Blue Cruise",
  description:
    "Explore the best places to visit on a blue cruise in Turkey, Greece and Croatia: islands, harbour towns and hidden bays, with practical travel tips.",
  alternates: { canonical: "/places-to-visit" },
};

const compare = [
  { q: "Which destination fits our style?", t: "Quiet pine-forested bays with minimal crowds", g: "Lively island hopping and beach clubs", c: "Medieval walled cities and organised island sailing" },
  { q: "Typical boat", t: "Spacious wooden gulet with full crew", g: "Gulets and catamarans", c: "Gulets and motor yachts" },
  { q: "Winds and sea comfort", t: "Sheltered gulfs, mild afternoon breezes", g: "Meltemi in July–August in the Cyclades", c: "Occasional Bora, many sheltered channels" },
  { q: "Dining", t: "Full board, chef cooks on board", g: "Often ashore at seaside tavernas", c: "Mix of on-board meals and town dinners" },
  { q: "Nights", t: "Mostly at anchor in natural coves", g: "Town quays and open bays", c: "Marinas, town harbours and buoys" },
  { q: "Extra costs", t: "Low harbour fees", g: "Low public quay fees, marinas extra", c: "Highest: marina fees and park tickets" },
];

export default function PlacesPage() {
  return (
    <>
      <PageHero
        title="Places to Visit in the Mediterranean Sea"
        subtitle="Choosing the right blue cruise depends on your travel style. Turkey offers peaceful pine-forested bays, Greece is ideal for vibrant island hopping, and Croatia blends historic walled cities with modern marinas."
        crumbs={[{ label: "Places to Visit", href: "/places-to-visit" }]}
      />
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-6 font-display text-3xl font-bold text-sea-900">Turkey, Greece or Croatia?</h2>
        <div className="overflow-x-auto rounded-xl border border-sea-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-sea-900 text-white">
              <tr><th className="p-3"></th><th className="p-3">Turkey</th><th className="p-3">Greece</th><th className="p-3">Croatia</th></tr>
            </thead>
            <tbody>
              {compare.map((r) => (
                <tr key={r.q} className="border-t border-sea-100">
                  <th className="p-3 font-semibold text-sea-900">{r.q}</th><td className="p-3">{r.t}</td><td className="p-3">{r.g}</td><td className="p-3">{r.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {countries.map((c) => {
          const list = placesIn(c.slug);
          return (
            <section key={c.slug} className="mt-14">
              <div className="mb-5 flex items-end justify-between">
                <h2 className="font-display text-3xl font-bold text-sea-900">{c.name}</h2>
                <Link href={`/places-to-visit/${c.slug}`} className="text-sm font-semibold text-sea-700 hover:underline">{c.name} guide →</Link>
              </div>
              {list.length ? (
                <div className="grid gap-5 md:grid-cols-3">{list.map((p) => <PlaceCard key={p.slug} place={p} />)}</div>
              ) : (
                <p className="text-slate-600">Destination guides coming soon.</p>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
