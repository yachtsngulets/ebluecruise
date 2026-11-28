import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { PageHero } from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { QuoteCta } from "@/components/QuoteCta";
import { RouteCard } from "@/components/RouteCard";
import { countryName, getPlace, placeHref, places, routes } from "@/lib/content";

export function generateStaticParams() {
  return places.filter((p) => !p.isCountry).map((p) => ({ country: p.country, place: p.slug }));
}

type P = PageProps<"/places-to-visit/[country]/[place]">;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { country, place } = await params;
  const p = getPlace(country, place);
  if (!p) return {};
  return { title: { absolute: `${p.seoTitle} | ebluecruise` }, description: p.seoDescription, alternates: { canonical: placeHref(p) } };
}

export default async function PlacePage({ params }: P) {
  const { country, place } = await params;
  const p = getPlace(country, place);
  if (!p) notFound();
  const needle = p.name.toLowerCase();
  const related = routes
    .filter((r) => r.port === p.slug || r.intro.toLowerCase().includes(needle) || r.days.some((d) => d.title.toLowerCase().includes(needle)))
    .slice(0, 4);
  return (
    <>
      <FaqJsonLd faq={p.faq} />
      <PageHero
        title={p.h1}
        crumbs={[
          { label: "Places to Visit", href: "/places-to-visit" },
          { label: countryName(country), href: `/places-to-visit/${country}` },
          { label: p.name, href: placeHref(p) },
        ]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article><Prose>{p.body}</Prose></article>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <QuoteCta interest={`Blue cruise to ${p.name}`} title={`Visit ${p.name} by gulet`} />
          <Link href={`/places-to-visit/${country}`} className="block text-sm font-semibold text-sea-700 hover:underline">
            ← More places in {countryName(country)}
          </Link>
        </aside>
      </div>
      {related.length > 0 && (
        <section className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-6 font-display text-2xl font-bold text-sea-900">Blue Cruise Routes Visiting {p.name}</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{related.map((r) => <RouteCard key={r.slug} route={r} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
