import { InlineLinks } from "@/components/InlineLinks";
import { INDEX_YEAR, indexRows, indexSummary } from "@/lib/price-index";
import { cabinFrom } from "@/lib/cabin-cruises";
import { euro } from "@/lib/prices";
import { QuestionAnswers, qaSchema } from "@/components/QuestionAnswers";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Anchor, CalendarDays, Clock, Coffee, Moon, ShieldCheck, Ship, Star, Sun, Users, Utensils, Waves } from "lucide-react";
import { BrokerCard } from "@/components/BrokerCard";
import { SidebarSearch } from "@/components/SidebarSearch";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { NewsletterBox } from "@/components/NewsletterBox";
import { RouteCard } from "@/components/RouteCard";
import { TrustBar } from "@/components/TrustBar";
import { YachtCard } from "@/components/YachtCard";
import { routes, yachts } from "@/lib/content";
import { site } from "@/lib/site";
import { alternatesFor } from "@/i18n/config";

export const metadata: Metadata = {
  title: { absolute: "What Is a Blue Cruise? Meaning, History & How It Works | eBlueCruise" },
  description:
    "What a blue cruise is: a week on a wooden gulet with captain, chef and crew, sailing the bays of Turkey, Greece or Croatia. Where the name comes from and how it works.",
  alternates: alternatesFor("whatis", "en"),
};

const day = [
  { icon: Coffee, time: "Morning", text: "Breakfast on the aft deck, a swim straight off the boat, then a short sail of two or three hours to the next bay." },
  { icon: Utensils, time: "Midday", text: "Lunch at anchor in a quiet cove. The chef cooks fresh, local food every day, from meze and salads to grilled fish." },
  { icon: Waves, time: "Afternoon", text: "Swimming, snorkelling, paddleboarding or a nap in the shade. Some days bring a village walk or an ancient site." },
  { icon: Moon, time: "Evening", text: "Dinner under the stars in a sheltered bay or a small harbour. No packing, no check-out, no traffic." },
];

const ways = [
  {
    icon: Ship,
    title: "Private gulet charter",
    price: "From about €5,000 a week for the whole boat",
    text: "The yacht, the crew and the route are only for your group. Ideal for families, friends and celebrations.",
    href: "/gulet-charter",
    cta: "See the gulets",
  },
  {
    icon: Users,
    title: "Cabin charter",
    price: `From ${euro(cabinFrom(3))} per person for 3 nights`,
    text: "Book one cabin on a gulet with a fixed weekly route and share the boat with other guests. Full board in Turkey.",
    href: "/cabin-charter",
    cta: "See cabin cruises",
  },
  {
    icon: CalendarDays,
    title: "3 nights charter",
    price: "Spring and autumn",
    text: "A short private cruise when you only have a long weekend. Many yachts accept it outside July and August.",
    href: "/3-nights-charter",
    cta: "Short cruises",
  },
];

const why = [
  { icon: Clock, title: `Since ${site.since}`, text: "15 seasons planning blue cruises on the Turkish coast." },
  { icon: ShieldCheck, title: `TÜRSAB licence ${site.legal.licence}`, text: "A licensed travel agency, with written contracts and protected payments." },
  { icon: Anchor, title: "Boats we know", text: "We visit the yachts and meet the captains before we offer them to you." },
  { icon: Star, title: "Rated 4.8 on Google", text: "Guests praise the crews, the food and the planning." },
];

const families = {
  q: "Is a blue cruise good for families with kids?",
  a: "Yes, a private blue cruise suits families well. The boat, the crew and the route are only for your group, so you choose the bays and how long you stay for swimming. Cabin cruises are different: our cabin cruises in Turkey do not accept children under 10. For family-friendly weeks, compare our [gulet routes in Turkey](/itineraries/turkey).",
};

function varyAnswer() {
  const rows = indexRows();
  const t = indexSummary(rows);
  const short = indexSummary(rows.filter((x) => x.y.lengthM !== null && x.y.lengthM < 30));
  const long = indexSummary(rows.filter((x) => x.y.lengthM !== null && x.y.lengthM >= 30));
  const pct = (a: number, b: number) => Math.round((a / b - 1) * 100);
  return `Size and season matter most. In ${INDEX_YEAR} the median high season week costs ${pct(t.high, t.low)}% more than a low season week, and gulets of 30 m and over cost about ${pct(long.low, short.low)}% more than shorter ones. The departure port and the boat's equipment play a smaller part. See the [gulet price index](/gulet-price-index).`;
}

const faq = [
  { q: "What is a blue cruise?", a: "A blue cruise is a holiday on a traditional wooden gulet or a crewed yacht. You sail a short distance each day along the coast of Turkey, Greece or Croatia, swim in quiet bays, eat fresh food cooked on board and sleep in your own cabin." },
  { q: "Where does the name blue cruise come from?", a: "The name comes from the Turkish 'Mavi Yolculuk'. Writers and artists from Bodrum, led by Cevat Şakir Kabaağaçlı, known as the Fisherman of Halicarnassus, made these trips on sponge divers' boats popular in the mid 20th century." },
  { q: "Why do gulet prices vary so much?", a: varyAnswer() },
  { q: "How long is a blue cruise?", a: "The classic blue cruise is 7 nights and 8 days, usually Saturday to Saturday. Short 3 night cruises are easiest in spring and autumn, and some boats accept them in high season on request." },
  { q: "When is the best time for a blue cruise?", a: "The season runs from April to November. June and September offer warm water and fewer boats, July and August are the warmest and busiest months, and May and October are ideal for quiet cruises." },
  { q: "Do I need sailing experience?", a: "No. A professional captain and crew sail the boat, cook and look after you. You only need to relax." },
];

export default function WhatIsABlueCruisePage() {
  const hero = yachts.find((y) => y.slug === "bella-mare")?.images[0];
  const boats = ["gazella", "queen-of-makri", "maia"].map((s) => yachts.find((y) => y.slug === s)).filter((y) => y !== undefined);
  const picks = ["from-bodrum-to-gokova-and-return-to-bodrum", "from-marmaris-to-fethiye", "from-fethiye-to-kas-kalkan-kekova-and-return-to-fethiye"]
    .map((s) => routes.find((r) => r.slug === s))
    .filter((r) => r !== undefined);
  return (
    <>
      <FaqJsonLd faq={qaSchema([...faq, families])} />
      <section className="relative overflow-hidden bg-sea-950 text-white">
        {hero && <Image src={hero} alt="A gulet at anchor in a bay on the Turkish coast" fill priority sizes="100vw" className="object-cover opacity-45" />}
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <p className="text-sm font-bold uppercase tracking-widest text-sun-400">Blue cruise explained</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl">What Is a Blue Cruise?</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/90">
            A week on a wooden gulet with your own captain, chef and crew. Turquoise bays, fresh food, ancient ruins and nothing to plan.
            It is the most relaxing way to see the coast of Turkey, Greece and Croatia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/get-a-quote?interest=Blue%20cruise" className="rounded-full bg-sun-400 px-7 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">
              Get a free quote
            </Link>
            <Link href="/itineraries/turkey" className="rounded-full border-2 border-white px-7 py-3 font-bold uppercase hover:bg-white hover:text-sea-900">
              See the routes
            </Link>
          </div>
        </div>
      </section>
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-[1fr_340px]">
        <div className="space-y-16">
          <section className="prose-ebc">
            <h2>A holiday that moves with you</h2>
            <p>
              On a <strong>blue cruise</strong> your hotel, your restaurant and your beach club travel with you. Each day the gulet sails a few
              hours to a new bay, often one you can only reach by sea. You unpack once, swim whenever you like and let the crew take care of
              everything else.
            </p>
            <p>
              Ready to choose your boat and dates? Start planning your <Link href="/">blue cruise holidays</Link> in Turkey, Greece or Croatia
              with us.
            </p>
            <h2>Where the name comes from: Mavi Yolculuk</h2>
            <p>
              &ldquo;Blue cruise&rdquo; is the English name for the Turkish <em>Mavi Yolculuk</em>, the <Link href="/">blue voyage</Link>. The term was popularised
              by the writer Cevat Şakir Kabaağaçlı, known as the &ldquo;Fisherman of Halicarnassus&rdquo;, and his circle of friends. In the
              1950s and 1960s they set out from Bodrum and sailed along the Aegean and Mediterranean coast, stopping in quiet bays to swim, talk
              and share long meals on deck.
            </p>
            <p>
              The writer Azra Erhat described these journeys in her book <em>Mavi Yolculuk</em>, published in 1962, and the book made the name
              widely known. Today a blue cruise means a gulet holiday along that same coast. The boats now have private cabins and a crew who
              cook for you, but the idea is the same: slow days at sea, good food and good company.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">A day on board</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {day.map((d) => (
                <li key={d.time} className="flex gap-4 rounded-2xl border border-sea-100 bg-white p-5">
                  <d.icon className="h-6 w-6 shrink-0 text-coral-500" />
                  <div>
                    <p className="font-bold text-sea-900">{d.time}</p>
                    <p className="mt-1 text-sm text-slate-700">{d.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Three ways to go</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {ways.map((w) => (
                <Link key={w.title} href={w.href} className="group flex flex-col rounded-2xl border border-sea-100 bg-white p-5 hover:border-sea-300 hover:shadow-md">
                  <w.icon className="h-7 w-7 text-sea-700" />
                  <p className="mt-3 font-display text-xl font-bold text-sea-900">{w.title}</p>
                  <p className="mt-1 text-sm font-semibold text-coral-500">{w.price}</p>
                  <p className="mt-2 flex-1 text-sm text-slate-700">{w.text}</p>
                  <p className="mt-4 text-sm font-bold uppercase text-sea-700 group-hover:text-coral-500">{w.cta} →</p>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-end justify-between">
              <h2 className="font-display text-3xl font-bold text-sea-900">Favourite blue cruise routes</h2>
              <Link href="/itineraries" className="text-sm font-semibold text-sea-700 hover:underline">All routes →</Link>
            </div>
            <p className="mt-2 text-slate-700">
              On a <Link href="/places-to-visit/turkey" className="font-semibold text-sea-700 underline">blue cruise in Turkey</Link> the classic
              routes start from Bodrum, Marmaris, Fethiye, Göcek and Bozburun. You can also sail the Dodecanese islands of{" "}
              <Link href="/places-to-visit/greece" className="font-semibold text-sea-700 underline">Greece</Link> or the Dalmatian coast of{" "}
              <Link href="/places-to-visit/croatia" className="font-semibold text-sea-700 underline">Croatia</Link>.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">{picks.map((r) => <RouteCard key={r.slug} route={r} />)}</div>
          </section>

          <section className="rounded-2xl bg-sea-50 p-6">
            <div className="flex items-center gap-3">
              <Sun className="h-7 w-7 text-sun-500" />
              <h2 className="font-display text-2xl font-bold text-sea-900">When to go</h2>
            </div>
            <p className="mt-3 text-slate-700">
              The season runs from <strong>April to November</strong>. June and September bring warm water and quieter bays. July and August
              are the hottest and busiest months, so book early. May and October are perfect for short, peaceful cruises and lower prices.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Why book your blue cruise with us</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {why.map((w) => (
                <li key={w.title} className="flex gap-4 rounded-2xl border border-sea-100 bg-white p-5">
                  <w.icon className="h-6 w-6 shrink-0 text-sea-700" />
                  <div>
                    <p className="font-bold text-sea-900">{w.title}</p>
                    <p className="mt-1 text-sm text-slate-700">{w.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <figure className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
              <blockquote className="text-lg text-slate-700">
                &ldquo;We have had the most wonderful week on The Queen of Karia. The crew have been brilliant and the food excellent.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-sea-900">
                Victoria, UK · <Link href="/testimonials" className="text-sea-700 underline">More guest reviews</Link>
              </figcaption>
            </figure>
          </section>

          <section>
            <div className="flex items-end justify-between">
              <h2 className="font-display text-3xl font-bold text-sea-900">Gulets our guests love</h2>
              <Link href="/gulet-charter" className="text-sm font-semibold text-sea-700 hover:underline">All gulets →</Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {boats.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}
            </div>
          </section>

          <QuestionAnswers items={[families]} schema={false} className="[&>section]:mt-0" />

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Blue cruise questions</h2>
            <div className="mt-6 space-y-3">
              {faq.map((f) => (
                <details key={f.q} className="group rounded-xl border border-sea-100 bg-white p-5">
                  <summary className="cursor-pointer list-none font-bold text-sea-900 group-open:text-coral-500">{f.q}</summary>
                  <p className="mt-3 text-slate-700"><InlineLinks text={f.a} className="font-semibold text-sea-700 underline" /></p>
                </details>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-sea-900 p-8 text-white">
            <h2 className="font-display text-3xl font-bold">Ready for your blue cruise?</h2>
            <p className="mt-2 max-w-xl text-white/85">
              Tell us your dates and group size. Within 24 hours you get a short list of yachts that really fit, with clear prices.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/get-a-quote?interest=Blue%20cruise" className="rounded-full bg-sun-400 px-7 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">
                Get a free quote
              </Link>
              <Link href="/cabin-charter/book" className="rounded-full border-2 border-white px-7 py-3 font-bold uppercase hover:bg-white hover:text-sea-900">
                Book a cabin
              </Link>
            </div>
          </section>
        </div>
        <aside className="space-y-6">
          <SidebarSearch />
          <div className="space-y-6 lg:sticky lg:top-24">
            <BrokerCard />
            <NewsletterBox source="what-is-a-blue-cruise" />
          </div>
        </aside>
      </div>
    </>
  );
}
