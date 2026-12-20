import { BLUE_VOYAGE, hubPriceStats } from "@/components/PortHubPage";
import { euro } from "@/lib/prices";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { RouteCard } from "@/components/RouteCard";
import { QuoteCta } from "@/components/QuoteCta";
import { PortHubPage } from "@/components/PortHubPage";
import { getPortHub } from "@/lib/port-hubs";
import { countries, countryName, portName, portsIn, routesIn, yachts } from "@/lib/content";
import { alternatesFor, PILOT_PORTS, type PilotPort } from "@/i18n/config";

const isPilotPort = (p: string): p is PilotPort => (PILOT_PORTS as readonly string[]).includes(p);

export function generateStaticParams() {
  return countries.flatMap((c) => portsIn(c.slug).map((port) => ({ country: c.slug, port })));
}

export async function generateMetadata({ params }: PageProps<"/itineraries/[country]/[port]">): Promise<Metadata> {
  const { country, port } = await params;
  const n = portName(port);
  const hub = getPortHub(country, port);
  if (hub) {
    const gulets = yachts.filter((y) => y.country === country && y.port === port && y.type === "Gulet").length;
    const rounded = gulets >= 10 ? Math.floor(gulets / 10) * 10 : 5;
    const lead = gulets >= 5 ? `${rounded}+ Gulets, Routes` : "Routes, Boats, Prices";
    let full = hub.leadTitle
      ? `Blue Cruise ${n}: Gulet Charter & ${port === "gocek" ? "Boat Trips" : "Cruises"} | eBlueCruise`
      : `${n} Blue Cruise & Gulet Charter: ${lead} | eBlueCruise`;
    if (full.length > 60) full = full.replace(", Routes", "").replace(", Prices", "");
    return {
      title: { absolute: full },
      description: (() => {
        const st = hubPriceStats(hub, country);
        return `Plan a blue cruise from ${n}${BLUE_VOYAGE.includes(port) ? `, the ${n} blue voyage` : ""}: ${routesIn(country, port).length} gulet routes${st ? `, crewed boats from ${euro(st.min)} a week for the whole boat` : ", boats with weekly prices"}, cabin options and how to reach the boat.`;
      })(),
      alternates: isPilotPort(port) ? alternatesFor(`hub:${port}`, "en") : { canonical: `/itineraries/${country}/${port}` },
    };
  }
  return {
    title: `Blue Cruise from ${n}: Gulet Routes & Itineraries`,
    description: `All blue cruise itineraries departing from ${n}, ${countryName(country)}. One-way and round-trip gulet routes with day-by-day programmes.`,
    alternates: { canonical: `/itineraries/${country}/${port}` },
  };
}

export default async function PortPage({ params }: PageProps<"/itineraries/[country]/[port]">) {
  const { country, port } = await params;
  const list = routesIn(country, port);
  if (!list.length) notFound();
  const hub = getPortHub(country, port);
  if (hub) return <PortHubPage hub={hub} country={country} />;
  const n = portName(port);
  return (
    <>
      <PageHero
        title={`Blue Cruise from ${n}`}
        subtitle={`${list.length} gulet itineraries starting in ${n}. Every route can be tailored to your group with your captain.`}
        crumbs={[
          { label: "Itineraries", href: "/itineraries" },
          { label: countryName(country), href: `/itineraries/${country}` },
          { label: n, href: `/itineraries/${country}/${port}` },
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{list.map((r) => <RouteCard key={r.slug} route={r} />)}</div>
        <div className="mt-12"><QuoteCta interest={`Blue cruise from ${n}`} /></div>
      </div>
    </>
  );
}
