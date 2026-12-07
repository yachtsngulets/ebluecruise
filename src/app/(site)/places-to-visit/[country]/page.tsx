import type { Metadata } from "next";
import { SidebarSearch } from "@/components/SidebarSearch";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { PlaceCard } from "@/components/PlaceCard";
import { Prose } from "@/components/Prose";
import { BrokerCard } from "@/components/BrokerCard";
import { CabinCruiseCard } from "@/components/CabinCruiseCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { RouteCard } from "@/components/RouteCard";
import { YachtCard } from "@/components/YachtCard";
import { cabinCruises } from "@/lib/cabin-cruises";
import { countries, countryName, getCountryPlace, placesIn, routesIn, yachts } from "@/lib/content";

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/places-to-visit/[country]">): Promise<Metadata> {
  const { country } = await params;
  const p = getCountryPlace(country);
  const n = countryName(country);
  return {
    title: { absolute: country === "turkey" ? "Blue Cruise Turkey: Routes, Bays, Seasons & Gulet Charter | eBlueCruise" : `${p?.seoTitle ?? `${n} Blue Cruise Destinations`} | eBlueCruise` },
    description: p?.seoDescription ?? `The best places to visit on a blue cruise in ${n}.`,
    alternates: { canonical: `/places-to-visit/${country}` },
  };
}

export default async function CountryPlacesPage({ params }: PageProps<"/places-to-visit/[country]">) {
  const { country } = await params;
  if (!countries.some((c) => c.slug === country)) notFound();
  const p = getCountryPlace(country);
  const n = countryName(country);
  const list = placesIn(country);
  const fleet = yachts.filter((y) => y.country === country && y.category !== "bareboat" && y.category !== "catamaran" && y.images.length);
  const boats = [0, 1, 2, 3, 4, 5].map((k) => fleet[Math.floor((k * fleet.length) / 6)]).filter((y, i, a) => y && a.indexOf(y) === i);
  const cabins = cabinCruises.filter((c) => c.region.toLowerCase() === country).slice(0, 2);
  const itins = routesIn(country).slice(0, 2);
  return (
    <>
      <PageHero
        title={p?.h1 ?? `${n} Blue Cruise Destinations`}
        crumbs={[{ label: "Places to Visit", href: "/places-to-visit" }, { label: n, href: `/places-to-visit/${country}` }]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article>
          {p ? <Prose>{p.body}</Prose> : <p className="text-lg text-slate-700">Our detailed {n} destination guides are on the way. Meanwhile, here are the yachts and routes our guests love most in {n}.</p>}
          <div className="mt-10"><NewsletterBox source={`places-${country}`} /></div>
          {list.length > 0 && (
            <>
              <h2 className="mt-12 mb-5 font-display text-2xl font-bold text-sea-900">Places to Visit in {n}</h2>
              <div className="grid gap-5 sm:grid-cols-2">{list.map((x) => <PlaceCard key={x.slug} place={x} />)}</div>
            </>
          )}
          {itins.length > 0 && (
            <>
              <h2 className="mt-12 mb-5 font-display text-2xl font-bold text-sea-900">Popular {n} blue cruise routes</h2>
              <div className="grid gap-5 sm:grid-cols-2">{itins.map((r) => <RouteCard key={r.slug} route={r} />)}</div>
            </>
          )}
          {cabins.length > 0 && (
            <>
              <h2 className="mt-12 mb-5 font-display text-2xl font-bold text-sea-900">Cabin cruises in {n}</h2>
              <div className="grid gap-5 sm:grid-cols-2">{cabins.map((c) => <CabinCruiseCard key={c.slug} cruise={c} />)}</div>
            </>
          )}
        </article>
        <aside className="space-y-6">
          <SidebarSearch country={country} />
          <div className="space-y-6 lg:sticky lg:top-24">
          <BrokerCard />
          <Link href={`/itineraries/${country}`} className="block rounded-xl border border-sea-100 bg-white p-5 font-semibold text-sea-700 hover:shadow">
            See {n} blue cruise itineraries →
          </Link>
          </div>
        </aside>
      </div>
      {boats.length > 0 && (
        <section className="bg-cream-100 py-14">
          <div className="mx-auto max-w-6xl px-4">
            <p className="text-sm font-bold uppercase tracking-widest text-coral-500">Charter in {n}</p>
            <h2 className="mt-1 font-display text-3xl font-bold text-sea-900">Yachts for a blue cruise in {n}</h2>
            <p className="mt-2 max-w-2xl text-slate-600">From classic wooden gulets to modern motor yachts, every boat personally inspected. Ask for this week&apos;s availability.</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{boats.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}</div>
            <div className="mt-6 text-center">
              <Link href={`/all-boats?country=${country}`} className="font-semibold text-sea-700 hover:underline">See all {fleet.length} {n} yachts →</Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
