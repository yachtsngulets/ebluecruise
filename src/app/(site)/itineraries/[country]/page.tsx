import { PortHubCards } from "@/components/PortHubCards";
import { PinImage } from "@/components/PinImage";
import type { Metadata } from "next";
import { SidebarSearch } from "@/components/SidebarSearch";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { RouteCard } from "@/components/RouteCard";
import { QuoteCta } from "@/components/QuoteCta";
import { countries, countryIntro, countryName, portName, portsIn, routesIn } from "@/lib/content";

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

const SEO: Record<string, { title: string; description: string; h1: string }> = {
  turkey: {
    title: "Gulet Cruise Turkey: 7-Night Routes from 5 Ports",
    h1: "Gulet Cruises in Turkey: 7-Night Routes",
    description: "Day-by-day 7-night gulet itineraries in Turkey from Bodrum, Marmaris, Fethiye, Göcek and Bozburun. Compare routes, then choose your boat.",
  },
  greece: {
    title: "Greece Gulet Itineraries: Dodecanese Routes from Kos & Rhodes",
    h1: "Greece Gulet Itineraries: 7-Night Routes",
    description: "Gulet cruise itineraries in Greece: South and North Dodecanese routes from Rhodes and Kos, with Symi, Nisyros, Patmos and more.",
  },
  croatia: {
    title: "Gulet Cruise in Croatia: Split & Dubrovnik Routes",
    h1: "Gulet Cruise in Croatia",
    description: "7-night gulet cruise itineraries in Croatia between Split and Dubrovnik: Hvar, Brač, Korčula, Mljet and the Elafiti islands.",
  },
};

export async function generateMetadata({ params }: PageProps<"/itineraries/[country]">): Promise<Metadata> {
  const { country } = await params;
  const s = SEO[country];
  return { title: { absolute: `${s.title} | eBlueCruise` }, description: s.description, alternates: { canonical: `/itineraries/${country}` } };
}

export default async function CountryItinerariesPage({ params }: PageProps<"/itineraries/[country]">) {
  const { country } = await params;
  const s = SEO[country];
  if (!s) notFound();
  const ports = portsIn(country);
  return (
    <>
      <PageHero
        title={s.h1}
        crumbs={[
          { label: "Itineraries", href: "/itineraries" },
          { label: countryName(country), href: `/itineraries/${country}` },
        ]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article>
          <Prose>{countryIntro(country)}</Prose>
          <p className="mt-6 rounded-xl bg-cream-100 p-4 text-slate-700">
            New to the {countryName(country) === "Turkey" ? "Turkish" : countryName(country) === "Greece" ? "Greek" : "Croatian"} coast? Our{" "}
            <Link href={`/places-to-visit/${country}`} className="font-semibold text-sea-700 underline">
              {country === "turkey" ? "guide to sailing the Turkish coast" : `blue cruise ${countryName(country)} guide`}
            </Link>{" "}
            covers the islands and bays, the best months to sail and how a gulet charter works, before you pick a route below.
            {country !== "turkey" && (
              <>
                {" "}To compare boats for {country === "greece" ? "a private gulet cruise" : "gulet cruises"} in every country, see our{" "}
                <Link href="/gulet-charter" className="font-semibold text-sea-700 underline">gulet charter</Link> page.
              </>
            )}
            {country === "turkey" && (
              <>
                {" "}Not sure which week suits you? Read{" "}
                <Link href="/blog/how-to-choose-a-7-night-gulet-route-turkey" className="font-semibold text-sea-700 underline">
                  how to choose a 7-night gulet route
                </Link>
                .
              </>
            )}
          </p>
          {country === "turkey" && (
            <section className="mt-12">
              <h2 className="mb-4 font-display text-2xl font-bold text-sea-900">Choose your departure port</h2>
              <PortHubCards />
            </section>
          )}
          {ports.map((p) => (
            <section key={p} className="mt-12">
              <div className="mb-4 flex items-end justify-between">
                <h2 className="font-display text-2xl font-bold text-sea-900">Gulet Itineraries from {portName(p)}</h2>
                <Link href={`/itineraries/${country}/${p}`} className="text-sm font-semibold text-sea-700 hover:underline">
                  {portName(p)} routes →
                </Link>
              </div>
              {country === "turkey" && p === "bodrum" && (
                <p className="mb-4 text-slate-700">
                  For gulets, weekly prices and the best bays from this port, see our{" "}
                  <Link href="/itineraries/turkey/bodrum" className="font-semibold text-sea-700 underline">Bodrum blue cruise</Link> guide.
                  Looking for boat hire in Bodrum, or a boat rental in Bodrum? A gulet is a private boat for your group with its own captain and
                  crew, usually booked by the week and in spring and autumn also for 3 nights.
                </p>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                {routesIn(country, p).map((r) => <RouteCard key={r.slug} route={r} />)}
              </div>
            </section>
          ))}
          <PinImage id={`itineraries/${country}`} />
        </article>
        <aside className="space-y-6">
          <SidebarSearch country={country} />
          <div className="space-y-6 lg:sticky lg:top-24">
          <QuoteCta interest={`Blue cruise in ${countryName(country)}`} />
          </div>
        </aside>
      </div>
    </>
  );
}
