import type { Metadata } from "next";
import { SidebarSearch } from "@/components/SidebarSearch";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { InfoTiles, anchorId, tileFor } from "@/components/InfoTiles";
import { Prose } from "@/components/Prose";
import { extRel } from "@/lib/ext-link";
import { ReadMore } from "@/components/ReadMore";
import { NewsletterBox } from "@/components/NewsletterBox";
import { RouteCard } from "@/components/RouteCard";
import { TrustBar } from "@/components/TrustBar";
import { YachtCard } from "@/components/YachtCard";
import { ExploreLinks } from "@/components/ExploreLinks";
import { placeLinks } from "@/lib/internal-links";
import placeMaps from "@/content/place-maps.json";
import placePhotos from "@/content/place-photos.json";
import { PhotoFigure } from "@/components/PhotoFigure";
import type { BayImage } from "@/lib/bays";

const photosFor = (slug: string) => (placePhotos as Record<string, BayImage[]>)[slug] ?? [];
import { BayPage } from "@/components/BayPage";
import { bayHref, bays, baysForGuide, getBay } from "@/lib/bays";
import { countryName, getPlace, placeHref, places, placesIn, routes, yachtsNear } from "@/lib/content";

export function generateStaticParams() {
  return [
    ...places.filter((p) => !p.isCountry).map((p) => ({ country: p.country, place: p.slug })),
    ...bays.map((b) => ({ country: b.country, place: b.slug })),
  ];
}

type P = PageProps<"/places-to-visit/[country]/[place]">;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { country, place } = await params;
  const bay = getBay(country, place);
  if (bay) return { title: { absolute: bay.seoTitle }, description: bay.seoDescription, alternates: { canonical: bayHref(bay) } };
  const p = getPlace(country, place);
  if (!p) return {};
  const photo = photosFor(p.slug)[0];
  return {
    title: { absolute: `${p.seoTitle} | eBlueCruise` },
    description: p.seoDescription,
    alternates: { canonical: placeHref(p) },
    openGraph: photo ? { images: [{ url: photo.src, width: photo.width, height: photo.height, alt: photo.alt }] } : undefined,
  };
}

export default async function PlacePage({ params }: P) {
  const { country, place } = await params;
  const bay = getBay(country, place);
  if (bay) return <BayPage bay={bay} />;
  const p = getPlace(country, place);
  if (!p) notFound();
  const nearbyBays = baysForGuide(p.slug);

  const intro = p.body.split(/\n## /)[0].trim();
  const mapVersion = (placeMaps as Record<string, string>)[p.slug];
  const mapSrc = `/maps/place-${p.slug}.svg?v=${mapVersion}`;
  const needle = p.name.toLowerCase();
  const related = routes
    .filter((r) => r.port === p.slug || r.slug.includes(p.slug) || r.intro.toLowerCase().includes(needle) || r.days.some((d) => d.title.toLowerCase().includes(needle)))
    .slice(0, 4);
  // Places without their own fleet show boats from the nearest base; each place starts at a different boat.
  const base = ({ gokova: "bodrum", kas: "fethiye", bozburun: "marmaris" } as Record<string, string>)[p.slug] ?? p.slug;
  const near = yachtsNear(country, base, 12);
  const offset = (placesIn(country).findIndex((x) => x.slug === p.slug) % 4) * 3;
  const boats = [...near.slice(offset), ...near.slice(0, offset)].slice(0, 3);
  const half = Math.ceil(p.faq.length / 2);

  const Section = ({ f }: { f: { q: string; a: string; more?: string } }) => {
    const { Icon, label } = tileFor(f.q);
    return (
      <section id={anchorId(f.q)} className="scroll-mt-24 rounded-2xl border border-sea-100 bg-white p-6 shadow-sm">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral-500">
          <Icon size={16} /> {label}
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-sea-900">{f.q}</h2>
        <p className="mt-3 leading-relaxed text-slate-700">{f.a}</p>
        {f.more && (
          <ReadMore collapsed="9rem" className="mt-3">
            <Prose>{f.more}</Prose>
          </ReadMore>
        )}
      </section>
    );
  };

  return (
    <>
      <FaqJsonLd faq={p.faq.filter((f) => f.schema !== false).map(({ q, a }) => ({ q, a }))} />
      <section className="bg-gradient-to-br from-sea-950 via-sea-900 to-sea-700 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10">
          <Breadcrumbs
            items={[
              { label: "Places to Visit", href: "/places-to-visit" },
              { label: countryName(country), href: `/places-to-visit/${country}` },
              { label: p.name, href: placeHref(p) },
            ]}
          />
          <div className={`mt-6 grid gap-8 ${mapVersion ? "lg:grid-cols-[1fr_440px]" : "lg:grid-cols-[1fr_340px]"} lg:items-end`}>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-sun-400">Blue cruise destination · {countryName(country)}</p>
              <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">{p.h1}</h1>
              <p className="mt-4 max-w-2xl text-lg text-white/85">
                {intro.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
                  const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
                  return m ? <Link key={i} href={m[2]} rel={extRel(m[2])} className="font-semibold text-sun-400 underline">{m[1]}</Link> : part;
                })}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {mapVersion && (
                <a href={mapSrc} target="_blank" className="mb-2 block overflow-hidden rounded-2xl border-4 border-white/15 shadow-2xl" title={`Open the map of ${p.name}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mapSrc} alt={`Map showing where ${p.name} is`} width={720} height={540} className="block h-auto w-full" />
                </a>
              )}
              <Link href={`/get-a-quote?interest=${encodeURIComponent(`Blue cruise to ${p.name}`)}`} className="rounded-full bg-sun-400 py-3 text-center font-bold uppercase text-sea-950 hover:bg-sun-500">
                Plan My {p.name} Cruise
              </Link>
              <a href="#yachts" className="rounded-full border-2 border-white py-3 text-center font-bold uppercase hover:bg-white hover:text-sea-900">
                See Available Yachts
              </a>
            </div>
          </div>
          <p className="mb-3 mt-10 text-sm font-semibold text-white/70">{p.name} at a glance. Tap a box to jump to the details.</p>
          <InfoTiles items={p.faq} />
        </div>
      </section>
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          {photosFor(p.slug)[0] && <PhotoFigure im={photosFor(p.slug)[0]} first />}
          {p.faq.slice(0, half).map((f) => <Section key={f.q} f={f} />)}
          <NewsletterBox source={`place:${p.slug}`} />
          {p.faq.slice(half).map((f) => <Section key={f.q} f={f} />)}
          {nearbyBays.length > 0 && (
            <section className="rounded-2xl border border-sea-100 bg-white p-6 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-sea-900">Bays and islands near {p.name}</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {nearbyBays.map((b) => (
                  <li key={b.slug}>
                    <Link href={bayHref(b)} className="font-semibold text-sea-700 underline">{b.name} by gulet</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {country === "turkey" && ["bodrum", "marmaris", "gocek", "fethiye"].includes(p.slug) && (
            <p className="text-slate-700">
              Ready to sail? See the routes, boats and weekly prices for a{" "}
              <Link href={`/itineraries/turkey/${p.slug}`} className="font-semibold text-sea-700 underline">blue voyage from {p.name}</Link>.
            </p>
          )}
          <ExploreLinks title={`Plan your cruise from ${p.name}`} items={placeLinks(p)} />
        </div>
        <aside className="space-y-6">
          <SidebarSearch country={country} />
          <div className="lg:sticky lg:top-24">
            <BrokerCard />
          </div>
        </aside>
      </div>

      <section id="yachts" className="scroll-mt-20 bg-cream-100 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm font-bold uppercase tracking-widest text-coral-500">Charter from {countryName(country)}</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-sea-900">Yachts to Explore {p.name}</h2>
          <p className="mt-2 max-w-2xl text-slate-600">Hand-picked, personally inspected boats that sail these waters. Ask for this week&apos;s availability and price.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{boats.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}</div>
          <div className="mt-6 text-center">
            <Link href={`/all-boats?country=${country}`} className="font-semibold text-sea-700 hover:underline">See all {countryName(country)} yachts →</Link>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-14">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-6 font-display text-3xl font-bold text-sea-900">Blue Cruise Routes Visiting {p.name}</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{related.map((r) => <RouteCard key={r.slug} route={r} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
