import type { Metadata } from "next";
import { SidebarSearch } from "@/components/SidebarSearch";
import { BrokerCard } from "@/components/BrokerCard";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { RouteCard } from "@/components/RouteCard";
import { QuoteCta } from "@/components/QuoteCta";
import { PortHubCards } from "@/components/PortHubCards";
import { countries, routesIn } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blue Cruise Itineraries in Turkey, Greece & Croatia",
  description:
    "Explore 7-night blue cruise itineraries by gulet: Turkish Riviera bays, Greek Dodecanese islands and Croatia's Dalmatian coast. One-way and round-trip routes.",
  alternates: { canonical: "/itineraries" },
};

// Featured: two per country (Barış: max 6, two from each country)
const FEATURED: Record<string, string[]> = {
  turkey: ["from-bodrum-to-gokova-and-return-to-bodrum", "from-marmaris-to-fethiye"],
  greece: ["from-rhodes-to-rhodes", "from-kos-to-north-dodecanese-and-return-to-kos"],
  croatia: ["from-split-to-dubrovnik", "from-dubrovnik-to-dubrovnik"],
};

export default function ItinerariesPage() {
  return (
    <>
      <PageHero
        title="Blue Cruise Itineraries"
        subtitle="Week-long gulet routes across three seas. Choose quiet pine-fringed coves in Turkey, island hopping in Greece, or the historic Dalmatian coast of Croatia."
        crumbs={[{ label: "Itineraries", href: "/itineraries" }]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_340px]">
      <div className="min-w-0 space-y-14">
        {countries.map((c) => {
          const all = routesIn(c.slug);
          const featured = FEATURED[c.slug].map((s) => all.find((r) => r.slug === s)!).filter(Boolean);
          return (
            <section key={c.slug}>
              <div className="mb-5 flex items-end justify-between">
                <h2 className="font-display text-3xl font-bold text-sea-900">Blue Cruise in {c.name}</h2>
                <Link href={`/itineraries/${c.slug}`} className="text-sm font-semibold text-sea-700 hover:underline">
                  All {all.length} {c.name} routes →
                </Link>
              </div>
              <div className="grid gap-5 md:grid-cols-2">{featured.map((r) => <RouteCard key={r.slug} route={r} />)}</div>
              {c.slug === "turkey" && (
                <>
                  <h3 className="mb-4 mt-8 font-display text-2xl font-bold text-sea-900">Turkey by departure port</h3>
                  <PortHubCards />
                </>
              )}
            </section>
          );
        })}
        <QuoteCta title="Not sure which route suits you?" />
      </div>
        <aside className="space-y-6">
          <SidebarSearch />
          <div className="lg:sticky lg:top-24">
            <BrokerCard />
          </div>
        </aside>
      </div>
    </>
  );
}
