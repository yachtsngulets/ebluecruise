import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Leaf, Sun, Thermometer, Users, Waves } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { NewsletterBox } from "@/components/NewsletterBox";
import { SidebarSearch } from "@/components/SidebarSearch";
import { TrustBar } from "@/components/TrustBar";
import { FxNote, Money } from "@/components/Money";
import { getRoute, portName, routeHref } from "@/lib/content";
import { euro } from "@/lib/prices";
import { ALL_INCLUSIVE_HREF } from "@/lib/all-inclusive";
import { LOW_SEASON_HREF, lowSeasonRows, lowSeasonYear, type LowSeasonRow } from "@/lib/low-season";
import { alternatesFor } from "@/i18n/config";

const rows = lowSeasonRows();
const median = (a: number[]) => {
  const s = a.toSorted((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
};
const medianSave = median(rows.map((r) => r.save));
const cheapest = rows.reduce((a, b) => (b.low < a.low ? b : a));

export const metadata: Metadata = {
  title: { absolute: `Low Season Gulet Cruises ${lowSeasonYear}: Best Boats for May and October | eBlueCruise` },
  description: `Private gulets in Turkey for May, early June, late September and October ${lowSeasonYear}: hand-picked boats, real weekly prices (typically ${medianSave}% below August) and the routes that suit the quiet months.`,
  alternates: alternatesFor("low", "en"),
};

const quote = (boat?: string) =>
  `/get-a-quote?interest=${encodeURIComponent(boat ? `Low season: ${boat}` : "Low season gulet cruise")}`;

const months = [
  { m: "Late April", sea: "17–19 °C", feel: "Spring: green hills, wild flowers, fresh water", price: "Lowest, on boats that sail in April" },
  { m: "May", sea: "19–21 °C", feel: "Warm days, cool evenings, bays mostly to yourself", price: "Low" },
  { m: "Early June", sea: "22–23 °C", feel: "Summer arrives before the school holidays do", price: "Shoulder: between low and high" },
  { m: "Late September", sea: "24–25 °C", feel: "Warmest sea of the year, crowds gone", price: "Shoulder: between low and high" },
  { m: "October", sea: "21–23 °C", feel: "Golden light, quiet harbours, calm early weeks", price: "Low" },
];

const reasons = [
  { icon: Waves, title: "Bays to yourself", text: "The day-trip boats and the August flotillas are gone. Coves that are full of anchors in summer often hold two or three boats in May." },
  { icon: Sun, title: "Kind heat", text: "Days in the mid-twenties instead of the high thirties. That is the weather for walking up to Knidos, Kaunos or Simena, not hiding in the shade." },
  { icon: Leaf, title: "A greener coast", text: "In spring the pine hills are fresh and the herbs are in flower. In autumn the light softens and the sea keeps its summer warmth." },
  { icon: Users, title: "A crew with time", text: "Captains and chefs are rested and in no hurry. Changing the plan for the wind, a market or a long lunch ashore is easy." },
];

const routes = [
  {
    key: "hisaronu",
    name: "Marmaris, the Gulf of Hisarönü and back",
    route: getRoute("turkey", "marmaris", "from-marmaris-to-marmaris"),
    place: "/places-to-visit/turkey/bozburun",
    why: [
      "The gulf sits where the Aegean meets the Mediterranean, so its water holds summer warmth longer: swimming is comfortable into October, and some guests swim even later.",
      "No high-rise hotels and little traffic on land or sea. Selimiye, Bozburun, where gulets are still built by hand, and Orhaniye with its sand spit Kızkumu are villages, not resorts, and in the quiet months you get the table on the quay without booking.",
      "Deep, sheltered inlets such as Bencik and Dirsekbükü give calm nights, which is why yoga and wellness groups favour the gulf in May, June, late September and October.",
      "Green hills with old paths between bays make it the best walking and cycling coast on the route, and at the tip of the Datça peninsula the ruins of Knidos are best explored without the summer heat.",
    ],
  },
  {
    key: "bodrum-gocek",
    name: "One way from Bodrum through Hisarönü to Göcek",
    route: getRoute("turkey", "bodrum", "from-bodrum-to-gocek"),
    place: "/places-to-visit/turkey/gocek",
    why: [
      "A one-way week shows you three different coasts: the open Aegean off Bodrum, the quiet villages of the Gulf of Hisarönü and the pine islands of Göcek.",
      "Longer passages are more pleasant in spring and autumn, when the sun is softer and the wind usually lighter than in the summer peak.",
      "You fly into Bodrum and out of Dalaman, so no day is spent sailing back to where you started.",
    ],
  },
  {
    key: "gokova",
    name: "Gulf of Gökova from Bodrum",
    route: getRoute("turkey", "bodrum", "from-bodrum-to-gokova-and-return-to-bodrum"),
    place: "/places-to-visit/turkey/gokova",
    why: [
      "The most sheltered water near Bodrum: when a spring or autumn breeze picks up, the gulf stays calm, which is why captains like it in the quiet months.",
      "Sedir Island and English Harbour, the stops that fill with day boats in July, are far quieter in May and October.",
      "Short distances between bays, so cooler mornings can be slow and the swimming happens in the warm middle of the day.",
    ],
  },
  {
    key: "dodecanese",
    name: "Bodrum to the Greek islands of the North Dodecanese",
    route: getRoute("turkey", "bodrum", "from-bodrum-to-north-dodecanese-and-return-to-bodrum"),
    place: "/places-to-visit/greece/kos",
    why: [
      "The strong summer meltemi usually peaks in July and August. In May, June and late September the crossings to Kos, Leros, Patmos and Lipsi are gentler.",
      "Small harbours such as Lipsi and Arki have room on the quay outside the peak weeks, so you moor in the village, not outside it.",
      "Some small island tavernas close for the winter towards the end of October, so for the Greek side choose May, June, September or early October.",
    ],
  },
  {
    key: "gocek",
    name: "Göcek's 12 Islands from Fethiye",
    route: getRoute("turkey", "fethiye", "from-fethiye-to-gocek-islands-and-return-to-fethiye"),
    place: "/places-to-visit/turkey/gocek",
    why: [
      "A maze of islands and pine coves with short hops between them, ideal for families and first-timers who prefer an hour under way, not five.",
      "In August the most famous coves, such as Cleopatra's Bath, get crowded. In the low season you can often anchor close and swim straight off the boat.",
      "Fethiye's Lycian rock tombs and the Butterfly Valley path are much more pleasant in spring and autumn temperatures.",
    ],
  },
  {
    key: "kekova",
    name: "Kaş and Kekova from Fethiye",
    route: getRoute("turkey", "fethiye", "from-fethiye-to-kas-kalkan-kekova-and-return-to-fethiye"),
    place: "/places-to-visit/turkey/kas",
    why: [
      "This is the coast of ruins: the Sunken City, the castle of Simena and the rock tombs of Myra. Climbing to them is a pleasure at 24 °C and hard work at 38 °C.",
      "The water around Kaş is among the clearest on the coast, and it is still warm enough in October for long swims.",
      "Outside the summer peak, Kaleköy and Üçağız feel like fishing villages again rather than tour stops.",
    ],
  },
];

const bandTag: Record<LowSeasonRow["pick"]["band"], string> = {
  featured: "Our pick",
  value: "Best value",
  mid: "Mid-range",
  group: "Large groups",
  premium: "Premium",
};
const bandOrder: LowSeasonRow["pick"]["band"][] = ["value", "mid", "group", "premium"];
const byBand = (bands: LowSeasonRow["pick"]["band"][]) =>
  bands.flatMap((band) => rows.filter((r) => r.pick.band === band));

function BoatCard({ r }: { r: LowSeasonRow }) {
  const { y, pick } = r;
  const href = `/all-boats/${y.slug}`;
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm">
      <Link href={href} className="relative block aspect-[16/9] bg-sea-100">
        {y.images[0] && <Image src={y.images[0]} alt={`${y.name} ${y.type.toLowerCase()} in ${portName(y.port)}, available in the low season`} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />}
        <span className="absolute left-3 top-3 rounded-full bg-sun-400 px-3 py-1 text-xs font-bold text-sea-950">{r.save}% below peak</span>
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-sea-900">{bandTag[pick.band]}</span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-coral-500">
          {portName(y.port)} · {y.lengthM ? `${y.lengthM} m · ` : ""}{y.cabins} cabins{y.guests ? ` · ${y.guests} guests` : ""}
        </p>
        <h3 className="mt-1 font-display text-xl font-bold text-sea-900"><Link href={href} className="hover:text-sea-700">{y.name}</Link></h3>
        <p className="mt-1 font-bold text-sea-900">
          From <Money eur={r.low} /> / week <span className="text-sm font-normal text-slate-500">(peak <Money eur={r.peak} />)</span>
        </p>
        {y.guests ? <p className="text-xs text-slate-500">≈ <Money eur={Math.round(r.low / y.guests)} /> per person, all {y.guests} berths full</p> : null}
        <p className={`mt-2 text-sm text-slate-700 ${pick.band === "featured" ? "" : "line-clamp-3"}`} title={pick.band === "featured" ? undefined : pick.why}>{pick.why}</p>
        <p className="mt-2 text-xs text-slate-600"><span className="font-semibold text-sea-900">Route: </span>{pick.routeHint}</p>
        {pick.band === "featured" && (
          <p className="mt-2 rounded-lg bg-cream-50 px-3 py-2 text-xs text-slate-700">
            <span className="font-semibold text-sea-900">All inclusive on request: </span>
            all meals, soft drinks and local wine as one package, priced specially for the low season.
          </p>
        )}
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-3 text-sm font-bold">
          <Link href={href} className="text-sea-700 hover:text-coral-500">Details →</Link>
          <Link href={quote(y.name)} className="text-sea-700 hover:text-coral-500">Check my dates →</Link>
        </div>
      </div>
    </article>
  );
}

export default function LowSeasonPage() {
  const hero = rows.find((r) => r.pick.band === "featured")?.y.images[0] ?? rows[0]?.y.images[0];
  const priceCols = ["May", "June", "September", "October"];

  const faq = [
    {
      q: "When is low season for a gulet cruise in Turkey?",
      a: "Low season prices apply in May and October, and on some boats in late April and early November. June and September are the shoulder season, priced between low and high. July and August are high season.",
    },
    {
      q: "How much cheaper is a gulet in May or October?",
      a: `On the boats on this page the low season week is typically ${medianSave}% below the most expensive summer week, for exactly the same boat, crew and route. The lowest weekly price here is ${euro(cheapest.low)} on ${cheapest.y.name}.`,
    },
    {
      q: "Is the sea warm enough to swim in May?",
      a: "Yes for most people. The sea is around 19 to 21 °C in May and warms quickly through the month. Late May is noticeably warmer than early May. A thin wetsuit helps if you are sensitive to cool water.",
    },
    {
      q: "Is October too late for a gulet cruise?",
      a: "No. The first half of October usually feels like summer, with a sea above 20 °C. The weather becomes less settled later in the month, so captains choose sheltered routes such as the Gulf of Gökova or the Göcek islands.",
    },
    {
      q: "Are restaurants and villages open in the low season?",
      a: "On the Turkish coast, yes: harbour towns and most village restaurants stay open through May and October. Some small Greek island tavernas close towards the end of October.",
    },
    {
      q: "Can we make a low season week all inclusive?",
      a: "Yes. On our four featured boats, Prenses Esila, Prenses Bugce, Kaptan Mehmet Buğra and Bella Mare, we can add a full board and drinks package to the charter at a special low season price. Ask for it when you send your dates and we quote one total.",
    },
    {
      q: "What changes on board in low season?",
      a: "Nothing in the service. You get the same boat, crew, meals and route as in August. Air conditioning is rarely needed, and the crew can adapt the plan more freely because bays and harbours are less busy.",
    },
  ];

  return (
    <>
      <FaqJsonLd faq={faq} />
      <section className="relative overflow-hidden bg-sea-900 text-white">
        {hero && <Image src={hero} alt="Private gulet at anchor in a quiet bay on the Turkish coast in the low season" fill priority sizes="100vw" className="object-cover opacity-50" />}
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/70 via-sea-900/50 to-sea-950/80" />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:py-24">
          <Breadcrumbs items={[{ label: "Low Season Gulet Cruises", href: LOW_SEASON_HREF }]} />
          <p className="mt-6 font-display text-xl italic text-cream-100">Same boat, same crew, quieter sea</p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">Low Season Gulet Cruises: May, June, September and October</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            The weeks either side of summer are the best-kept secret of the Turkish coast. Warm days, empty bays and weekly rates typically{" "}
            {medianSave}% below August. Below are the boats we pick for these weeks, why we pick them, and the routes that are at their best when
            the crowds have gone.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={quote()} className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Check My Dates</Link>
            <a href="#boats" className="rounded-full border border-white/60 px-6 py-3 font-bold hover:bg-white/10">See the Boats</a>
          </div>
        </div>
      </section>
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-14">
          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Why sail in the quiet weeks</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {reasons.map((r) => (
                <li key={r.title} className="rounded-xl border border-sea-100 bg-cream-50 p-5">
                  <r.icon className="text-coral-500" size={22} />
                  <p className="mt-2 font-bold text-sea-900">{r.title}</p>
                  <p className="mt-1 text-sm text-slate-700">{r.text}</p>
                </li>
              ))}
            </ul>
            <div className="prose-ebc mt-6">
              <p>
                A private <Link href="/gulet-charter">gulet charter</Link> is priced by the week and by the month, and the boat costs the same to
                run whether the bay is full or empty. That is why the price gap between August and the quiet months is so wide, and why we think
                May and October are the smartest weeks to book if your dates are free.
              </p>
            </div>
          </section>

          <section id="boats" className="scroll-mt-28 space-y-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-sea-900">The boats we pick for the low season</h2>
              <p className="mt-2 text-slate-600">
                Every boat here has a confirmed {lowSeasonYear} price list. We chose them for the size of the low season saving, for a spread
                of group sizes and budgets, and for home ports that put the best quiet-month routes within reach.
              </p>
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-sea-900">Our low season picks</h3>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">{byBand(["featured"]).map((r) => <BoatCard key={r.y.slug} r={r} />)}</div>
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-sea-900">More boats with a low season price</h3>
              <p className="mt-1 text-sm text-slate-600">From best value to premium, and one boat for groups of up to 36.</p>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">{byBand(bandOrder).map((r) => <BoatCard key={r.y.slug} r={r} />)}</div>
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><CalendarDays className="text-coral-500" /> Which low season weeks</h2>
            <div className="mt-5 overflow-x-auto rounded-xl border border-sea-100">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-sea-900 text-white">
                  <tr><th className="p-3">When</th><th className="p-3"><Thermometer size={14} className="inline" /> Sea</th><th className="p-3">What it feels like</th><th className="p-3">Price level</th></tr>
                </thead>
                <tbody className="bg-white">
                  {months.map((m) => (
                    <tr key={m.m} className="border-b border-sea-100 last:border-0">
                      <td className="whitespace-nowrap p-3 font-semibold text-sea-900">{m.m}</td>
                      <td className="whitespace-nowrap p-3">{m.sea}</td>
                      <td className="p-3">{m.feel}</td>
                      <td className="p-3">{m.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Sea temperatures are typical for the coast between Bodrum and Fethiye. For July and August too, see our{" "}
              <Link href="/blog/best-time-for-a-blue-cruise-month-by-month" className="underline">month by month guide</Link>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">{lowSeasonYear} weekly prices side by side</h2>
            <p className="mt-2 text-slate-600">Euros per week for the whole boat with crew, not per person.</p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-sea-100">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-sea-900 text-white">
                  <tr>
                    <th className="p-3">Boat</th>
                    <th className="p-3">Guests</th>
                    {priceCols.map((m) => <th key={m} className="px-2 py-3 text-right">{m.slice(0, 3)}</th>)}
                    <th className="px-2 py-3 text-right">Peak</th>
                    <th className="px-2 py-3 text-right">Saving</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {rows.map((r) => (
                    <tr key={r.y.slug} className="border-b border-sea-100 last:border-0">
                      <td className="whitespace-nowrap p-3 font-semibold"><Link href={`/all-boats/${r.y.slug}`} className="text-sea-700 underline">{r.y.name}</Link></td>
                      <td className="p-3">{r.y.guests ?? "–"}</td>
                      {priceCols.map((m) => <td key={m} className="px-2 py-3 text-right tabular-nums">{r.month[m] ? <Money eur={r.month[m]!} /> : "–"}</td>)}
                      <td className="px-2 py-3 text-right tabular-nums"><Money eur={r.peak} /></td>
                      <td className="px-2 py-3 text-right font-bold text-coral-500">{r.save}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Saving compares the cheapest low season week with the most expensive week of the year. What is included, such as fuel or food, differs
              by boat; each boat page lists its extras. For the median of all {lowSeasonYear} gulet prices see our{" "}
              <Link href="/gulet-price-index" className="underline">gulet price index</Link>. Prefer one price with food and drinks included? See the{" "}
              <Link href={ALL_INCLUSIVE_HREF} className="underline">all inclusive weeks from Bodrum</Link>.<FxNote />
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Routes that shine in the quiet months</h2>
            <p className="mt-2 text-slate-600">
              Not day-by-day plans, but the reasons each route works better in spring and autumn. Your captain fixes the exact bays around the
              wind once you are on board.
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {routes.map((r) => (
                <article key={r.key} className="rounded-2xl border border-sea-100 bg-white p-5">
                  <h3 className="font-display text-xl font-bold text-sea-900">{r.name}</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">{r.why.map((w) => <li key={w}>{w}</li>)}</ul>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm font-bold">
                    {r.route && <Link href={routeHref(r.route)} className="text-sea-700 hover:text-coral-500">The full 7-night route →</Link>}
                    <Link href={r.place} className="text-sea-700 hover:text-coral-500">About the area →</Link>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-4 text-slate-700">
              Not sure which coast suits your group? Our guide to <Link href="/places-to-visit/turkey" className="font-semibold text-sea-700 underline">blue cruises in Turkey</Link>{" "}
              compares every home port.
            </p>
          </section>

          <NewsletterBox source="low-season" />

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
            <p className="font-display text-3xl font-bold">Is your quiet week still free?</p>
            <p className="mx-auto mt-2 max-w-xl text-white/80">
              Tell us your dates and group size, and we check these boats and others for your week. We reply within 24 hours with availability
              and the confirmed price.
            </p>
            <Link href={quote()} className="mt-5 inline-block rounded-full bg-sun-400 px-8 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Check Availability</Link>
          </section>
        </div>
        <aside className="space-y-6">
          <SidebarSearch country="turkey" />
          <div className="space-y-6 lg:sticky lg:top-24">
            <BrokerCard />
            <Link href="/all-boats" className="block rounded-xl border border-sea-100 bg-white p-5 font-semibold text-sea-700 hover:shadow">
              See every boat →
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
