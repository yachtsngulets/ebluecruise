import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { RouteCard } from "@/components/RouteCard";
import { QuoteCta } from "@/components/QuoteCta";
import { countries, countryName, portName, portsIn, routesIn } from "@/lib/content";

export function generateStaticParams() {
  return countries.flatMap((c) => portsIn(c.slug).map((port) => ({ country: c.slug, port })));
}

export async function generateMetadata({ params }: PageProps<"/itineraries/[country]/[port]">): Promise<Metadata> {
  const { country, port } = await params;
  const n = portName(port);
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
