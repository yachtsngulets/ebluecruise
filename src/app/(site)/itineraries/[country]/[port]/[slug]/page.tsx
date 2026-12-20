import { QuestionAnswers } from "@/components/QuestionAnswers";
import { PinImage } from "@/components/PinImage";
import { InlineLinks, stripLinks } from "@/components/InlineLinks";
import type { Metadata } from "next";
import { SidebarSearch } from "@/components/SidebarSearch";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Moon, MapPin, Flag, Repeat, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { TrustBar } from "@/components/TrustBar";
import { YachtCard } from "@/components/YachtCard";
import { RouteCard } from "@/components/RouteCard";
import { guideAnchor, TRAVEL_PORTS } from "@/lib/internal-links";
import { GREEK_ISLANDS_SHORT } from "@/lib/greek-islands-rule";
import { GreekClearedExamples } from "@/components/GreekCleared";
import { boatsForRoute, countryName, getPlace, placeHref, getRoute, portName, routeHref, routes, routesIn, type Route } from "@/lib/content";
import { site } from "@/lib/site";
import routeMaps from "@/content/route-maps.json";

export function generateStaticParams() {
  return routes.map((r) => ({ country: r.country, port: r.port, slug: r.slug }));
}

type P = PageProps<"/itineraries/[country]/[port]/[slug]">;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { country, port, slug } = await params;
  const r = getRoute(country, port, slug);
  if (!r) return {};
  return { title: { absolute: `${r.seoTitle} | eBlueCruise` }, description: r.seoDescription, alternates: { canonical: routeHref(r) } };
}

/** One contextual link per route page to the page that owns its keyword, with rotating anchors. */
const TR_LINES = [
  "Compare it with every other [gulet cruise in Turkey](/itineraries/turkey) on our site.",
  "See all our [Turkish gulet cruises](/itineraries/turkey) side by side.",
  "Browse all [7-night gulet cruise routes in Turkey](/itineraries/turkey).",
  "More routes: [gulet cruise Turkey](/itineraries/turkey) itineraries from five ports.",
];
const GEN_LINES = [
  "Compare boats for [gulet cruises](/gulet-charter) in Turkey, Greece and Croatia.",
  "Planning [a private gulet cruise](/gulet-charter)? Compare every boat we offer.",
  "See every boat for a [gulet charter](/gulet-charter) on our site.",
];
function routeHubLine(r: Route) {
  const i = routes.filter((x) => x.country === r.country).findIndex((x) => x.slug === r.slug);
  return r.country === "turkey" ? TR_LINES[i % TR_LINES.length] : GEN_LINES[i % GEN_LINES.length];
}

export default async function RoutePage({ params }: P) {
  const { country, port, slug } = await params;
  const r = getRoute(country, port, slug);
  if (!r) notFound();
  const others = routesIn(country, port).filter((x) => x.slug !== r.slug).slice(0, 4);
  const reverse = r.roundTrip ? undefined : routes.find((x) => x.country === r.country && x.startPort === r.endPort && x.endPort === r.startPort && !x.roundTrip);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: r.h1,
    description: r.seoDescription,
    url: site.url + routeHref(r),
    touristType: "Blue cruise / gulet charter",
    itinerary: {
      "@type": "ItemList",
      itemListElement: r.days.map((d) => ({ "@type": "ListItem", position: d.day, name: `Day ${d.day}: ${d.title}`, description: stripLinks(d.text) })),
    },
    provider: { "@type": "TravelAgency", name: site.name, url: site.url },
  };

  const boats = boatsForRoute(r);
  const mapVersion = (routeMaps as Record<string, string>)[r.slug];
  const hasMap = Boolean(mapVersion);
  const mapSrc = `/maps/${r.slug}.svg?v=${mapVersion}`;
  const quoteHref = `/get-a-quote?interest=${encodeURIComponent(r.h1)}`;
  const facts = [
    { Icon: Moon, label: "Duration", value: `${r.nights} nights / ${r.nights + 1} days` },
    { Icon: r.roundTrip ? Repeat : ArrowRight, label: "Route type", value: r.roundTrip ? "Round trip" : "One way" },
    { Icon: MapPin, label: "Embarkation", value: `${r.startPort}, around 15:30` },
    { Icon: Flag, label: "Disembarkation", value: `${r.endPort}, 09:00–10:00` },
  ];
  const mid = Math.ceil(r.days.length / 2);
  const Day = ({ d }: { d: (typeof r.days)[number] }) => (
    <li id={`day-${d.day}`} className="relative scroll-mt-24">
      <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full bg-sea-700 text-sm font-bold text-white ring-4 ring-cream-50">
        {d.day}
      </span>
      <div className="rounded-2xl border border-sea-100 bg-white p-5 shadow-sm">
        <h3 className="font-display text-xl font-bold text-sea-900">Day {d.day}: {d.title}</h3>
        <p className="mt-2 leading-relaxed text-slate-700"><InlineLinks text={d.text} className="font-semibold text-sea-700 underline" /></p>
      </div>
    </li>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-gradient-to-br from-sea-950 via-sea-900 to-sea-700 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10">
          <Breadcrumbs
            items={[
              { label: "Itineraries", href: "/itineraries" },
              { label: countryName(country), href: `/itineraries/${country}` },
              { label: portName(port), href: `/itineraries/${country}/${port}` },
              { label: r.name, href: routeHref(r) },
            ]}
          />
          <div className={`mt-6 grid gap-8 ${hasMap ? "lg:grid-cols-[1fr_440px]" : "lg:grid-cols-[1fr_320px]"} lg:items-end`}>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-sun-400">Blue cruise itinerary · {countryName(country)}</p>
              <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">{r.h1}</h1>
              <p className="mt-4 max-w-2xl text-lg text-white/85"><InlineLinks text={r.intro} className="font-semibold text-sun-400 underline" /></p>
            </div>
            <div className="flex flex-col gap-3">
              {hasMap && (
                <a href={mapSrc} target="_blank" className="mb-2 block overflow-hidden rounded-2xl border-4 border-white/15 shadow-2xl" title="Open the route map">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mapSrc} alt={`Route map: ${r.name}`} width={720} height={540} className="block h-auto w-full" />
                </a>
              )}
              <Link href={quoteHref} className="rounded-full bg-sun-400 py-3 text-center font-bold uppercase text-sea-950 hover:bg-sun-500">
                Get a Quote for This Route
              </Link>
              <a href="#yachts" className="rounded-full border-2 border-white py-3 text-center font-bold uppercase hover:bg-white hover:text-sea-900">
                Yachts for This Route
              </a>
            </div>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(({ Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-4">
                <Icon className="text-sun-400" size={24} />
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/70">{label}</p>
                  <p className="font-bold">{value}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {r.days.map((d) => (
              <a key={d.day} href={`#day-${d.day}`} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold hover:bg-white hover:text-sea-900">
                Day {d.day}: {d.title.split(/[,&(]/)[0].trim()}
              </a>
            ))}
          </div>
        </div>
      </section>
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_340px]">
        <article>
          <h2 className="font-display text-3xl font-bold text-sea-900">Day-by-Day Itinerary</h2>
          <p className="mt-3 text-slate-700">
            <InlineLinks text={routeHubLine(r)} className="font-semibold text-sea-700 underline" />
          </p>
          <ol className="mt-8 space-y-6 border-l-2 border-sun-400 pl-8">
            {r.days.slice(0, mid).map((d) => <Day key={d.day} d={d} />)}
          </ol>
          <div className="my-10"><NewsletterBox source={`route:${r.slug}`} /></div>
          <ol className="space-y-6 border-l-2 border-sun-400 pl-8">
            {r.days.slice(mid).map((d) => <Day key={d.day} d={d} />)}
          </ol>
          {r.country === "turkey" && r.slug.includes("dodecanese") && (
            <>
              <p className="mt-8 text-slate-700">{GREEK_ISLANDS_SHORT}</p>
              <GreekClearedExamples port={r.port} className="mt-3 text-slate-700" />
            </>
          )}
          <p className="mt-8 rounded-xl bg-cream-100 p-4 text-sm">
            Itineraries are a guide. Your captain may adjust the daily route for weather and sea conditions, and private charters
            can be tailored to your group.
          </p>
          {r.country === "turkey" && TRAVEL_PORTS.includes(r.port) && (() => {
            const g = getPlace("turkey", r.port);
            if (!g) return null;
            const a = guideAnchor(g.name, routesIn("turkey", r.port).findIndex((x) => x.slug === r.slug) + 1);
            return (
              <p className="mt-4 text-slate-700">
                {a.pre}<Link href={placeHref(g)} className="font-semibold text-sea-700 underline">{a.text}</Link>{a.post}
              </p>
            );
          })()}
          <QuestionAnswers items={r.questions} />
          {reverse && (
            <p className="mt-4 text-slate-700">
              Prefer the other direction? See the{" "}
              <Link href={routeHref(reverse)} className="font-semibold text-sea-700 underline">{reverse.h1}</Link>.
            </p>
          )}
          <PinImage id={r.slug} />
        </article>
        <aside className="space-y-6">
          <SidebarSearch country={country} port={port} />
          <div className="lg:sticky lg:top-24">
            <BrokerCard />
          </div>
        </aside>
      </div>

      <section id="yachts" className="scroll-mt-20 bg-cream-100 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm font-bold uppercase tracking-widest text-coral-500">Departing {r.startPort}</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-sea-900">Yachts for the {r.name} Route</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{boats.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}</div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="py-14">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-6 font-display text-2xl font-bold text-sea-900">More Routes from {portName(port)}</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{others.map((x) => <RouteCard key={x.slug} route={x} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
