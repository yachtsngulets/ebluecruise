import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { RouteCard } from "@/components/RouteCard";
import { QuoteCta } from "@/components/QuoteCta";
import { countryName, getRoute, portName, routeHref, routes, routesIn } from "@/lib/content";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return routes.map((r) => ({ country: r.country, port: r.port, slug: r.slug }));
}

type P = PageProps<"/itineraries/[country]/[port]/[slug]">;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { country, port, slug } = await params;
  const r = getRoute(country, port, slug);
  if (!r) return {};
  return { title: { absolute: `${r.seoTitle} | ebluecruise` }, description: r.seoDescription, alternates: { canonical: routeHref(r) } };
}

export default async function RoutePage({ params }: P) {
  const { country, port, slug } = await params;
  const r = getRoute(country, port, slug);
  if (!r) notFound();
  const others = routesIn(country, port).filter((x) => x.slug !== r.slug).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: r.h1,
    description: r.seoDescription,
    url: site.url + routeHref(r),
    touristType: "Blue cruise / gulet charter",
    itinerary: {
      "@type": "ItemList",
      itemListElement: r.days.map((d) => ({ "@type": "ListItem", position: d.day, name: `Day ${d.day}: ${d.title}`, description: d.text })),
    },
    provider: { "@type": "TravelAgency", name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        title={r.h1}
        subtitle={`${r.nights} nights / ${r.nights + 1} days · ${r.roundTrip ? `Round trip from ${r.startPort}` : `One way: ${r.startPort} → ${r.endPort}`}`}
        crumbs={[
          { label: "Itineraries", href: "/itineraries" },
          { label: countryName(country), href: `/itineraries/${country}` },
          { label: portName(port), href: `/itineraries/${country}/${port}` },
          { label: r.name, href: routeHref(r) },
        ]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article>
          <p className="text-lg leading-relaxed">{r.intro}</p>
          <h2 className="mt-10 font-display text-3xl font-bold text-sea-900">Day-by-Day Itinerary</h2>
          <ol className="mt-6 space-y-6 border-l-2 border-sun-400 pl-6">
            {r.days.map((d) => (
              <li key={d.day} className="relative">
                <span className="absolute -left-[37px] flex h-6 w-6 items-center justify-center rounded-full bg-sea-700 text-xs font-bold text-white">
                  {d.day}
                </span>
                <h3 className="font-bold text-sea-900">Day {d.day}: {d.title}</h3>
                <p className="mt-1 leading-relaxed text-slate-700">{d.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 rounded-lg bg-cream-100 p-4 text-sm">
            Itineraries are a guide. Your captain may adjust the daily route for weather and sea conditions, and private charters
            can be tailored to your group.
          </p>
        </article>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <QuoteCta interest={r.h1} title="Book this route" />
        </aside>
      </div>
      {others.length > 0 && (
        <section className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-6 font-display text-2xl font-bold text-sea-900">More Routes from {portName(port)}</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{others.map((x) => <RouteCard key={x.slug} route={x} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
