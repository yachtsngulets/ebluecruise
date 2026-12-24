import { qaSchema } from "@/components/QuestionAnswers";
import { InlineLinks } from "@/components/InlineLinks";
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
import { cabinCruises, cabinHref } from "@/lib/cabin-cruises";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { bayHref, bays } from "@/lib/bays";
import { euro, getPrice } from "@/lib/prices";
import { countries, routeHref, countryName, getCountryPlace, placesIn, portName, routesIn, yachts } from "@/lib/content";
import { Money } from "@/components/Money";
import { GREEK_ISLANDS_RULE } from "@/lib/greek-islands-rule";
import { GreekClearedExamples } from "@/components/GreekCleared";
import { alternatesFor } from "@/i18n/config";

/** Puts `body: true` FAQ items as H3s at the end of the first section of the markdown (they stay in the FAQPage). */
const withBodyQs = (md: string, faq: { q: string; a: string; body?: boolean }[]) => {
  const qs = faq.filter((f) => f.body).map((f) => `### ${f.q}\n\n${f.a}\n`).join("\n");
  if (!qs) return md;
  const i = md.indexOf("\n## ", 1);
  return i < 0 ? `${md}\n\n${qs}` : `${md.slice(0, i)}\n\n${qs}${md.slice(i)}`;
};
const TR_WHEN = "\n## When is the best time for a blue cruise in Turkey?";
const GR_PLAN = "\n## Plan Your Greek Island Adventure";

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
    alternates: country === "turkey" ? alternatesFor("turkey", "en") : { canonical: `/places-to-visit/${country}` },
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
          {p && country === "turkey" && p.body.includes(TR_WHEN) ? (
            <>
              <Prose>{p.body.split(TR_WHEN)[0]}</Prose>
              {itins.length > 0 && (
                <>
                  <h2 className="mt-12 mb-5 font-display text-2xl font-bold text-sea-900">Popular {n} blue cruise routes</h2>
                  <div className="grid gap-5 sm:grid-cols-2">{itins.map((r) => <RouteCard key={r.slug} route={r} />)}</div>
                  <p className="mt-4 text-slate-700">
                    These are two of our{" "}
                    <Link href="/itineraries/turkey" className="font-semibold text-sea-700 underline">7-night gulet cruise routes in Turkey</Link>; the full list starts from five ports.
                  </p>
                </>
              )}
              <TurkeyPrices />
              <div className="mt-10">
                <Prose>{withBodyQs(TR_WHEN.trim() + p.body.split(TR_WHEN)[1], p.faq)}</Prose>
              </div>
            </>
          ) : p && country === "greece" && p.body.includes(GR_PLAN) ? (
            <>
              <Prose>{p.body.split(GR_PLAN)[0]}</Prose>
              <h2 className="mt-12 mb-5 font-display text-2xl font-bold text-sea-900">Popular Greece blue cruise routes</h2>
              <div className="grid gap-5 sm:grid-cols-2">{routesIn("greece").map((r) => <RouteCard key={r.slug} route={r} />)}</div>
              <GreeceSales />
              <div className="mt-10">
                <Prose>{GR_PLAN.trim() + p.body.split(GR_PLAN)[1]}</Prose>
              </div>
              <GreeceFaq />
            </>
          ) : p ? <Prose>{p.body}</Prose> : <p className="text-lg text-slate-700">Our detailed {n} destination guides are on the way. Meanwhile, here are the yachts and routes our guests love most in {n}.</p>}
          {country === "croatia" && <CroatiaSales />}
          {p && p.faq.length > 0 && (
            <div className="prose-ebc mt-10">
              <FaqJsonLd faq={qaSchema(p.faq)} />
              <h2>{n} blue cruise FAQ</h2>
              {p.faq.filter((f) => !f.body).map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p><InlineLinks text={f.a} /></p>
                </div>
              ))}
            </div>
          )}
          {country === "turkey" && <DestinationJsonLd country="turkey" places={[...list, ...bays.filter((b) => b.country === "turkey").map((b) => ({ slug: b.slug, name: b.name, lat: b.lat, lng: b.lng }))]} description={p?.seoDescription ?? ""} />}
          {country === "greece" && <DestinationJsonLd country="greece" places={list} description={p?.seoDescription ?? ""} />}
          <div className="mt-10"><NewsletterBox source={`places-${country}`} /></div>
          {list.length > 0 && (
            <>
              <h2 className="mt-12 mb-5 font-display text-2xl font-bold text-sea-900">Places to Visit in {n}</h2>
              <div className="grid gap-5 sm:grid-cols-2">{list.map((x) => <PlaceCard key={x.slug} place={x} />)}</div>
            </>
          )}
          {bays.some((b) => b.country === country) && (
            <>
              <h2 className="mt-12 mb-5 font-display text-2xl font-bold text-sea-900">Bays and islands by gulet</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {bays.filter((b) => b.country === country).map((b) => (
                  <li key={b.slug}>
                    <Link href={bayHref(b)} className="font-semibold text-sea-700 underline">{b.name} by gulet</Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          {itins.length > 0 && country !== "turkey" && country !== "greece" && (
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
              {country === "turkey" && (
                <p className="mt-2 text-sm text-slate-600">
                  Comparing boats by port and budget? See our guide to{" "}
                  <Link href="/yacht-charter-turkey" className="font-semibold text-sea-700 underline">private yacht charter in Turkey</Link>.
                </p>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

/** Turkey: weekly gulet prices by port, from the boat price data (median of each boat's lowest and highest week). */
function TurkeyPrices() {
  const median = (a: number[]) => {
    const s = a.toSorted((x, y) => x - y);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  };
  const rows = yachts
    .filter((y) => y.country === "turkey" && y.type === "Gulet")
    .map((y) => {
      const p = getPrice(y.slug);
      const all = (p?.rows ?? []).map((r) => r.price).filter((x): x is number => !!x);
      return all.length ? { y, low: Math.min(...all), high: Math.max(...all) } : null;
    })
    .filter((r) => r !== null);
  const ports = ["bodrum", "marmaris", "fethiye"].map((port) => {
    const r = rows.filter((x) => x.y.port === port);
    return { port, count: r.length, low: median(r.map((x) => x.low)), high: median(r.map((x) => x.high)) };
  });
  const perPerson = rows.filter((r) => r.y.guests);
  const ppLow = Math.min(...perPerson.map((r) => r.low / r.y.guests!));
  const ppHigh = Math.max(...perPerson.map((r) => r.high / r.y.guests!));
  const round = (n: number, step: number) => Math.round(n / step) * step;
  return (
    <div className="prose-ebc mt-12">
      <h2>Blue cruise prices in Turkey</h2>
      <p>
        These are typical weekly prices for a private gulet with crew, for the whole boat. Each range runs from the median low season week to
        the median high season week of the gulets we list in each port.
      </p>
      <ul>
        {ports.map((x) => (
          <li key={x.port}>
            <Link href={`/itineraries/turkey/${x.port}`}>{portName(x.port)}</Link>: {euro(x.low)} to {euro(x.high)} a week ({x.count} gulets)
          </li>
        ))}
      </ul>
      <p>
        Across all {rows.length} priced gulets in Turkey, that works out at roughly {euro(round(ppLow, 100))} to {euro(round(ppHigh, 100))} per
        person a week on a full boat. On most gulets cruising fuel and port fees are included, while food and drinks are added as a package or
        paid on board. {"Marina entry in Göcek is extra on many boats. On some luxury yachts and motor yachts, and on all bareboats and catamarans, every running cost, cruising fuel included, is paid from an APA; each boat page shows which applies."} Compare boats and prices on our <Link href="/gulet-charter">gulet charter</Link> page, or{" "}
        <Link href="/gulet-price-index">see the full price index</Link> for 2027.
      </p>
    </div>
  );
}

/** TouristDestination schema for a country guide, listing the place and bay guides on the page. */
function DestinationJsonLd({ country, places, description }: { country: "turkey" | "greece"; places: { slug: string; name: string; lat?: number; lng?: number }[]; description: string }) {
  const base = "https://ebluecruise.com";
  const data = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: country === "turkey" ? "Turkey blue cruise coast" : "Greek islands blue cruise",
    description,
    url: `${base}/places-to-visit/${country}`,
    ...(country === "turkey" ? { geo: { "@type": "GeoCoordinates", latitude: 36.8, longitude: 28.5 } } : {}),
    containedInPlace: { "@type": "Country", name: countryName(country) },
    includesAttraction: places.map((x) => ({
      "@type": "TouristAttraction",
      name: x.name,
      url: `${base}/places-to-visit/${country}/${x.slug}`,
      ...(x.lat !== undefined ? { geo: { "@type": "GeoCoordinates", latitude: x.lat, longitude: x.lng } } : {}),
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** Croatia: routes, weekly prices from our boat data, season and a short FAQ. */
function CroatiaSales() {
  const routes = routesIn("croatia");
  const priced = yachts
    .filter((y) => y.country === "croatia")
    .map((y) => getPrice(y.slug))
    .filter((p) => p?.from)
    .map((p) => ({ low: p!.from!, high: Math.max(p!.from!, ...p!.rows.map((r) => r.price ?? 0)) }));
  const lows = priced.map((x) => x.low).toSorted((a, b) => a - b);
  const min = lows[0];
  const max = Math.max(...priced.map((x) => x.high));
  const median = lows[Math.floor(lows.length / 2)];
  const line = (r: (typeof routes)[number]) =>
    `${r.nights} nights, ${r.roundTrip ? "round trip" : `one way to ${r.endPort}`}: ${r.days
      .slice(1, -1)
      .map((d) => d.title.replace(/\s*\(.*?\)/g, "").split(" to ").pop()!.trim())
      .filter((t, i, all) => all.indexOf(t) === i)
      .slice(0, 5)
      .join(", ")}.`;
  const faq = [
    {
      q: "How much does a blue cruise in Croatia cost?",
      a: `Across the ${priced.length} boats we list in Croatia, a private week costs from ${euro(min)} to ${euro(max)} for the whole boat with crew. Half of them start at ${euro(median)} a week or less. In Croatia every running cost is extra, and each boat has its own list of charges; your offer shows them.`,
    },
    {
      q: "Where does a blue cruise in Croatia start?",
      a: "Our Croatia routes start in Split or Dubrovnik. You can sail one way between the two cities, or take a round trip from either of them.",
    },
    {
      q: "Do you need a licence to hire a boat in Croatia?",
      a: "No, not for a crewed gulet or yacht: every boat we list in Croatia comes with its own captain and crew, so no licence is needed for the hire or rental. A skipper licence is only needed for a bareboat, where you sail the boat yourself. See [how to charter](/how-to-charter).",
    },
    {
      q: "What is included when you hire a gulet in Croatia?",
      a: "When you hire a gulet in Croatia, the weekly price covers the boat with its captain and crew. Every running cost is extra, including fuel, port and marina fees and food, and each boat has its own list of charges. Your offer lists every item, so you know the full cost before you book. Read [what APA is](/what-is-apa) and how it works.",
    },
    {
      q: "Does Croatia use the euro?",
      a: "Yes, Croatia uses the euro: it replaced the Croatian kuna on 1 January 2023, when Croatia joined the euro area. Prices on board, in marinas and ashore are in euros, and the weekly prices of all the boats we list in Croatia are shown in euros too. Compare every [gulet route in Croatia](/itineraries/croatia).",
    },
    {
      q: "What food is Croatia famous for?",
      a: "Croatia is famous for Dalmatian dishes such as pašticada, a slow-cooked beef stew served with gnocchi, black risotto made with squid ink, and peka, meat or seafood slow-cooked under an iron bell, as well as grilled fish with local olive oil and garlic. Read more in our [Dubrovnik guide](/places-to-visit/croatia/dubrovnik).",
    },
    {
      q: "When is the best time for a blue cruise in Croatia?",
      a: "Our Croatia boats sail from May to October. High season runs from mid-June to the end of August, and the sea is warmest from July to September. May, June, September and October are quieter and usually cheaper.",
    },
  ];
  return (
    <div className="prose-ebc mt-10">
      <FaqJsonLd faq={qaSchema(faq)} />
      <h2>Blue cruise routes in Croatia</h2>
      <ul>
        {routes.map((r) => (
          <li key={r.slug}>
            <Link href={routeHref(r)}>{r.name}</Link>: {line(r)}
          </li>
        ))}
      </ul>
      <h2>Croatia gulet prices</h2>
      <p>
        Across the {priced.length} gulets, motorsailers and motor yachts we list in Croatia, a private week costs from <strong><Money eur={min} /></strong> to{" "}
        <strong><Money eur={max} /></strong> for the whole boat with crew. Half of them start at <Money eur={median} /> a week or less. {"In Croatia every running cost is extra, and each boat has its own list of charges; your offer shows them."} Read{" "}
        <Link href="/what-is-apa">what APA is and how it works</Link>. Whether you look at it as the hire cost or the rental cost of a boat in
        Croatia, these prices are always for the whole yacht with its captain and crew, never per person.
      </p>
      <h2>When to go</h2>
      <p>
        Our Croatia boats sail from May to October. High season runs from mid-June to the end of August, when prices are highest. The sea is warmest from July to September. May, June, September and October are quieter and usually cheaper.
      </p>
      <h2>Croatia blue cruise questions</h2>
      {faq.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p><InlineLinks text={f.a} /></p>
        </div>
      ))}
    </div>
  );
}

/** Greece: weekly prices from our Greek fleet, 2027 cabin cruise prices and the season. */
function greeceData() {
  const priced = yachts
    .filter((y) => y.country === "greece" && y.type === "Gulet")
    .map((y) => getPrice(y.slug))
    .filter((p) => p?.from)
    .map((p) => ({ low: p!.from!, high: Math.max(p!.from!, ...p!.rows.map((r) => r.price ?? 0)) }));
  const cabins = cabinCruises
    .filter((c) => c.region === "Greece")
    .map((c) => ({ c, min: Math.min(...c.departures.map((d) => d.dbl)), max: Math.max(...c.departures.map((d) => d.dbl)) }));
  return {
    count: priced.length,
    median: priced.map((x) => x.low).toSorted((a, b) => a - b)[Math.floor(priced.length / 2)],
    min: Math.min(...priced.map((x) => x.low)),
    max: Math.max(...priced.map((x) => x.high)),
    cabins,
    cabinFrom: Math.min(...cabins.map((x) => x.min)),
  };
}

function GreeceSales() {
  const g = greeceData();
  return (
    <div className="prose-ebc mt-12">
      <h2>Greece gulet prices</h2>
      <p>
        From our Greek fleet of {g.count} gulets, a private week costs from <strong><Money eur={g.min} /></strong> to{" "}
        <strong><Money eur={g.max} /></strong> for the whole boat with crew, depending on the boat and the month. In Greece, fuel and
        port fees are always paid from an APA on top of the charter price. Read <Link href="/what-is-apa">what APA is and how it works</Link>.
        The hire cost or rental cost of a gulet in Greece is always for the whole boat with crew: half of our Greek gulets start at{" "}
        <Money eur={g.median} /> a week or less.
      </p>
      <p>
        Travelling as two? Our 2027 cabin cruises in Greece last 7 nights, with half board plus a welcome and a farewell dinner. Prices are per
        person in a double cabin, with a port charge paid on top:
      </p>
      <ul>
        {g.cabins.map(({ c, min, max }) => (
          <li key={c.slug}>
            <Link href={cabinHref(c)}>{c.title}</Link>: {euro(min)} to {euro(max)}, port charge {euro(c.portCharge)}
          </li>
        ))}
      </ul>
      <p>
        Compare these with Turkey in our <Link href="/gulet-price-index">gulet price index</Link>.
      </p>
      <h2>When to go</h2>
      <p>
        The blue cruise season in Greece runs from May to October. In July and August the meltemi, a strong northerly summer wind, blows across
        the Cyclades and the Dodecanese, so some sailing days can be windy. June and September are the most balanced months, with warm sea and
        long days.
      </p>
    </div>
  );
}

function GreeceFaq() {
  const g = greeceData();
  const faq = [
    {
      q: "When is the best time for a blue cruise in Greece?",
      a: "June and September are the best months for most guests, with warm sea and long days. The season runs from May to October. In July and August the meltemi wind can blow strongly in the Cyclades and the Dodecanese.",
    },
    {
      q: "How many days is a blue cruise in Greece?",
      a: `Most blue cruises in Greece last 7 nights. All our Greek routes from Kos and Rhodes are one week long, and our cabin cruises from Kos, Rhodes and Corfu also run for 7 nights.`,
    },
    {
      q: "Can you hire a gulet for a Greek island holiday?",
      a: `Yes, you can hire a private gulet for a Greek island holiday. Our ${routesIn("greece").length} Greek routes sail for 7 nights from Kos or Rhodes through the Dodecanese, with a different island or harbour most days, and the whole boat with its captain and crew is yours. Compare every [boat in Greece](/all-boats?country=greece) on our site.`,
    },
    {
      q: "Should I book a cabin cruise or a private gulet in Greece?",
      a: `On a private gulet the whole boat is yours and you plan the route with your captain. On a cabin cruise you book one cabin and share the boat with other guests on a fixed route, from ${euro(g.cabinFrom)} per person for 7 nights.`,
    },
  ];
  return (
    <div className="prose-ebc mt-10">
      <FaqJsonLd faq={qaSchema(faq)} />
      <h2>Greece blue cruise questions</h2>
      {faq.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p><InlineLinks text={f.a} /></p>
          {f.q.startsWith("Can you hire a gulet for a Greek island") && (
            <>
              <p>{GREEK_ISLANDS_RULE}</p>
              <GreekClearedExamples port="mixed" n={4} />
            </>
          )}
        </div>
      ))}
    </div>
  );
}
