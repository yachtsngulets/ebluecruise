import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { YachtCard } from "@/components/YachtCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { BrokerCard } from "@/components/BrokerCard";
import { SidebarSearch } from "@/components/SidebarSearch";
import placeMaps from "@/content/place-maps.json";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { CabinCruiseCard } from "@/components/CabinCruiseCard";
import { routeHref, routesIn, yachts, type Route } from "@/lib/content";
import { euro, getPrice } from "@/lib/prices";
import { getCabinCruise, fromPrice, eur, cabinYear, type CabinCruise } from "@/lib/cabin-cruises";
import { type PortHub } from "@/lib/port-hubs";
import { bayHref, baysForPort } from "@/lib/bays";

const SHOW_BOATS = 9;
const crewed = (c: string) => c !== "bareboat" && c !== "catamaran";

/** One line per route: length, shape and the stops in between. */
function routeLine(r: Route) {
  const stops = r.days
    .slice(1, -1)
    .map((d) => d.title.replace(/ Harbour$/, ""))
    .slice(0, 4)
    .join(", ");
  return `${r.nights} nights, ${r.roundTrip ? "round trip" : `one way to ${r.endPort}`}. ${stops}.`;
}

/** Prices are per week for the whole boat; median of the low-season "from" prices. */
function priceStats(boats: { slug: string; category: string }[]) {
  const rows = boats
    .filter((b) => crewed(b.category))
    .map((b) => getPrice(b.slug))
    .filter((p) => p?.from)
    .map((p) => ({ low: p!.from!, high: Math.max(p!.from!, ...p!.rows.map((r) => r.price ?? 0)) }));
  if (!rows.length) return null;
  const lows = rows.map((r) => r.low).toSorted((a, b) => a - b);
  return {
    count: rows.length,
    min: lows[0],
    max: Math.max(...rows.map((r) => r.high)),
    median: lows[Math.floor(lows.length / 2)],
  };
}

const allInclusive = {
  boats: [
    { name: "Bella Mare", href: "/all-boats/bella-mare", guests: 12, range: "€33,000 to €54,000", months: "April €33,000 · May €40,000 · June €47,000 · July and August €54,000 · September €47,000 · October €40,000" },
    { name: "Wicked Felina", href: "/all-boats/wicked-felina", guests: 10, range: "€21,500 to €27,800", months: "May €21,500 · June €24,300 · July and August €27,800 · September €24,300 · October €21,500 (no April sailings)" },
    { name: "Bodrum Queen", href: "/all-boats/bodrum-queen", guests: 12, range: "€13,750 to €20,750", months: "Depends on the month" },
  ],
  included: [
    "The private gulet with its crew, and fuel for normal cruising",
    "Breakfast, lunch and dinner cooked by the chef, with seafood for dinner at least three nights",
    "Freshly squeezed orange juice and coffee every morning",
    "Tea and cake in the afternoon",
    "As much water, soft drinks, tea and coffee as you like",
    "Ten bottles of Turkish wine",
    "Private transfers between Bodrum Airport and the boat, on arrival and departure",
    "A guided tour of a Bodrum village",
  ],
  excluded: [
    "Alcohol beyond the wine (the crew can buy it for you at supermarket prices)",
    "A tip for the crew",
    "Berths in private marinas",
    "Fuel for motorised water toys, on boats that carry them",
    "Port and tax fees if you visit the Greek islands",
  ],
};

const GALLERY_MAX = 12;
const GALLERY_MIN = 8;

function hubGallery(fleet: typeof yachts) {
  const withPhotos = [...fleet].filter((y) => y.images.length > 0).sort((a, b) => Number(b.type === "Gulet") - Number(a.type === "Gulet"));
  const out: { src: string; slug: string; name: string; type: string }[] = [];
  for (let round = 0; round < 6 && out.length < GALLERY_MAX; round++) {
    for (const y of withPhotos) {
      if (out.length >= GALLERY_MAX || (round > 0 && out.length >= GALLERY_MIN)) break;
      const src = y.images[round];
      if (src) out.push({ src, slug: y.slug, name: y.name, type: y.type.toLowerCase() });
    }
    if (out.length >= GALLERY_MIN) break;
  }
  return out;
}

export function PortHubPage({ hub, country }: { hub: PortHub; country: string }) {
  const n = hub.name;
  const list = routesIn(country, hub.port);
  const fleetPort = hub.fleetFrom ?? hub.port;
  const fleetName = hub.fleetFrom ? hub.fleetFrom.charAt(0).toUpperCase() + hub.fleetFrom.slice(1) : n;
  const fleet = yachts.filter((y) => y.country === country && y.port === fleetPort);
  const shown = fleet.filter((y) => y.images.length > 0).slice(0, SHOW_BOATS);
  const stats = priceStats(fleet);
  const gallery = hubGallery(fleet);
  const cabins = hub.cabins.map(getCabinCruise).filter(Boolean) as CabinCruise[];
  const nearCabins = cabins.length ? [] : ((hub.nearCabins ?? []).map(getCabinCruise).filter(Boolean) as CabinCruise[]);
  const guideHref = `/places-to-visit/turkey/${hub.guide}`;
  const isBodrum = hub.port === "bodrum";

  const faq = [
    {
      q: `How much does a ${n} gulet charter cost?`,
      a: stats
        ? `Weekly prices for the whole boat with crew start at ${euro(stats.min)} and go up to ${euro(stats.max)} in high season for the largest boats${hub.fleetFrom ? ` based in nearby ${fleetName}` : ` based in ${n}`}. Half of the ${stats.count} priced boats start at ${euro(stats.median)} a week or less. The final price depends on your dates.`
        : `Prices depend on the boat and the month. Send us your dates for an offer.`,
    },
    {
      q: `Which routes start in ${n}?`,
      a: `${list.length} seven-night routes start in ${n}: ${list.map((r) => r.name).join(", ")}. On a private charter your captain can change the route around your wishes and the weather.`,
    },
    { q: `How do I get to the boat in ${n}?`, a: hub.arrival },
    {
      q: "What is included in the weekly price?",
      a: "On most gulets in Turkey the weekly price includes the boat, captain and crew, cruising fuel and port fees. Food and drinks are added as a package or paid on board. On motor yachts and some larger gulets, fuel and port fees are extra and paid from an APA (advance provisioning allowance).",
    },
    ...(isBodrum
      ? [{
          q: "Can I book an all inclusive blue cruise from Bodrum?",
          a: "Yes, on three gulets: Bella Mare (12 guests, €33,000 to €54,000 a week), Wicked Felina (10 guests, €21,500 to €27,800 a week) and Bodrum Queen (12 guests, €13,750 to €20,750 a week). The price covers the boat, crew, cruising fuel, all meals, soft drinks, ten bottles of Turkish wine, Bodrum Airport transfers and a village tour. For any other boat we can put together an inclusive package on request.",
        }]
      : cabins.length
        ? [{
            q: `Can I book a single cabin from ${n}?`,
            a: `Yes. ${cabins.map((c) => `${c.title} from ${eur(fromPrice(c))} per person`).join("; ")}. Cabin cruises follow a fixed route on set dates.`,
          }]
        : nearCabins.length
          ? [{
              q: `Can I book a single cabin from ${n}?`,
              a: `Not in ${n} itself: there are no cabin cruises from ${n} in ${cabinYear}. The nearest ones start in ${hub.cabinsNear}: ${nearCabins.map((c) => `${c.title} from ${eur(fromPrice(c))} per person`).join("; ")}. For your own dates and route from ${n}, a private gulet charter is the better choice.`,
            }]
          : []),
  ];

  const mapVersion = (placeMaps as Record<string, string>)[hub.guide];
  const sec = "mt-12 mb-5 font-display text-2xl font-bold text-sea-900";

  return (
    <>
      <FaqJsonLd faq={faq} />
      <PageHero
        title={`${n} Blue Cruise`}
        subtitle={`${list.length} gulet routes, ${hub.fleetFrom ? `boats from nearby ${fleetName}` : `${fleet.length} boats based in ${n}`} and weekly prices for a private charter.`}
        crumbs={[
          { label: "Itineraries", href: "/itineraries" },
          { label: "Turkey", href: "/itineraries/turkey" },
          { label: n, href: `/itineraries/turkey/${hub.port}` },
        ]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          <div className="prose-ebc">
            <p>{hub.intro}</p>
            <p>{hub.coast}</p>
          </div>

          <h2 className={sec}>Routes from {n}</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {list.map((r) => (
              <Link key={r.slug} href={routeHref(r)} className="block rounded-xl border border-sea-100 bg-white p-5 shadow-sm transition hover:shadow-md">
                <p className="text-xs font-semibold uppercase tracking-wider text-coral-500">
                  {r.nights} nights · {r.roundTrip ? "Round trip" : "One way"}
                </p>
                <p className="mt-1 font-display text-xl font-bold text-sea-900">{r.name}</p>
                <p className="mt-2 text-sm text-slate-600">{routeLine(r)}</p>
              </Link>
            ))}
          </div>

          <h2 className={sec}>{n} blue cruise prices</h2>
          {stats && (
            <div className="mb-5 grid gap-3 sm:grid-cols-3">
              {[
                { label: "From", value: `${euro(stats.min)} / week` },
                { label: "Half of the boats from", value: `${euro(stats.median)} / week` },
                { label: "Largest boats, high season", value: `up to ${euro(stats.max)}` },
              ].map((x) => (
                <div key={x.label} className="rounded-xl border border-sea-100 bg-cream-50 p-4">
                  <p className="text-xs uppercase tracking-wider text-slate-500">{x.label}</p>
                  <p className="mt-1 font-display text-xl font-bold text-sea-900">{x.value}</p>
                </div>
              ))}
            </div>
          )}
          <div className="prose-ebc">
            {stats && (
              <p>
                These figures cover the {stats.count} crewed boats with prices {hub.fleetFrom ? `in ${fleetName}` : `in ${n}`}. Prices are for the
                whole boat, not per person. They rise from the low season in spring and autumn to the high season in July and August, and the size of
                the boat matters most.
              </p>
            )}
            <p>
              On most gulets in Turkey the weekly price includes the boat, the captain and crew, cruising fuel and port fees. Food and drinks are
              added as a package or paid on board. On motor yachts and some larger gulets, fuel and port fees are extra and paid from an APA. Read{" "}
              <Link href="/what-is-apa">what APA is and how it works</Link>.
            </p>
          </div>

          {isBodrum && (
            <>
              <h2 className={sec}>All inclusive blue cruise from Bodrum</h2>
              <p className="text-slate-700">
                Three Bodrum gulets offer a fixed all inclusive week. These prices apply only to these three boats. For any other boat, we can put
                together an inclusive package on request.
              </p>
              <div className="mt-5 overflow-x-auto rounded-xl border border-sea-100">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="bg-sea-900 text-white">
                    <tr><th className="p-3">Gulet</th><th className="p-3">Guests</th><th className="p-3">All inclusive, per week</th><th className="p-3">By month</th></tr>
                  </thead>
                  <tbody className="bg-white">
                    {allInclusive.boats.map((b) => (
                      <tr key={b.name} className="border-b border-sea-100 last:border-0">
                        <td className="p-3 font-semibold">{b.href ? <Link href={b.href} className="text-sea-700 underline">{b.name}</Link> : b.name}</td>
                        <td className="p-3">{b.guests}</td>
                        <td className="p-3">{b.range}</td>
                        <td className="p-3 text-slate-600">{b.months}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-sea-100 bg-white p-5">
                  <h3 className="font-display text-xl font-bold text-sea-900">What the price covers</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{allInclusive.included.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
                <div className="rounded-xl border border-sea-100 bg-white p-5">
                  <h3 className="font-display text-xl font-bold text-sea-900">What you pay separately</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{allInclusive.excluded.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </div>
            </>
          )}

          <div className="mt-10"><NewsletterBox source={`hub-${hub.port}`} /></div>

          <h2 className={sec}>Cabin and 3-night options</h2>
          <div className="prose-ebc">
            {cabins.length > 0 ? (
              <p>
                Not travelling as a group? On a <Link href="/cabin-charter">cabin charter</Link> you book a single cabin on a shared gulet, on a
                fixed route with set weekly dates. These cabin cruises board in {n}:
              </p>
            ) : (
              <p>
                There are no cabin cruises from {n} itself. The nearest ones start in {hub.cabinsNear}: see the{" "}
                <Link href="/cabin-charter">cabin charter</Link> cruises.
                {!hub.threeNights && <> The <Link href="/3-nights-charter">3 nights charter</Link> does not start in {n} either.</>}
              </p>
            )}
          </div>
          {cabins.length > 0 && <div className="mt-5 grid gap-5 sm:grid-cols-2">{cabins.map((c) => <CabinCruiseCard key={c.slug} cruise={c} />)}</div>}
          {nearCabins.length > 0 && <div className="mt-5 grid gap-5 sm:grid-cols-2">{nearCabins.map((c) => <CabinCruiseCard key={c.slug} cruise={c} />)}</div>}
          {hub.threeNights && (
            <p className="mt-5 rounded-xl bg-cream-100 p-4 text-slate-700">
              Short on time? A private <Link href="/3-nights-charter" className="font-semibold text-sea-700 underline">3 nights charter</Link> from{" "}
              {n} is possible in April, May, June, September, October and November.
            </p>
          )}

          {gallery.length > 0 && (
            <>
              <h2 className={sec}>{gallery.some((g) => g.type === "gulet") ? (hub.fleetFrom ? `Gulets for a ${n} blue cruise` : `Gulets in ${n}`) : `Boats in ${n}`}</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {gallery.map((g) => (
                  <Link key={g.src} href={`/all-boats/${g.slug}`} className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-sea-100">
                    <Image src={g.src} alt={`${g.name} ${g.type}, ${hub.fleetFrom ? fleetName : n}`} fill loading="lazy" sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw" className="object-cover transition duration-500 hover:scale-105" />
                  </Link>
                ))}
              </div>
            </>
          )}

          {baysForPort(hub.port).length > 0 && (
            <>
              <h2 className={sec}>Bays and islands to visit from {n}</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {baysForPort(hub.port).map((b) => (
                  <li key={b.slug}>
                    <Link href={bayHref(b)} className="font-semibold text-sea-700 underline">{b.name} by gulet</Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 className={sec}>Getting there</h2>
          <div className="prose-ebc">
            <p>{hub.arrival}</p>
            <p>
              For the town itself, local food, markets and what to see before you board, read our <Link href={guideHref}>{n} travel guide</Link>.
            </p>
          </div>

          <h2 className={sec}>Best time for a {n} blue cruise</h2>
          <div className="prose-ebc">
            <p>{hub.weather} The gulet season runs from April to November:</p>
            <ul>
              <li><strong>May and June:</strong> warm days, fewer boats in the bays and lower prices than in high season. The sea is still fresh in May and comfortable by June.</li>
              <li><strong>July and August:</strong> the hottest and busiest months, with the warmest sea and the highest prices. Book early for these weeks.</li>
              <li><strong>September and October:</strong> the sea is at its warmest in September, the crowds thin out and prices drop again. October is quieter and milder.</li>
            </ul>
          </div>

          <h2 className={sec}>{n} blue cruise FAQ</h2>
          <div className="space-y-3">
            {faq.map((f) => (
              <details key={f.q} className="rounded-xl border border-sea-100 bg-cream-50 p-4">
                <summary className="cursor-pointer font-bold text-sea-900">{f.q}</summary>
                <p className="mt-2 text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </article>
        <aside className="space-y-6">
          {mapVersion && (
            <Link href={guideHref} className="block overflow-hidden rounded-2xl border border-sea-100 shadow-sm" title={`${n} travel guide`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/maps/place-${hub.guide}.svg?v=${mapVersion}`} alt={`Map showing where ${n} is`} width={720} height={540} className="block h-auto w-full" />
            </Link>
          )}
          <SidebarSearch country="turkey" port={hub.fleetFrom ?? hub.port} />
          <div className="space-y-6 lg:sticky lg:top-24">
            <BrokerCard />
            <Link href={guideHref} className="block rounded-xl border border-sea-100 bg-white p-5 font-semibold text-sea-700 hover:shadow">
              {n} travel guide →
            </Link>
            <Link href="/itineraries/turkey" className="block rounded-xl border border-sea-100 bg-white p-5 font-semibold text-sea-700 hover:shadow">
              All Turkey gulet routes →
            </Link>
          </div>
        </aside>
      </div>

      <section id="yachts" className="scroll-mt-20 bg-cream-100 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm font-bold uppercase tracking-widest text-coral-500">Charter in {hub.fleetFrom ? fleetName : n}</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-sea-900">Gulets and yachts based in {hub.fleetFrom ? fleetName : n}</h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            {hub.fleetFrom
              ? `There are no boats listed with ${n} as their home port. For a cruise from ${n} we suggest boats based in nearby ${fleetName}, about 50 km away by road. Weekly prices are for the whole boat.`
              : `${fleet.length} boats on our site are based in ${n}. Weekly prices are for the whole boat.`}
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{shown.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}</div>
          <div className="mt-6 text-center">
            <Link href="/all-boats?country=turkey" className="font-semibold text-sea-700 hover:underline">See all boats in Turkey →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
