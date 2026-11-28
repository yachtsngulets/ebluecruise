import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { PlaceCard } from "@/components/PlaceCard";
import { Prose } from "@/components/Prose";
import { QuoteCta } from "@/components/QuoteCta";
import { countries, countryName, getCountryPlace, placesIn } from "@/lib/content";

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/places-to-visit/[country]">): Promise<Metadata> {
  const { country } = await params;
  const p = getCountryPlace(country);
  const n = countryName(country);
  return {
    title: { absolute: `${p?.seoTitle ?? `${n} Blue Cruise Destinations`} | ebluecruise` },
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
  return (
    <>
      <PageHero
        title={p?.h1 ?? `${n} Blue Cruise Destinations`}
        crumbs={[{ label: "Places to Visit", href: "/places-to-visit" }, { label: n, href: `/places-to-visit/${country}` }]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article>
          {p ? <Prose>{p.body}</Prose> : <p>Our {n} destination guides are coming soon.</p>}
          {list.length > 0 && (
            <>
              <h2 className="mt-12 mb-5 font-display text-2xl font-bold text-sea-900">Places to Visit in {n}</h2>
              <div className="grid gap-5 sm:grid-cols-2">{list.map((x) => <PlaceCard key={x.slug} place={x} />)}</div>
            </>
          )}
        </article>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <QuoteCta interest={`Blue cruise in ${n}`} />
          <Link href={`/itineraries/${country}`} className="block rounded-xl border border-sea-100 bg-white p-5 font-semibold text-sea-700 hover:shadow">
            See {n} blue cruise itineraries →
          </Link>
        </aside>
      </div>
    </>
  );
}
