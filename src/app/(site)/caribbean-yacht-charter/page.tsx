import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Anchor, CalendarDays, Plane, ShieldCheck, Sun, Thermometer, Waves, Wind } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { TrustBar } from "@/components/TrustBar";
import { Money } from "@/components/Money";
import { getYacht, yachtHref } from "@/lib/content";
import { getGallery } from "@/lib/gallery";
import { getSpecs } from "@/lib/specs";
import { CARIBBEAN_HREF, caribbean, caribbeanFrom } from "@/lib/caribbean";
import { euro } from "@/lib/prices";

const TITLE = "Caribbean Yacht Charter This Winter: Oguz Khan Luxury Yacht | eBlueCruise";
const DESCRIPTION =
  "Winter hot spot: charter Oguz Khan, a new 51 m luxury yacht for 12 guests with 10 crew, in the Caribbean from November to 15 April. Weekly rates, islands, weather month by month and how a winter charter works.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CARIBBEAN_HREF },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
};

const quote = (extra?: string) =>
  `/get-a-quote?interest=${encodeURIComponent(`Caribbean winter: Oguz Khan${extra ? ` (${extra})` : ""}`)}`;

const reasons = [
  { icon: Sun, title: "Summer in the middle of winter", text: "Days around 27–30 °C and a sea of 26–28 °C while Europe is cold and dark. From December to April it is also the dry season." },
  { icon: Wind, title: "Steady trade winds", text: "A reliable easterly breeze keeps the heat pleasant on deck and makes the passages between islands smooth on a yacht of this size." },
  { icon: Waves, title: "A new island every day", text: "White-sand beaches, reef snorkelling and small harbours, often only a few hours apart. Many neighbouring islands belong to different countries, each with its own flavour." },
  { icon: Anchor, title: "Your own floating villa", text: "No hotel transfers, no packing and unpacking. The yacht moves, you stay in the same cabin with the same crew all week." },
];

const months = [
  { m: "November", feel: "The hurricane season officially ends on 30 November. Lush green islands and quieter anchorages; the first winter charters start late in the month.", demand: "Lower" },
  { m: "Early December", feel: "The dry season settles in. Calm, warm weeks before the holiday rush.", demand: "Medium" },
  { m: "Christmas & New Year", feel: "The busiest and most festive weeks of the Caribbean year. The best yachts are booked many months ahead.", demand: "Highest" },
  { m: "January – March", feel: "The classic season: dry, sunny and breezy. The steady trade winds are at their most reliable.", demand: "High" },
  { m: "Early April", feel: "Still dry and warm, often with lighter winds. Easter weeks are popular; Oguz Khan's last Caribbean charters end on 15 April.", demand: "Medium" },
];

const islands = [
  {
    name: "Antigua & Barbuda",
    text: "Famous for having a beach for every day of the year. English Harbour and Nelson's Dockyard, a UNESCO World Heritage Site, are the heart of Caribbean yachting, and Barbuda adds miles of empty pink-tinted sand.",
  },
  {
    name: "St Barths",
    text: "The chic one. Gustavia's harbour, French food and boutiques, and quiet bays such as Colombier that you can only reach on foot or by boat.",
  },
  {
    name: "St Martin & Anguilla",
    text: "Two islands, three flags. The French and Dutch sides of St Martin are known for their restaurants, especially in Grand Case, while Anguilla is all about long white beaches and tiny cays like Sandy Island.",
  },
  {
    name: "British Virgin Islands",
    text: "Dozens of islands close together in sheltered water: The Baths on Virgin Gorda, the beach bars of Jost Van Dyke and the caves of Norman Island.",
  },
  {
    name: "St Vincent & the Grenadines",
    text: "Further south and wilder: Bequia's harbour town, the turtles and reefs of the Tobago Cays marine park and the private-island feel of Mustique.",
  },
];

export default async function CaribbeanPage() {
  const y = getYacht(caribbean.boat)!;
  const photos = (await getGallery(y)).slice(0, 7);
  const specs = getSpecs(y.slug) ?? [];
  const spec = (label: string) => specs.find(([k]) => k === label)?.[1];

  const faq = [
    {
      q: "When is the Caribbean yacht charter season?",
      a: "The Caribbean winter season runs from late November to April. December to April is the dry season, with steady trade winds and warm sea. Oguz Khan charters in the Caribbean from November to 15 April and sails in the Mediterranean in summer.",
    },
    {
      q: "Is November a good time for a Caribbean charter?",
      a: "Yes, especially late November. The hurricane season officially ends on 30 November, the islands are green after the rains and anchorages are quieter than at Christmas. Rates and demand are usually lower than in the peak weeks.",
    },
    {
      q: "How much does a luxury yacht charter in the Caribbean cost?",
      a: `Oguz Khan's Caribbean rate is ${caribbean.rates.map((r) => `${euro(r.price)} per week from ${r.label.replace(/ \(.*\)/, "")}`).join(", ")}. That is for the whole yacht with ten crew and up to 12 guests, plus VAT and APA. Discounts are possible on some weeks, so ask for your dates.`,
    },
    {
      q: "What is APA and why is it extra?",
      a: "APA (Advance Provisioning Allowance) is an advance, usually a percentage of the charter fee, paid before the charter. The captain uses it for fuel, food, drinks, berths and local fees, keeps the receipts and gives you a full account at the end. Unused money is returned. On Oguz Khan all running costs, including fuel, are paid through the APA.",
    },
    {
      q: "How do we get to the yacht?",
      a: "You fly to the island where the charter starts. Antigua and St Martin, for example, have direct flights from Europe and North America. We arrange the transfer from the airport to the yacht, and the crew takes care of the rest.",
    },
    {
      q: "Do we need visas or a passport between the islands?",
      a: "Many Caribbean islands are separate countries, so everyone needs a valid passport, and some nationalities need a visa for certain islands. The captain handles customs and immigration clearance between islands. We check the entry rules for your group when we plan the route.",
    },
    {
      q: "Can we book Oguz Khan in Turkey in the summer too?",
      a: "Yes. From May to October she sails from Bodrum to the Gulf of Gökova and the Greek islands. See her boat page for summer prices.",
    },
  ];

  const facts = [
    { k: "Length", v: y.lengthM ? `${y.lengthM} m` : undefined },
    { k: "Guests", v: y.guests ? `${y.guests} in ${y.cabins} cabins` : undefined },
    { k: "Crew", v: spec("Crew") },
    { k: "Built", v: spec("Built / Refit")?.replace("Built ", "") },
    { k: "Speed", v: spec("Speed") },
    { k: "Winter season", v: caribbean.seasonShort },
  ].filter((f) => f.v);

  return (
    <>
      <FaqJsonLd faq={faq} />
      <section className="relative overflow-hidden bg-sea-900 text-white">
        <Image src={photos[0]} alt="Oguz Khan, the 51 m luxury yacht that charters in the Caribbean in winter" fill priority sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/70 via-sea-900/40 to-sea-950/85" />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:py-24">
          <Breadcrumbs items={[{ label: "Caribbean Yacht Charter", href: CARIBBEAN_HREF }]} />
          <p className="mt-6 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-cream-100">
            Winter Hot Spot · {caribbean.seasonShort}
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">Caribbean Yacht Charter on Oguz Khan</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/90">
            When the Mediterranean season ends, Oguz Khan crosses the Atlantic. From {caribbean.season} this new 51 m yacht, with
            six cabins for 12 guests and a crew of ten, is yours for a private week between the islands of the Caribbean.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={quote()} className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Check Winter Dates</Link>
            <a href="#yacht" className="rounded-full border border-white/60 px-6 py-3 font-bold hover:bg-white/10">Meet the Yacht</a>
          </div>
        </div>
      </section>
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-14">
          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Why the Caribbean in winter</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {reasons.map((r) => (
                <li key={r.title} className="rounded-xl border border-sea-100 bg-cream-50 p-5">
                  <r.icon className="text-sea-500" size={22} />
                  <p className="mt-2 font-bold text-sea-900">{r.title}</p>
                  <p className="mt-1 text-sm text-slate-700">{r.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="yacht" className="scroll-mt-28">
            <h2 className="font-display text-3xl font-bold text-sea-900">Meet Oguz Khan</h2>
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.k} className="rounded-xl border border-sea-100 bg-white p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{f.k}</dt>
                  <dd className="mt-1 text-lg font-bold text-sea-900">{f.v}</dd>
                </div>
              ))}
            </dl>
            <div className="prose-ebc mt-6">
              <p>
                Oguz Khan is a ketch-rigged motorsailer, launched in 2025, and one of the largest yachts of her kind that still takes only twelve
                guests. Ten crew means service close to one crew member per guest, more superyacht than sailing holiday. Six cabins, a master,
                four doubles and a twin that converts to a double, sit on a beam of almost ten metres, so cabins and decks feel generous, and
                full air conditioning runs throughout.
              </p>
              <p>
                In the Caribbean the water is the main event, and she is well equipped for it: two jet skis, two Seabobs, two foil boards,
                paddle boards, canoes, an inflatable water slide and a floating pool off the stern, plus snorkelling and diving gear. A fast
                tender takes you to beaches, reefs and harbour restaurants while the yacht waits at anchor.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {photos.slice(1, 7).map((src, i) => (
                <Link key={src} href={yachtHref(y)} className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-sea-100">
                  <Image src={src} alt={`Oguz Khan yacht, photo ${i + 2}`} fill sizes="(min-width: 1024px) 250px, 50vw" className="object-cover transition-transform duration-500 hover:scale-105" />
                </Link>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Photos from her Mediterranean season. Full specifications and the summer price list are on the{" "}
              <Link href={yachtHref(y)} className="font-semibold text-sea-700 underline">Oguz Khan yacht page</Link>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Where a winter charter can take you</h2>
            <p className="mt-2 text-slate-600">
              {caribbean.base
                ? `Oguz Khan starts her Caribbean weeks from ${caribbean.base}. These are the island groups within reach; the captain plans the exact route with you around the wind and your wishes.`
                : "The Caribbean's best cruising grounds lie along the chain of the Lesser Antilles. Oguz Khan's start port and the islands for your week are confirmed in your offer; the captain fine-tunes the route around the wind and your wishes."}
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {islands.map((i) => (
                <article key={i.name} className="rounded-2xl border border-sea-100 bg-white p-5">
                  <h3 className="font-display text-xl font-bold text-sea-900">{i.name}</h3>
                  <p className="mt-2 text-sm text-slate-700">{i.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><CalendarDays className="text-sea-500" /> The winter season month by month</h2>
            <div className="mt-5 overflow-x-auto rounded-xl border border-sea-100">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-sea-900 text-white">
                  <tr><th className="p-3">When</th><th className="p-3">What to expect</th><th className="p-3">Demand</th></tr>
                </thead>
                <tbody className="bg-white">
                  {months.map((m) => (
                    <tr key={m.m} className="border-b border-sea-100 last:border-0">
                      <td className="whitespace-nowrap p-3 font-semibold text-sea-900">{m.m}</td>
                      <td className="p-3">{m.feel}</td>
                      <td className="whitespace-nowrap p-3">{m.demand}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
              <Thermometer size={14} /> Typical air 27–30 °C and sea 26–28 °C through the season.
            </p>
          </section>

          <section id="prices" className="scroll-mt-28">
            <h2 className="font-display text-3xl font-bold text-sea-900">Caribbean rates and what is included</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-sea-900 p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-widest text-cream-100">Winter {caribbean.seasonShort}</p>
                <p className="mt-2 font-display text-3xl font-bold">From <Money eur={caribbeanFrom} /> / week</p>
                <table className="mt-4 w-full text-sm">
                  <tbody>
                    {caribbean.rates.map((r) => (
                      <tr key={r.label} className="border-b border-white/15 last:border-0">
                        <td className="py-2 pr-3 text-white/85">{r.label}</td>
                        <td className="whitespace-nowrap py-2 text-right font-bold"><Money eur={r.price} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-sm text-white/80">Per week for the whole yacht with ten crew and up to 12 guests. Extra: +VAT +APA. Discounts possible on some weeks.</p>
                <Link href={quote("dates")} className="mt-5 inline-block rounded-full bg-sun-400 px-5 py-2.5 text-sm font-bold uppercase text-sea-950 hover:bg-sun-500">
                  Check my dates
                </Link>
              </div>
              <div className="rounded-2xl border border-sea-100 bg-white p-6 text-sm text-slate-700">
                <p className="font-bold text-sea-900">Included in the charter fee</p>
                <p className="mt-1">The yacht, her ten crew, all cabins, linen and towels, and the water toys on board.</p>
                <p className="mt-4 font-bold text-sea-900">Paid through the APA</p>
                <p className="mt-1">
                  All running costs, including fuel, food and drinks, berths and local fees. Any balance is returned at the end.{" "}
                  <Link href="/what-is-apa" className="font-semibold text-sea-700 underline">How APA works</Link>
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-500">The Christmas and New Year weeks book out first. VAT depends on where the charter starts and ends. Final terms are always in your written offer.</p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">How a Caribbean charter works with us</h2>
            <ol className="mt-5 space-y-4">
              {[
                { icon: CalendarDays, t: "Tell us your dates", d: "Send the week you have in mind and the size of your group. We confirm availability and the winter rate within 24 hours." },
                { icon: Plane, t: "Plan flights and route", d: "We help you choose the start island that suits your flights and sketch a route with the captain: beaches, snorkelling, restaurants, a quiet day at anchor." },
                { icon: ShieldCheck, t: "Book safely", d: "You receive a written charter contract that sets out the rate, the APA and the payment schedule. We have arranged yacht charters as a TÜRSAB-licensed agency since 2011." },
                { icon: Anchor, t: "Step on board", d: "A transfer brings you to the yacht. The crew has stocked your preferences, and from then on the week is yours." },
              ].map((s, i) => (
                <li key={s.t} className="flex gap-4 rounded-xl border border-sea-100 bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sea-100 font-bold text-sea-900">{i + 1}</span>
                  <div>
                    <p className="flex items-center gap-2 font-bold text-sea-900"><s.icon size={16} className="text-sea-500" /> {s.t}</p>
                    <p className="mt-1 text-sm text-slate-700">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border border-sea-100 bg-cream-50 p-6">
            <h2 className="font-display text-2xl font-bold text-sea-900">Summer: back in the Mediterranean</h2>
            <p className="mt-2 text-slate-700">
              From May to October Oguz Khan is based in Bodrum and sails the Turkish coast and the Greek islands. If you love her in the
              Caribbean, you can sail her again next summer. See all our <Link href="/motorsailer-charter" className="font-semibold text-sea-700 underline">motorsailers</Link> or{" "}
              <Link href="/all-boats" className="font-semibold text-sea-700 underline">every boat we offer</Link>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Frequently asked questions</h2>
            <div className="mt-5 space-y-3">
              {faq.map((f) => (
                <details key={f.q} className="group rounded-xl border border-sea-100 bg-white p-5">
                  <summary className="cursor-pointer list-none font-bold text-sea-900 group-open:text-sea-700">{f.q}</summary>
                  <p className="mt-2 text-slate-700">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-sea-900 p-8 text-center text-white">
            <p className="font-display text-3xl font-bold">Swap winter for the Caribbean</p>
            <p className="mx-auto mt-2 max-w-xl text-white/80">
              The winter calendar of a yacht like Oguz Khan fills up early, especially around Christmas and New Year. Tell us your dates and
              we reply within 24 hours with availability and the confirmed rate.
            </p>
            <Link href={quote()} className="mt-5 inline-block rounded-full bg-sun-400 px-8 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Check Availability</Link>
          </section>
        </div>
        <aside className="space-y-6">
          <div className="space-y-6 lg:sticky lg:top-24">
            <Link href={yachtHref(y)} className="group block overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm hover:shadow-md">
              <span className="relative block aspect-[16/10] bg-sea-100">
                <Image src={photos[1] ?? photos[0]} alt="Oguz Khan yacht" fill sizes="340px" className="object-cover" />
              </span>
              <span className="block p-5">
                <span className="text-xs font-semibold uppercase tracking-widest text-sea-500">Winter Hot Spot · Caribbean</span>
                <span className="mt-1 block font-display text-2xl font-bold text-sea-900">Oguz Khan</span>
                <span className="mt-1 block text-sm text-slate-600">51 m · 6 cabins · 12 guests · 10 crew</span>
                <span className="mt-3 block text-sm font-bold text-sea-700 group-hover:underline">See the yacht →</span>
              </span>
            </Link>
            <BrokerCard />
          </div>
        </aside>
      </div>
    </>
  );
}
