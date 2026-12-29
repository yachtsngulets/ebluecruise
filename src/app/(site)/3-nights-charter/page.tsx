import { InlineLinks } from "@/components/InlineLinks";
import { qaSchema } from "@/components/QuestionAnswers";
import type { Metadata } from "next";
import { SidebarSearch } from "@/components/SidebarSearch";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Info, Sun, Wallet, Anchor, Clock, Sparkles, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { NewsletterBox } from "@/components/NewsletterBox";
import { TrustBar } from "@/components/TrustBar";
import { boatCategories } from "@/lib/categories";
import { yachts } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "3 Nights Gulet Charter in Turkey | Short Blue Cruise Breaks | eBlueCruise" },
  description:
    "Short on time? Book a private 3 night blue cruise in April, May, June, September, October or November. Gulets and yachts from Bodrum, Marmaris, Fethiye and Göcek, priced for your group.",
  alternates: { canonical: "/3-nights-charter" },
};

const quote = `/get-a-quote?interest=${encodeURIComponent("3 Nights Charter")}`;
const months = [
  { m: "April", note: "Spring green, quiet bays" },
  { m: "May", note: "Warm days, wild flowers" },
  { m: "June", note: "Early summer, sea warming up" },
  { m: "September", note: "Warmest sea of the year" },
  { m: "October", note: "Golden light, calm coves" },
  { m: "November", note: "Mild days, no crowds" },
];

const why = [
  { icon: Clock, title: "Perfect for a long weekend", text: "Board on Friday, be back on Monday. A real blue cruise without using a full week of holiday." },
  { icon: Wallet, title: "A lower total budget", text: "You pay for 3 nights instead of 7, so a private gulet becomes affordable for small groups and couples." },
  { icon: Sun, title: "The best weather to sail", text: "Spring and autumn bring warm water, soft sunshine and empty anchorages, without the heat of August." },
  { icon: Sparkles, title: "A taste before the big trip", text: "Try life on a gulet before you book a full week, or add a short cruise to a land holiday in Turkey." },
];

const routes = [
  {
    port: "Bodrum",
    title: "Bodrum and the Gulf of Gökova",
    days: [
      "Board in Bodrum in the afternoon and cruise to Kara Ada for a swim in the warm spring cave, then anchor for the night.",
      "Sail east into the Gulf of Gökova to Orak Island, famous for its turquoise water, and spend the evening in a quiet bay such as Çökertme.",
      "A slow day of swimming stops along the gulf, then return towards Bodrum for a last dinner on board.",
      "Breakfast on board and disembark in Bodrum in the morning.",
    ],
  },
  {
    port: "Göcek",
    title: "Göcek and the 12 Islands",
    days: [
      "Board in Göcek and cruise to Yassıca Islands, a group of tiny islets with shallow, clear water.",
      "Visit Tersane Island with its old ruins, Cleopatra's Baths and the pine-covered bays of Sarsala and Bedri Rahmi.",
      "Swim and paddle in Göbün and Boynuz Bükü, two of the most sheltered coves of the Fethiye Gulf.",
      "Breakfast on board and disembark in Göcek in the morning.",
    ],
  },
  {
    port: "Marmaris",
    title: "Marmaris, Ekincik and Dalyan",
    days: [
      "Board in Marmaris and cruise along the coast to a quiet bay for your first swim and dinner at anchor.",
      "Sail to Ekincik. From here a small river boat can take you up the Dalyan delta to the rock tombs of Kaunos and İztuzu turtle beach.",
      "Return west with swim stops in the bays near Kumlubük and Turunç.",
      "Breakfast on board and disembark in Marmaris in the morning.",
    ],
  },
  {
    port: "Fethiye",
    title: "Fethiye, Gemiler and Butterfly Valley",
    days: [
      "Board in Fethiye and cruise to a sheltered bay in the Fethiye Gulf for an evening swim.",
      "Sail south to Ölüdeniz and Butterfly Valley, a gorge with a waterfall that opens onto a small beach.",
      "Visit St. Nicholas Island (Gemiler) with its Byzantine ruins, then anchor in a quiet cove nearby.",
      "Breakfast on board and return to Fethiye in the morning.",
    ],
  },
];

const steps = [
  { title: "Tell us your dates", text: "Choose 3 nights between April and June or September and November, and tell us how many guests." },
  { title: "We check the fleet", text: "We ask the boats in your area which ones accept a 3 night charter on those dates." },
  { title: "You get hand-picked offers", text: "Within 24 hours you receive the available gulets and yachts with a clear package price." },
  { title: "Confirm and sail", text: "Sign the charter contract, pay the deposit and get ready for your short blue cruise." },
];

const worthIt = { q: "Is a 3-night gulet cruise worth it?", a: "Yes, a 3-night gulet cruise is worth it if you have a long weekend or want to try a blue cruise before booking a full week. You still get a private boat, quiet bays and meals cooked by the crew, for a much lower total budget. For a full week, read about a [blue cruise in Turkey](/places-to-visit/turkey)." };

const faq = [
  {
    q: "Can I book a 3 night gulet charter in July or August?",
    a: "Sometimes. In July and August most gulets take weekly charters, usually Saturday to Saturday, so 3 night charters are easiest from April to June and from September to November. Some boats accept a short charter in high season on request, especially for last-minute dates, so it is always worth asking.",
  },
  {
    q: "Can you hire a gulet for 5 nights?",
    a: "Yes, in April, May, June, September, October and November some gulets accept a private charter of 5 nights, depending on the bookings before and after. In July and August most private charters are 7 nights, but some boats accept a shorter one on request, especially for last-minute dates. Send us your dates and the number of nights, and we ask the boats in your area which ones accept it.",
  },
  {
    q: "Why can't I see a list of boats for 3 night charters?",
    a: "Each yacht owner decides week by week whether to accept a short charter, depending on the bookings before and after. Instead of showing a list that changes every day, we check the fleet for your exact dates and send you the boats that are really available.",
  },
  {
    q: "How much does a 3 night charter cost?",
    a: "The price depends on the boat, the month and the number of guests. As a rule, a short charter costs a little more per night than a weekly one, but your total budget is much lower. Send us your dates and group size and we will send you exact package prices.",
  },
  {
    q: "Which ports can a 3 night cruise start from?",
    a: "The most popular starting ports are Bodrum, Marmaris, Fethiye and Göcek. The boat usually starts and ends in the same port, so you do not need extra transfers.",
  },
  {
    q: "What is included in a 3 night charter?",
    a: "The yacht with its captain and crew, bed linen and towels. On most gulets in Turkey cruising fuel and port fees are included. Marina entry in Göcek is extra on many boats. On some luxury yachts and motor yachts, and on all bareboats and catamarans, every running cost, cruising fuel included, is paid from an APA; each boat page shows which applies. Food and drinks can be added as a full board package or paid on board, depending on the boat. Everything is listed clearly in your offer.",
  },
  {
    q: "Can we change the route?",
    a: "Yes. The sample routes on this page are only ideas. Your captain will shape the route around the weather and your wishes, staying within a comfortable sailing distance for 3 nights.",
  },
];

export default function ThreeNightsPage() {
  const heroPhoto = yachts.find((y) => y.slug === "queen-of-makri")?.images[0];
  return (
    <>
      <FaqJsonLd faq={[...qaSchema([worthIt]), ...faq]} />
      <section className="relative overflow-hidden bg-sea-900 text-white">
        {heroPhoto && <Image src={heroPhoto} alt="Gulet on a short 3 night blue cruise in Turkey" fill priority sizes="100vw" className="object-cover opacity-50" />}
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/70 via-sea-900/50 to-sea-950/80" />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:py-24">
          <Breadcrumbs items={[{ label: "3 Nights Charter", href: "/3-nights-charter" }]} />
          <p className="mt-6 font-display text-xl italic text-cream-100">Short on time, big on blue</p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">3 Nights Gulet Charter in Turkey</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            A private blue cruise does not have to take a whole week. In spring and autumn you can charter a gulet or yacht for just
            3 nights: swim in turquoise bays, eat fresh meals cooked on board and fall asleep under the stars, all in a long weekend.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={quote} className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Ask for 3 Night Offers</Link>
            <a href="#routes" className="rounded-full border border-white/60 px-6 py-3 font-bold hover:bg-white/10">See Sample Routes</a>
          </div>
        </div>
      </section>
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1fr_360px]">
        <div className="space-y-14">
          <section className="rounded-2xl border-l-4 border-sun-400 bg-cream-100 p-6">
            <div className="flex gap-3">
              <Info className="mt-1 shrink-0 text-sea-700" />
              <div>
                <h2 className="font-display text-2xl font-bold text-sea-900">How 3 night charters work</h2>
                <p className="mt-2 text-slate-700">
                  We offer special 3 night charters in <strong>April, May, June, September, October and November</strong>. Because each
                  yacht owner decides week by week whether to accept a short charter, we do not list fixed boats for these trips on the
                  site. Tell us your dates and group size, and we will send you offers from the gulets and yachts that are available for
                  exactly those days.
                </p>
                <Link href={quote} className="mt-4 inline-block rounded-full bg-sea-700 px-5 py-2 text-sm font-bold text-white hover:bg-sea-900">
                  Request my 3 night offers
                </Link>
              </div>
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><CalendarDays className="text-coral-500" /> When you can sail</h2>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {months.map((x) => (
                <li key={x.m} className="rounded-xl border border-sea-100 bg-white p-4">
                  <p className="font-display text-xl font-bold text-sea-900">{x.m}</p>
                  <p className="text-sm text-slate-600">{x.note}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-slate-500">July and August are reserved for weekly charters on almost every boat.</p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Why choose a 3 night blue cruise?</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {why.map((w) => (
                <div key={w.title} className="rounded-2xl border border-sea-100 bg-white p-5">
                  <w.icon className="text-sea-500" />
                  <p className="mt-3 font-bold text-sea-900">{w.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{w.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">{worthIt.q}</h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              <InlineLinks text={worthIt.a} className="font-semibold text-sea-700 underline" />
            </p>
          </section>

          <section id="routes" className="scroll-mt-28">
            <h2 className="font-display text-3xl font-bold text-sea-900">Sample 3 night routes</h2>
            <p className="mt-2 text-slate-600">Ideas to get you dreaming. Your captain adapts the route to the weather and to you.</p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {routes.map((r) => (
                <article key={r.port} className="rounded-2xl border border-sea-100 bg-white p-5 shadow-sm">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-coral-500"><Anchor size={14} /> From {r.port}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-sea-900">{r.title}</h3>
                  <ol className="mt-3 space-y-2 text-sm text-slate-700">
                    {r.days.map((d, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sea-100 text-xs font-bold text-sea-900">{i + 1}</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ol>
                  <Link href={`/get-a-quote?interest=${encodeURIComponent(`3 Nights Charter from ${r.port}`)}`} className="mt-4 inline-block text-sm font-bold text-sea-700 hover:text-coral-500">
                    Ask for this route →
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <NewsletterBox source="3-nights-charter" />

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">How to book</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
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
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><Users className="text-coral-500" /> Which boat suits you?</h2>
            <p className="mt-2 text-slate-600">Browse our fleet by type to see the style you like. We will check which of them can take a 3 night charter on your dates.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {boatCategories.slice(0, 4).map((c) => (
                <Link key={c.slug} href={c.path} className="rounded-full border border-sea-500 px-4 py-2 text-sm font-bold text-sea-700 hover:bg-sea-500 hover:text-white">
                  {c.label}
                </Link>
              ))}
            </div>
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
            <p className="font-display text-3xl font-bold">Ready for a short escape at sea?</p>
            <p className="mx-auto mt-2 max-w-xl text-white/80">Send us your dates. We will reply within 24 hours with the gulets and yachts available for 3 nights.</p>
            <Link href={quote} className="mt-5 inline-block rounded-full bg-sun-400 px-8 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Get My 3 Night Offers</Link>
          </section>
        </div>
        <aside className="space-y-6">
          <SidebarSearch />
          <div className="space-y-6 lg:sticky lg:top-24">
          <BrokerCard />
          </div>
        </aside>
      </div>
    </>
  );
}
