import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Anchor, CalendarDays, Check, Minus, PlaneLanding, Users, UtensilsCrossed, Wallet } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { NewsletterBox } from "@/components/NewsletterBox";
import { SidebarSearch } from "@/components/SidebarSearch";
import { TrustBar } from "@/components/TrustBar";
import { getRoute, getYacht, routeHref } from "@/lib/content";
import { euro } from "@/lib/prices";
import { getSpecs } from "@/lib/specs";
import { ALL_INCLUSIVE_HREF, aiBoats, aiExcluded, aiFrom, aiIncluded, aiMonths, aiRange, allInclusiveYear } from "@/lib/all-inclusive";
import { FxNote, Money } from "@/components/Money";

export const metadata: Metadata = {
  title: { absolute: `All Inclusive Gulet Cruise Bodrum | ${allInclusiveYear} Weekly Prices | eBlueCruise` },
  description: `A private gulet week from Bodrum at one fixed price: boat, crew, fuel, all meals, soft drinks, wine and airport transfers. Three gulets for 10 to 12 guests, from ${euro(aiFrom)} a week for the whole boat.`,
  alternates: { canonical: ALL_INCLUSIVE_HREF },
};

const quote = (boat?: string) =>
  `/get-a-quote?interest=${encodeURIComponent(boat ? `All Inclusive Bodrum: ${boat}` : "All Inclusive Gulet Cruise Bodrum")}`;

const gokova = getRoute("turkey", "bodrum", "from-bodrum-to-gokova-and-return-to-bodrum");
const dodecanese = getRoute("turkey", "bodrum", "from-bodrum-to-north-dodecanese-and-return-to-bodrum");

const perPerson = (price: number, guests: number) => Math.round(price / guests);

const facts = [
  { icon: CalendarDays, label: "Length", value: "7 nights, Saturday to Saturday" },
  { icon: Anchor, label: "Season", value: "April to October" },
  { icon: Users, label: "Group size", value: "Up to 10 or 12 guests" },
  { icon: Wallet, label: "Whole boat from", value: <><Money eur={aiFrom} /> / week</> },
];

const fit = {
  inclusive: [
    "You want to know the full cost of the holiday before you fly",
    "You are a family or a group of friends and do not want to split bills on board every evening",
    "You would rather not plan menus or shop for food",
    "You land at Bodrum Airport and want to be taken straight to the boat",
  ],
  standard: [
    "You want a different boat, size or home port than these three",
    "You plan to eat ashore in harbour restaurants most evenings",
    "You prefer to pay for food and drinks as you go",
    "You want a one-way route along the coast instead of a week from Bodrum",
  ],
};

const steps = [
  { title: "Send your week", text: "Tell us the Saturday you want to start, how many guests and which of the three gulets you like." },
  { title: "Get a written offer", text: "We check the boat's calendar and reply within 24 hours with availability and the confirmed package price." },
  { title: "Secure the boat", text: "Sign the charter contract and pay the deposit. The boat is then held for your week." },
];

export default function AllInclusiveBodrumPage() {
  const hero = getYacht("bella-mare")?.images[0];
  const minPP = Math.min(...aiBoats.map((b) => perPerson(aiRange(b).min, b.guests)));
  const sample = aiBoats.map((b) => {
    const r = aiRange(b);
    return { b, low: perPerson(r.min, b.guests), high: perPerson(r.max, b.guests) };
  });

  const faq = [
    {
      q: "How much is an all inclusive gulet cruise from Bodrum?",
      a: `In ${allInclusiveYear} a full week for the whole boat costs ${aiBoats.map((b) => `${euro(aiRange(b).min)} to ${euro(aiRange(b).max)} on ${b.name}`).join(", ")}. April and October are the cheapest months, July and August the most expensive.`,
    },
    {
      q: "How much is it per person?",
      a: `With every cabin full it works out at about ${euro(minPP)} per person for the week on Bodrum Queen in April, and about ${euro(sample[2].high)} per person on Bella Mare in July or August. The price is for the boat, so with fewer guests each person pays more.`,
    },
    {
      q: "Are alcoholic drinks included?",
      a: "Ten bottles of Turkish wine are included for the week. Beer, spirits and any extra wine are not, but the crew can stock them for you before you board and you pay what they cost in the shop.",
    },
    {
      q: "Can we visit the Greek islands on an all inclusive week?",
      a: "Yes. The North Dodecanese (Kos, Leros, Patmos, Lipsi) are close to Bodrum. You need a passport and, depending on your nationality, a Schengen visa. Greek port and tax fees are paid on top of the package price.",
    },
    {
      q: "Can the cruise end somewhere other than Bodrum?",
      a: "The package price is for a week that starts and ends in Bodrum, with airport transfers at both ends. A one-way week to Marmaris, Göcek or Fethiye is possible on request; ask us and we will quote it separately.",
    },
    {
      q: "Do we have to tip the crew?",
      a: "A tip is not part of the price and is up to you. It is customary in Turkey to leave one at the end of the week if you were happy with the crew.",
    },
    {
      q: "Can you make an all inclusive package on another gulet?",
      a: "Yes. These three boats have a fixed package price. For any other boat in Bodrum we can add a full board and drinks package to the charter and send you one total price.",
    },
  ];

  const groupQ = {
    q: "Can we get an all-inclusive price for a friends and family group of adults?",
    a: "Yes. Friends and family groups of adults can book an all inclusive week on request. On these boats the package covers the private gulet and crew, cruising fuel, breakfast, lunch and dinner cooked by the chef, unlimited water, soft drinks, tea and coffee, ten bottles of Turkish wine and private airport transfers. Other alcohol and a crew tip are extra.",
  };

  return (
    <>
      <FaqJsonLd faq={[groupQ, ...faq]} />
      <section className="relative overflow-hidden bg-sea-900 text-white">
        {hero && <Image src={hero} alt="Bella Mare gulet at anchor on an all inclusive cruise from Bodrum" fill priority sizes="100vw" className="object-cover opacity-50" />}
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/70 via-sea-900/50 to-sea-950/80" />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:py-24">
          <Breadcrumbs items={[{ label: "All Inclusive Gulet Cruise Bodrum", href: ALL_INCLUSIVE_HREF }]} />
          <p className="mt-6 font-display text-xl italic text-cream-100">One price, nothing to organise</p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">All Inclusive Gulet Cruise from Bodrum</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            A private gulet for your group, its crew, the fuel, three meals a day, soft drinks, wine and your airport transfers, all in one weekly
            price agreed before you travel. Choose from three Bodrum gulets and spend the week in the bays of the Gulf of Gökova or the Greek islands
            next door.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={quote()} className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Check My Week</Link>
            <a href="#prices" className="rounded-full border border-white/60 px-6 py-3 font-bold hover:bg-white/10">{allInclusiveYear} Prices</a>
          </div>
        </div>
      </section>
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-14">
          <section>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {facts.map((f) => (
                <li key={f.label} className="rounded-xl border border-sea-100 bg-cream-50 p-4">
                  <f.icon className="text-coral-500" size={20} />
                  <p className="mt-2 text-xs uppercase tracking-wider text-slate-500">{f.label}</p>
                  <p className="mt-1 font-bold text-sea-900">{f.value}</p>
                </li>
              ))}
            </ul>
            <div className="prose-ebc mt-6">
              <p>
                On a standard <Link href="/gulet-charter">gulet charter</Link> in Turkey you pay for the boat and crew, then add food and drinks on
                top, either as a package or as a bill at the end of the week. On these three boats that second step is gone: the kitchen, the
                drinks fridge, the welcome wine and the drive from the airport are already in the price. You still get the whole boat for your own
                group, never shared with strangers.
              </p>
            </div>
          </section>

          <section id="prices" className="scroll-mt-28">
            <h2 className="font-display text-3xl font-bold text-sea-900">{allInclusiveYear} all inclusive prices by month</h2>
            <p className="mt-2 text-slate-600">Euros per week for the whole boat, not per person. A dash means the boat has no all inclusive week that month.</p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-sea-100">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-sea-900 text-white">
                  <tr>
                    <th className="p-3">Gulet</th>
                    <th className="p-3">Guests</th>
                    {aiMonths.map((m) => <th key={m} className="px-2 py-3 text-right">{m.slice(0, 3)}</th>)}
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {aiBoats.map((b) => (
                    <tr key={b.slug} className="border-b border-sea-100 last:border-0">
                      <td className="whitespace-nowrap p-3 font-semibold"><Link href={`/all-boats/${b.slug}`} className="text-sea-700 underline">{b.name}</Link></td>
                      <td className="p-3">{b.guests}</td>
                      {aiMonths.map((m) => <td key={m} className="px-2 py-3 text-right tabular-nums">{b.prices[m] ? <Money eur={b.prices[m]!} /> : "–"}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              These are package prices and are higher than the boat-only rates on each boat&apos;s page, because meals, drinks and transfers are
              added. Your written offer confirms the final price for your dates.<FxNote />
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">The three gulets</h2>
            <div className="mt-5 space-y-5">
              {aiBoats.map((b) => {
                const y = getYacht(b.slug);
                const r = aiRange(b);
                const specs = getSpecs(b.slug).slice(0, 4);
                return (
                  <article key={b.slug} className="grid overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm sm:grid-cols-[240px_1fr]">
                    <Link href={`/all-boats/${b.slug}`} className="relative block aspect-[4/3] bg-sea-100 sm:aspect-auto">
                      {y?.images[0] && <Image src={y.images[0]} alt={`${b.name} gulet, Bodrum`} fill sizes="(min-width: 640px) 240px, 100vw" className="object-cover" />}
                    </Link>
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-coral-500">
                        {y ? `${y.lengthM} m · ${y.cabins} cabins · ` : ""}{b.guests} guests
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-sea-900">{b.name}</h3>
                      <p className="mt-2 text-slate-700">{b.pitch}</p>
                      {specs.length > 0 && (
                        <ul className="mt-3 space-y-1 text-sm text-slate-600">
                          {specs.map(([k, v]) => <li key={k}><span className="font-semibold text-sea-900">{k}:</span> {v}</li>)}
                        </ul>
                      )}
                      <p className="mt-3 font-bold text-sea-900"><Money eur={r.min} /> to <Money eur={r.max} /> a week, all inclusive</p>
                      <div className="mt-3 flex flex-wrap gap-4 text-sm font-bold">
                        <Link href={`/all-boats/${b.slug}`} className="text-sea-700 hover:text-coral-500">Photos and full details →</Link>
                        <Link href={quote(b.name)} className="text-sea-700 hover:text-coral-500">Ask for {b.name} →</Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">What is in the price, and what is not</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-sea-100 bg-white p-5">
                <h3 className="font-display text-xl font-bold text-sea-900">Included</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {aiIncluded.map((x) => <li key={x} className="flex gap-2"><Check size={18} className="shrink-0 text-sea-500" />{x}</li>)}
                </ul>
              </div>
              <div className="rounded-xl border border-sea-100 bg-white p-5">
                <h3 className="font-display text-xl font-bold text-sea-900">Paid separately</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {aiExcluded.map((x) => <li key={x} className="flex gap-2"><Minus size={18} className="shrink-0 text-coral-500" />{x}</li>)}
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><Wallet className="text-coral-500" /> What it costs per person</h2>
            <p className="mt-2 text-slate-600">
              The price is for the boat, so the share per person depends on how many of you there are. With every cabin full:
            </p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-sea-100">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-cream-100 text-sea-900">
                  <tr><th className="p-3">Gulet</th><th className="p-3">Guests</th><th className="p-3 text-right">Low season, per person</th><th className="p-3 text-right">July and August, per person</th></tr>
                </thead>
                <tbody className="bg-white">
                  {sample.map(({ b, low, high }) => (
                    <tr key={b.slug} className="border-b border-sea-100 last:border-0">
                      <td className="p-3 font-semibold">{b.name}</td>
                      <td className="p-3">{b.guests}</td>
                      <td className="p-3 text-right tabular-nums"><Money eur={low} /> <span className="text-slate-500">(<Money eur={Math.round(low / 7)} /> a night)</span></td>
                      <td className="p-3 text-right tabular-nums"><Money eur={high} /> <span className="text-slate-500">(<Money eur={Math.round(high / 7)} /> a night)</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Rounded to the nearest euro. Eight guests on a twelve-guest boat pay half as much again each. Travelling as a couple? A{" "}
              <Link href="/cabin-charter" className="underline">cabin charter</Link> from Bodrum is the better fit.
            </p>
          </section>

          {gokova && (
            <section>
              <h2 className="font-display text-3xl font-bold text-sea-900">A typical week: Bodrum and the Gulf of Gökova</h2>
              <p className="mt-2 text-slate-600">
                The classic week from Bodrum stays in the Gulf of Gökova, the most sheltered water near the town. Your captain may swap days around the wind.
              </p>
              <ol className="mt-5 space-y-3">
                {gokova.days.map((d) => (
                  <li key={d.day} className="flex gap-3 rounded-xl border border-sea-100 bg-white p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sea-100 text-sm font-bold text-sea-900">{d.day}</span>
                    <span className="font-semibold text-sea-900">{d.title}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-slate-700">
                Read the day-by-day plan of the <Link href={routeHref(gokova)} className="font-semibold text-sea-700 underline">Gökova round trip from Bodrum</Link>
                {dodecanese && (
                  <>, or cross the border on the <Link href={routeHref(dodecanese)} className="font-semibold text-sea-700 underline">Bodrum to the North Dodecanese route</Link> to Kos, Patmos and Lipsi</>
                )}
                .
              </p>
            </section>
          )}

          <section>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><UtensilsCrossed className="text-coral-500" /> Food on board</h2>
            <div className="prose-ebc mt-4">
              <p>
                The chef shops in Bodrum before you arrive and cooks fresh every day. Breakfast is served on deck with fresh orange juice and coffee,
                lunch is eaten at anchor between swims, tea and cake come out in the afternoon, and dinner is set on the aft deck after sunset, with
                fish or seafood at least three evenings of the week.
              </p>
              <p>
                Tell us about vegetarians, vegans, allergies, children or a birthday on board when you book, and the crew will plan the menus and
                the shopping around it.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">All inclusive or a standard charter?</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-sea-100 bg-white p-5">
                <h3 className="font-display text-xl font-bold text-sea-900">All inclusive suits you if</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">{fit.inclusive.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div className="rounded-xl border border-sea-100 bg-white p-5">
                <h3 className="font-display text-xl font-bold text-sea-900">A standard charter suits you if</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">{fit.standard.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
            <p className="mt-4 text-slate-700">
              For every boat, route and weekly price from Bodrum, see our <Link href="/itineraries/turkey/bodrum" className="font-semibold text-sea-700 underline">Bodrum blue cruise</Link> page.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">{groupQ.q}</h2>
            <p className="mt-3 text-slate-700">
              {groupQ.a} Prefer to plan meals and drinks yourselves? Compare a standard week on our{" "}
              <Link href="/gulet-charter" className="font-semibold text-sea-700 underline">private gulet charter</Link> page.
            </p>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><CalendarDays className="text-coral-500" /> Which month to choose</h2>
            <div className="prose-ebc mt-4">
              <ul>
                <li><strong>April and October:</strong> the lowest prices of the year and quiet bays. Days are warm, evenings cool, and the sea is fresh in April.</li>
                <li><strong>May, June and September:</strong> the sweet spot for most groups. Long sunny days, warm water by June and mid-season prices.</li>
                <li><strong>July and August:</strong> school holidays, the hottest weather and the highest prices. These weeks sell first, so ask early.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><PlaneLanding className="text-coral-500" /> Arrival and departure</h2>
            <div className="prose-ebc mt-4">
              <p>
                Fly into Milas–Bodrum Airport (BJV). Your private transfer meets you there and drives you to the boat in Bodrum, about 40 minutes
                away. Boarding is on Saturday afternoon and you leave the boat after breakfast the following Saturday, with the transfer back to the
                airport already arranged.
              </p>
            </div>
          </section>

          <NewsletterBox source="all-inclusive-bodrum" />

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">How to book</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-sea-100 bg-white p-5">
                  <p className="font-display text-3xl font-bold text-coral-500">{i + 1}</p>
                  <p className="mt-1 font-bold text-sea-900">{s.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Frequently asked questions</h2>
            <div className="mt-5 space-y-3">
              {faq.map((f) => (
                <details key={f.q} className="group rounded-xl border border-sea-100 bg-white p-5">
                  <summary className="cursor-pointer list-none font-bold text-sea-900 group-open:text-coral-500">{f.q}</summary>
                  <p className="mt-2 text-slate-700">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-sea-900 p-8 text-center text-white">
            <p className="font-display text-3xl font-bold">Is your week still free?</p>
            <p className="mx-auto mt-2 max-w-xl text-white/80">Send us your Saturday and group size. We reply within 24 hours with availability and the confirmed price.</p>
            <Link href={quote()} className="mt-5 inline-block rounded-full bg-sun-400 px-8 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Check Availability</Link>
          </section>
        </div>
        <aside className="space-y-6">
          <SidebarSearch country="turkey" port="bodrum" />
          <div className="space-y-6 lg:sticky lg:top-24">
            <BrokerCard />
            <Link href="/itineraries/turkey/bodrum" className="block rounded-xl border border-sea-100 bg-white p-5 font-semibold text-sea-700 hover:shadow">
              All boats and routes from Bodrum →
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
