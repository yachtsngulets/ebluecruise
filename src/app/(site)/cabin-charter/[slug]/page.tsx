import type { Metadata } from "next";
import { SidebarSearch } from "@/components/SidebarSearch";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Anchor, BedDouble, CalendarDays, CheckCircle2, Clock, MessageCircle, Moon, Ship, Snowflake, Utensils, XCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { CabinCruiseCard } from "@/components/CabinCruiseCard";
import { TrustBar } from "@/components/TrustBar";
import { GalleryGrid, GalleryProvider } from "@/components/YachtGallery";
import { cabinCruises, cabinHref, cabinYear, eur, fromPrice, getCabinCruise, prettyDate, sailingDates } from "@/lib/cabin-cruises";
import { site } from "@/lib/site";
import { ExploreLinks } from "@/components/ExploreLinks";
import { cabinLinks } from "@/lib/internal-links";
import { FxNote, Money } from "@/components/Money";

export function generateStaticParams() {
  return cabinCruises.map((c) => ({ slug: c.slug }));
}

type P = PageProps<"/cabin-charter/[slug]">;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = getCabinCruise((await params).slug);
  if (!c) return {};
  return {
    title: { absolute: `${c.title} ${cabinYear} | ${c.nights} Nights from ${eur(fromPrice(c))} | eBlueCruise` },
    description: `${c.nights} night cabin charter blue cruise, ${c.startPort === c.endPort ? `${c.startPort} round trip` : `${c.startPort} to ${c.endPort}`}. ${sailingDates(c)} ${cabinYear}, ${c.board.toLowerCase()}, from ${eur(fromPrice(c))} per person. Day by day route and all prices.`,
    alternates: { canonical: cabinHref(c) },
  };
}

export default async function CabinCruisePage({ params }: P) {
  const c = getCabinCruise((await params).slug);
  if (!c) notFound();
  const photos = c.photos;
  const hero = photos[0];
  const quote = (date?: string) => `/cabin-charter/book?cruise=${c.slug}${date ? `&date=${date}` : ""}`;
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello ${site.broker.firstName}, I am interested in a cabin on the ${c.title} (${cabinYear}).`)}`;
  const hasMaster = c.departures.some((d) => d.mst);
  const hasTriple = c.departures.some((d) => d.trp);
  // Rotate from this cruise's position so every cruise shows up as a sibling somewhere.
  const ci = cabinCruises.indexOf(c);
  const others = [...cabinCruises.slice(ci + 1), ...cabinCruises.slice(0, ci)].filter((o) => o.region === c.region || o.area === c.area).slice(0, 3);
  const facts = [
    { icon: Moon, label: "Duration", value: `${c.nights} nights` },
    { icon: Anchor, label: "Route", value: c.startPort === c.endPort ? `${c.startPort} round trip` : `${c.startPort} to ${c.endPort}` },
    { icon: CalendarDays, label: "Departures", value: c.schedule ?? `Every ${c.startDay}` },
    { icon: Utensils, label: "Meals", value: c.board },
    { icon: Ship, label: "Boat", value: c.boat },
    { icon: Snowflake, label: "Air conditioning", value: c.aircon },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: c.title,
    description: c.intro,
    touristType: "Blue cruise",
    itinerary: { "@type": "ItemList", itemListElement: c.days.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.title })) },
    offers: { "@type": "AggregateOffer", priceCurrency: "EUR", lowPrice: fromPrice(c), highPrice: Math.max(...c.departures.map((d) => d.sng)), offerCount: c.departures.length },
    provider: { "@type": "TravelAgency", name: site.name, url: site.url },
  };

  return (
    <GalleryProvider images={photos} alt={`Example gulet for the ${c.title}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative overflow-hidden bg-sea-900 text-white">
        {hero && <Image src={hero} alt={`Gulet on the ${c.title}`} fill priority sizes="100vw" className="object-cover opacity-45" />}
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/70 via-sea-900/50 to-sea-950/85" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <Breadcrumbs items={[{ label: "Cabin Charter", href: "/cabin-charter" }, { label: c.title, href: cabinHref(c) }]} />
          <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-sun-400">{c.tier === "Mini" ? "Mini" : c.tier} cabin cruise · {c.area}</p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">{c.title} {cabinYear}</h1>
          <p className="mt-4 max-w-3xl text-lg text-white/90">{c.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-white/15 px-5 py-3 font-bold">from <Money eur={fromPrice(c)} /> per person</span>
            <a href="#dates" className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Dates and Prices</a>
            <a href={wa} rel="nofollow noopener noreferrer" className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-bold text-white"><MessageCircle size={18} /> WhatsApp</a>
          </div>
        </div>
      </section>
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-12">
          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">At a glance</h2>
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="rounded-xl border border-sea-100 bg-white p-4">
                  <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500"><f.icon size={16} className="text-sea-500" /> {f.label}</dt>
                  <dd className="mt-1 font-bold text-sea-900">{f.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {c.highlights.map((h) => <li key={h} className="flex gap-2 text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-coral-500" /> {h}</li>)}
            </ul>
            <div className="mt-5 grid gap-3 rounded-2xl bg-cream-100 p-5 text-sm text-slate-700 sm:grid-cols-2">
              <p className="flex gap-2"><Clock size={16} className="mt-0.5 shrink-0 text-sea-700" /> <span><strong>Boarding:</strong> {c.boarding}</span></p>
              <p className="flex gap-2"><Clock size={16} className="mt-0.5 shrink-0 text-sea-700" /> <span><strong>Disembarkation:</strong> {c.disembark}</span></p>
              {c.lateArrival && <p className="sm:col-span-2">{c.lateArrival}</p>}
            </div>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Day by day</h2>
            <ol className="mt-6 space-y-0">
              {c.days.map((d, i) => (
                <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < c.days.length - 1 && <span className="absolute left-[19px] top-10 h-[calc(100%-2.5rem)] w-0.5 bg-sea-100" />}
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sea-700 font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-sea-900">Day {i + 1}: {d.title}</h3>
                    <p className="mt-1 text-slate-700">{d.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-slate-500">The route is a guide. The captain adapts it to the weather and sea conditions.</p>
          </section>

          <section id="dates" className="scroll-mt-28">
            <h2 className="font-display text-3xl font-bold text-sea-900">{cabinYear} dates and prices</h2>
            <p className="mt-2 text-slate-600">
              Per person, including VAT. Port charges of <Money eur={c.portCharge} /> per person are added, {c.portChargeWhen}.<FxNote />
            </p>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-sea-100 bg-white">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-sea-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="p-3">Check-in</th>
                    <th className="p-3">Check-out</th>
                    {hasMaster && <th className="p-3 text-right">Master cabin</th>}
                    <th className="p-3 text-right">Double cabin</th>
                    {hasTriple && <th className="p-3 text-right">Triple cabin</th>}
                    <th className="p-3 text-right">Single use</th>
                    <th className="p-3" />
                  </tr>
                </thead>
                <tbody>
                  {c.departures.map((d) => (
                    <tr key={d.from} className="border-t border-sea-100">
                      <td className="p-3 whitespace-nowrap font-semibold text-sea-900">{c.startDay.slice(0, 3)} {prettyDate(d.from)}</td>
                      <td className="p-3 whitespace-nowrap">{c.endDay.slice(0, 3)} {prettyDate(d.to)}</td>
                      {hasMaster && <td className="p-3 text-right">{d.mst ? <Money eur={d.mst} /> : "-"}</td>}
                      <td className="p-3 text-right font-bold text-sea-900"><Money eur={d.dbl} /></td>
                      {hasTriple && <td className="p-3 text-right">{d.trp ? <Money eur={d.trp} /> : "-"}</td>}
                      <td className="p-3 text-right"><Money eur={d.sng} /></td>
                      <td className="p-3 text-right">
                        {d.onRequest ? (
                          <Link href={quote(d.from)} className="whitespace-nowrap text-xs font-bold text-slate-500 hover:text-coral-500">On request</Link>
                        ) : (
                          <Link href={quote(d.from)} className="whitespace-nowrap rounded-full bg-sea-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-sea-900">Book a cabin</Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-slate-500">{hasMaster ? "Master, double and triple" : hasTriple ? "Double and triple" : "Double"} prices are per person when sharing the cabin. &quot;On request&quot; means we check the cabins with the boat for you.</p>
          </section>

          <section className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-sea-100 bg-white p-5">
              <h2 className="font-display text-2xl font-bold text-sea-900">Included</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {c.included.map((t) => <li key={t} className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-sea-500" /> {t}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-sea-100 bg-white p-5">
              <h2 className="font-display text-2xl font-bold text-sea-900">Not included</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {c.excluded.map((t) => <li key={t} className="flex gap-2"><XCircle size={17} className="mt-0.5 shrink-0 text-coral-500" /> {t}</li>)}
              </ul>
            </div>
          </section>

          {c.extras.length > 0 && (
            <section>
              <h2 className="font-display text-3xl font-bold text-sea-900">Optional extras</h2>
              <div className="mt-5 divide-y divide-sea-100 rounded-2xl border border-sea-100 bg-white">
                {c.extras.map((x) => (
                  <div key={x.name} className="flex flex-wrap items-baseline justify-between gap-2 p-4">
                    <div>
                      <p className="font-semibold text-sea-900">{x.name}</p>
                      {x.note && <p className="text-sm text-slate-600">{x.note}</p>}
                    </div>
                    <p className="text-sm font-bold text-sea-700">{x.price}</p>
                  </div>
                ))}
              </div>
              {c.menus && <p className="mt-3 text-sm text-slate-600">{c.menus}</p>}
              <p className="mt-1 text-xs text-slate-500">Extra prices are a guide and may change before the season.</p>
            </section>
          )}

          <GalleryGrid title="Life on board" note="Photos of example gulets for this route. The boat is assigned according to the number of cabins booked." />

          <section className="rounded-2xl bg-cream-100 p-6">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-sea-900"><BedDouble className="text-sea-700" /> Good to know</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {c.rules.map((r) => <li key={r} className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-sea-500" /> {r}</li>)}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={quote()} className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Ask for a Cabin</Link>
              <a href={wa} rel="nofollow noopener noreferrer" className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-bold text-white"><MessageCircle size={18} /> WhatsApp</a>
            </div>
          </section>

          <ExploreLinks title="Plan your cabin cruise" items={cabinLinks(c)} />

          {others.length > 0 && (
            <section>
              <h2 className="font-display text-3xl font-bold text-sea-900">More cabin cruises</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{others.map((o) => <CabinCruiseCard key={o.slug} cruise={o} />)}</div>
            </section>
          )}
        </div>
        <aside className="space-y-6">
          <SidebarSearch country={c.region.toLowerCase()} />
          <div className="lg:sticky lg:top-24">
            <BrokerCard />
          </div>
        </aside>
      </div>
    </GalleryProvider>
  );
}
