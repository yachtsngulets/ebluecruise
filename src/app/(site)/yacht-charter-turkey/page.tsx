import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Anchor, CalendarDays, Gem, Plane, ShieldCheck, Ship, Users, Waves } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { NewsletterBox } from "@/components/NewsletterBox";
import { ReadMore } from "@/components/ReadMore";
import { SectionTabs } from "@/components/SectionTabs";
import { SidebarSearch } from "@/components/SidebarSearch";
import { TrustBar } from "@/components/TrustBar";
import { YachtCard } from "@/components/YachtCard";
import { FxNote, Money } from "@/components/Money";
import { getRoute, getYacht, portName, routeHref, yachtHref } from "@/lib/content";
import { getCategory, typeRank } from "@/lib/categories";
import { euro } from "@/lib/prices";
import { guletGuestRange, indexRows, indexSummary } from "@/lib/price-index";
import { ALL_INCLUSIVE_HREF } from "@/lib/all-inclusive";
import { LOW_SEASON_HREF } from "@/lib/low-season";
import { site } from "@/lib/site";
import {
  TURKEY_PORTS,
  YACHT_TURKEY_HREF,
  YACHT_TURKEY_YEAR,
  fleetSummary,
  groupGulets,
  luxuryYachts,
  portStats,
  typePhoto,
  typeStats,
} from "@/lib/yacht-charter-turkey";

const s = fleetSummary();
const types = typeStats().toSorted((a, b) => typeRank(a.category) - typeRank(b.category));
const lux = luxuryYachts(9);
const gulets = indexSummary(indexRows());
const guestRange = guletGuestRange();
const grp = groupGulets();
const nDodec = getRoute("turkey", "bodrum", "from-bodrum-to-north-dodecanese-and-return-to-bodrum");
const r50 = (n: number) => Math.round(n / 50) * 50;

const TITLE = "Luxury Yacht Charter Turkey: Private Yachts & 2027 Prices | eBlueCruise";
const DESCRIPTION = `Private yacht charter in Turkey: ${s.crewed} crewed gulets, luxury motorsailers, motor yachts and trawlers in Bodrum, Marmaris, Fethiye and Göcek, with real ${YACHT_TURKEY_YEAR} weekly prices from ${euro(s.from)}, what is included and the best routes.`;

const OG_IMAGE = { url: "/og/yacht-charter-turkey.jpg", width: 1200, height: 630, alt: "Meira, a three-masted luxury motorsailer under sail for private yacht charter in Turkey" };

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: YACHT_TURKEY_HREF },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

const quote = (extra?: string) => `/get-a-quote?interest=${encodeURIComponent(extra ? `Yacht charter Turkey: ${extra}` : "Yacht charter Turkey")}`;

/** What each boat type is like and who it suits. Counts and prices are added from the data. */
const typeText: Record<string, { what: string; best: string }> = {
  gulet: {
    what: "The traditional wooden Turkish yacht, built for this coast: wide shaded decks, big sunbeds at the bow and a crew of three to seven. She cruises gently, mostly under engine, from bay to bay.",
    best: "Families and groups of friends who want space, good food and the best value per person.",
  },
  motorsailer: {
    what: "Large modern yachts built on the gulet idea, often 35 to 55 metres, with hotel-style cabins, more crew, jacuzzis, big tenders and long lists of water toys. This is the top of the Turkish market.",
    best: "Guests who want a superyacht level of finish and service on a classic Turkish route.",
  },
  trawler: {
    what: "A steady, economical motor boat with a flybridge for sunset drinks. Smaller than a gulet, so it feels private and is easy to run for a week in the sheltered bays.",
    best: "Couples and small families, especially around Fethiye and the Göcek islands.",
  },
  "motor-yacht": {
    what: "Fast fibreglass yachts with stabilisers, air conditioning everywhere and modern tech. They cover in an hour what a gulet covers in three, so one week can take in more of the coast.",
    best: "Guests who like speed, short passages and a busy plan with beach clubs and marinas.",
  },
  catamaran: {
    what: "Two hulls, lots of deck and trampoline space and very little heel under sail. Most are chartered without crew, with a skipper as an option.",
    best: "Families and friends who want to sail themselves and reach shallow bays.",
  },
  bareboat: {
    what: "A sailing yacht without crew: you are the skipper. One person on board needs a recognised sailing licence and the experience to match.",
    best: "Experienced sailors who want their own pace and route.",
  },
};

/** Short, original notes on each home port. Arrival times come from our port guides. */
const portText: Record<string, { lead: string; more: string[]; airport: string }> = {
  bodrum: {
    lead: "Bodrum has the biggest charter fleet in Turkey and most of the country's luxury motorsailers. From here you can stay in the sheltered Gulf of Gökova, cross to the Greek islands of the North Dodecanese, or sail one way along the coast towards Göcek.",
    more: [
      "If you want a large yacht with a jacuzzi, a big crew and a long toy list, Bodrum gives you the widest choice. It is also the easiest place to mix a quiet week at anchor with an evening in a lively marina: Yalıkavak and Türkbükü are a short hop from the town.",
      "The Gulf of Gökova to the east is the classic Bodrum week: Orak Island, Çökertme, the Seven Islands, Longoz and English Harbour, all within short passages of each other.",
    ],
    airport: "Milas–Bodrum (BJV), about 40 minutes",
  },
  marmaris: {
    lead: "Marmaris sits at the start of two quiet gulfs, Hisarönü and Bozburun, where the villages are small and the bays are deep and green. Its fleet is strong in gulets and motorsailers, and it is the main base in Turkey for catamarans and bareboats.",
    more: [
      "A week from Marmaris usually means Selimiye, Bozburun, Kızkumu sand spit, Bencik and the Datça peninsula, with Knidos at its tip. The water here keeps its warmth late into the autumn.",
      "Because its marinas are large and well equipped, Marmaris is where most sailing yachts and catamarans start, so it is the place for a sail-yourself week as well as a crewed one.",
    ],
    airport: "Dalaman (DLM), about 1.5 hours",
  },
  fethiye: {
    lead: "Fethiye opens onto the Lycian coast: Ölüdeniz, Butterfly Valley, Gemiler Island and, further east, Kaş and the Sunken City of Kekova. Its fleet mixes good-value gulets with small, economical trawlers.",
    more: [
      "Ruins and nature are the reason to choose Fethiye: Lycian rock tombs above the harbour, the walking path to Butterfly Valley, and the clear water around Kaş.",
      "The Göcek islands are only a few hours away, so many Fethiye weeks spend part of the time in the 12 Islands.",
    ],
    airport: "Dalaman (DLM), about 50 minutes",
  },
  gocek: {
    lead: "Göcek is a yachting village on the calmest water of the coast, with six marinas and the 12 Islands on its doorstep, and the favourite harbour of Turkey's motor yachts. It has the shortest airport transfer of any charter port in Turkey.",
    more: [
      "Short hops between pine coves make Göcek ideal for families and first-time guests: an hour under way, then a swim. Yassıca, Tersane Island, Cleopatra's Bath and Sarsala are all close together.",
      "Only a few of the boats on our lists are based in Göcek itself. Many yachts that cruise the 12 Islands come from Fethiye, about an hour away by sea, and we can often arrange boarding in Göcek on request. Marina entry in Göcek is extra on many boats; your offer shows whether it applies.",
    ],
    airport: "Dalaman (DLM), about 25 minutes",
  },
};

const routes = [
  { name: "Gulf of Gökova", from: "Bodrum", r: getRoute("turkey", "bodrum", "from-bodrum-to-gokova-and-return-to-bodrum"), text: "The most sheltered week near Bodrum: pine bays, Sedir Island's sand and the fishing village of Çökertme." },
  { name: "Gulf of Hisarönü and Bozburun", from: "Marmaris", r: getRoute("turkey", "marmaris", "from-marmaris-to-marmaris"), text: "Village quays, boatyards where gulets are still built by hand, and Knidos at the tip of the Datça peninsula." },
  { name: "Göcek's 12 Islands", from: "Fethiye", r: getRoute("turkey", "fethiye", "from-fethiye-to-gocek-islands-and-return-to-fethiye"), text: "Calm water, short passages and a different cove for every swim. The easiest week for children." },
  { name: "Kaş, Kalkan and Kekova", from: "Fethiye", r: getRoute("turkey", "fethiye", "from-fethiye-to-kas-kalkan-kekova-and-return-to-fethiye"), text: "The coast of ruins: the Sunken City, the castle of Simena and the clearest water in Turkey." },
  { name: "Bodrum to Göcek, one way", from: "Bodrum", r: getRoute("turkey", "bodrum", "from-bodrum-to-gocek"), text: "Three coasts in one week: you fly into Bodrum and home from Dalaman, with no day spent sailing back." },
  { name: "North Dodecanese islands", from: "Bodrum", r: getRoute("turkey", "bodrum", "from-bodrum-to-north-dodecanese-and-return-to-bodrum"), text: "Kos, Leros, Patmos and Lipsi on a round trip from Bodrum, for guests who want Greek harbours in the same week." },
];

const groupSizes = [
  { who: "2 to 4 guests", pick: "A trawler or a small motor yacht. Private, easy to run and the lowest weekly price.", href: "/trawler-charter" },
  { who: "6 to 10 guests", pick: "A gulet of 24 to 30 metres with four or five cabins, or a motor yacht if speed matters.", href: "/gulet-charter" },
  { who: "12 guests", pick: "A large gulet or a luxury motorsailer. Twelve guests in six cabins is the most common layout on the top yachts.", href: "/motorsailer-charter" },
  { who: `13 to ${s.maxGuests} guests`, pick: "One of the few big gulets licensed for larger groups, with eight to eighteen cabins. Ideal for weddings, clubs and company trips.", href: "/all-boats?country=turkey&guests=16" },
];

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "luxury", label: "Luxury yachts" },
  { id: "types", label: "Boat types" },
  { id: "ports", label: "Ports" },
  { id: "prices", label: "Prices" },
  { id: "included", label: "Included" },
  { id: "group-size", label: "Group size" },
  { id: "routes", label: "Routes" },
  { id: "faq", label: "FAQ" },
];

const heroYacht = getYacht("meira") ?? lux[0]?.y;

export default function YachtCharterTurkeyPage() {
  const faq = [
    {
      q: "How much does it cost to rent a yacht in Turkey?",
      a: `For a private crewed yacht in Turkey, a week costs from ${euro(s.from)} for the whole boat in the low season up to ${euro(s.top)} for the largest luxury yachts in August. Half of the ${s.crewed} crewed boats we list start at ${euro(s.medLow)} a week or less. The price is for the boat with its crew, not per person.`,
    },
    {
      q: "How much is a private yacht in Turkey per person?",
      a: `On a full gulet, the median week works out at about ${euro(r50(gulets.ppLow))} per person in May or October and ${euro(r50(gulets.ppHigh))} per person in the peak weeks, before food and drinks. Luxury yachts with fewer guests cost much more per head.`,
    },
    {
      q: "Can you hire a yacht with a captain and crew in Turkey?",
      a: "Yes, that is how most yachts in Turkey are chartered. Gulets, motorsailers, motor yachts and trawlers all come with a captain and crew who sail, cook and look after the boat. Only bareboats and most catamarans are sailed by the guests themselves.",
    },
    {
      q: "Do you need a licence to rent a boat in Turkey?",
      a: "Not on a crewed yacht: the captain holds the licences. To sail a bareboat yourself, one person on board needs a valid skipper licence, such as the ICC. Without one, you can add a professional skipper.",
    },
    {
      q: "Where is the best place to charter a yacht in Turkey?",
      a: "Bodrum for the widest choice and the largest luxury yachts, Marmaris for quiet village gulfs, gulets and sail-yourself yachts, Fethiye for Lycian ruins and value, and Göcek for motor yachts, the calmest water and the shortest airport transfer.",
    },
    {
      q: "Can you charter a yacht in Turkey for less than a week?",
      a: "Yes. Many boats take three or four night charters, mostly in May, June, September and October. See our 3 nights charter page for the routes and boats.",
    },
    {
      q: "How much should you tip a yacht crew in Turkey?",
      a: "Tipping is not obligatory, but it is customary when you are happy with the service. Guests usually leave 10 to 15% of the charter fee in cash for the whole crew on the last day.",
    },
    {
      q: "How far in advance should you book a yacht in Turkey?",
      a: "For July and August, the best boats are often booked many months ahead, so the earlier you ask, the wider the choice. For May, June, September and October there is usually more room, and these weeks are also cheaper.",
    },
  ];

  /** Questions answered as H2 sections in the body; they join the FAQPage with the accordion questions. */
  const luxAnswer = `In Bodrum first: it is home to most of Turkey's luxury motorsailers, with big crews, jacuzzis and water toys. Marmaris has the next largest choice and Fethiye a few, and many of these yachts can also board in Göcek on request for a week in the 12 Islands. We list ${s.luxuryCount} luxury yachts in Turkey with a top week of €40,000 or more.`;
  const groupAnswer = `Yes. For 10 to 14 guests, the usual choice is a private gulet with six to eight cabins and a full crew of captain, cook and deckhands. We list ${grp.count} of them in Turkey, sleeping ${grp.low} to ${grp.high} guests, mostly in Bodrum, Marmaris and Fethiye.`;
  const msCount = types.find((t) => t.category === "motorsailer")?.count ?? 0;
  const msAnswer = `Yes. The classic choice is the gulet, a traditional wooden motor sailer that cruises gently, mostly under engine, from bay to bay. For more space and service, we also list ${msCount} larger motorsailers in Turkey, often 35 to 55 metres, with hotel-style cabins, bigger crews, jacuzzis and water toys, most of them in Bodrum and Marmaris.`;
  const bodyQs = [
    { q: "Where can I charter a luxury yacht in Turkey?", a: luxAnswer },
    { q: "Can you charter a motor sailer in Turkey?", a: msAnswer },
    { q: "Can you charter a private crewed yacht for 10–14 guests in Turkey?", a: groupAnswer },
  ];

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Luxury yachts for charter in Turkey",
    itemListElement: lux.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: site.url + yachtHref(x.y), name: x.y.name })),
  };

  return (
    <>
      <FaqJsonLd faq={[...bodyQs, ...faq]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />

      <section className="relative overflow-hidden bg-sea-900 text-white">
        {heroYacht?.images[0] && (
          <Image src={heroYacht.images[0]} alt={`${heroYacht.name}, a luxury yacht for private charter in Turkey`} fill priority sizes="100vw" className="object-cover opacity-50" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/70 via-sea-900/50 to-sea-950/80" />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:py-24">
          <Breadcrumbs items={[{ label: "Yacht Charter Turkey", href: YACHT_TURKEY_HREF }]} />
          <p className="mt-6 font-display text-xl italic text-cream-100">Private crewed yachts on the Turkish coast</p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">Luxury Yacht Charter in Turkey</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            {s.crewed} private yachts with captain and crew in Bodrum, Marmaris, Fethiye and Göcek, from classic gulets to 55-metre luxury
            motorsailers. Real {YACHT_TURKEY_YEAR} weekly prices, what is included, and which port and boat suit your group.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={quote()} className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Get A Quote</Link>
            <a href="#luxury" className="rounded-full border border-white/60 px-6 py-3 font-bold hover:bg-white/10">See Luxury Yachts</a>
          </div>
        </div>
      </section>
      <SectionTabs items={tabs} label="Sections of this page" />
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-14">
          {/* Quick facts */}
          <section id="overview" className="scroll-mt-32" aria-label="Turkey yacht charter at a glance">
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Ship, k: `${s.crewed}`, v: "crewed yachts in Turkey" },
                { icon: Gem, k: `${s.luxuryCount}`, v: "luxury yachts at €40,000+ a week in peak season" },
                { icon: Anchor, k: euro(s.from), v: "lowest week, whole boat" },
                { icon: CalendarDays, k: "Apr–Oct", v: "main charter season" },
              ].map((f) => (
                <li key={f.v} className="rounded-xl border border-sea-100 bg-cream-50 p-4">
                  <f.icon className="text-coral-500" size={20} />
                  <p className="mt-1 font-display text-2xl font-bold text-sea-900">{f.k}</p>
                  <p className="text-xs text-slate-600">{f.v}</p>
                </li>
              ))}
            </ul>
            <ReadMore className="mt-6" collapsed="9.5rem" fade="from-cream-50">
              <div className="prose-ebc">
                <p>
                  A private yacht charter in Turkey means the whole boat is yours for the week: the cabins, the decks and a crew who sail, cook and
                  look after you. No other guests, no fixed timetable. You choose the coast, and your captain shapes each day around the wind, the
                  bays and what your group enjoys.
                </p>
                <p>
                  Turkey&apos;s Aegean and Mediterranean coast is made for it. Between Bodrum and Kaş there are hundreds of sheltered pine bays, small
                  harbour villages and ancient ruins you can only reach by sea, with steady summer weather from May to October. Whether you call it
                  yacht rental (as most Americans do) or boat hire (as the British say), the idea is the same: a floating villa that moves to a new
                  bay every day.
                </p>
                <p>
                  We have arranged yacht holidays in Turkey since 2011 and list only boats our team knows. This page compares every type of boat we
                  offer, port by port, with the {YACHT_TURKEY_YEAR} prices from our owners&apos; and suppliers&apos; price lists. For the classic
                  wooden boats in more depth, see our <Link href="/gulet-charter">gulet charter</Link> page, and for a cruise planned around the
                  coast itself, our guide to a <Link href="/places-to-visit/turkey">blue cruise in Turkey</Link>.
                </p>
              </div>
            </ReadMore>
          </section>

          {/* Luxury */}
          <section id="luxury" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">Luxury yachts for charter in Turkey</h2>
            <p className="mt-2 text-slate-600">
              The {lux.length} most exclusive boats on our {YACHT_TURKEY_YEAR} lists, from {euro(Math.min(...lux.map((x) => x.low)))} to{" "}
              {euro(Math.max(...lux.map((x) => x.high)))} a week for the whole yacht.
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {lux.map(({ y, low, high, apa }) => (
                <article key={y.slug} className="flex flex-col overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm">
                  <Link href={yachtHref(y)} className="relative block aspect-[16/10] bg-sea-100">
                    <Image src={y.images[0]} alt={`${y.name} luxury ${y.type.toLowerCase()} for charter in ${portName(y.port)}, Turkey`} fill sizes="(min-width: 1280px) 260px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-sea-900">{y.type}</span>
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-coral-500">
                      {portName(y.port)}{y.lengthM ? ` · ${y.lengthM} m` : ""}{y.cabins ? ` · ${y.cabins} cabins` : ""}{y.guests ? ` · ${y.guests} guests` : ""}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-sea-900"><Link href={yachtHref(y)} className="hover:text-sea-700">{y.name}</Link></h3>
                    <p className="mt-1 text-sm font-bold text-sea-900">
                      <Money eur={low} /> – <Money eur={high} /> / week
                    </p>
                    <p className="text-xs text-slate-500">{apa ? "+ APA for fuel, ports, food and drinks" : "Fuel and port fees included"}</p>
                    <Link href={quote(y.name)} className="mt-auto pt-3 text-sm font-bold text-sea-700 hover:text-coral-500">Check my dates →</Link>
                  </div>
                </article>
              ))}
            </div>
            <ReadMore className="mt-6" collapsed="6.5rem" fade="from-cream-50">
              <div className="prose-ebc">
                <p>
                  What makes a yacht &quot;luxury&quot; in Turkey is less about the length and more about the ratio of crew to guests, the finish of
                  the cabins and what comes with the boat. The yachts above carry crews of five to ten, usually for twelve guests, with a chef, a
                  hostess and a deck team, plus tenders, jet skis, Seabobs and paddle boards.
                </p>
                <p>
                  Most of them are run on an APA: you pay the charter fee for the yacht and crew, and an advance for fuel, marinas, food and drinks
                  that the captain accounts for at the end of the week. See <Link href="/what-is-apa">what APA means</Link>. Bigger groups or a
                  bigger budget? Browse the <Link href="/motorsailer-charter">luxury motorsailers</Link> and{" "}
                  <Link href="/motor-yacht-charter">motor yachts</Link>, or ask us: we work with more boats than we list.
                </p>
              </div>
            </ReadMore>
          </section>

          <section className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">Where can I charter a luxury yacht in Turkey?</h2>
            <p className="mt-3 text-slate-700">
              {luxAnswer} Ask for the <Link href="/motorsailer-charter">motorsailers</Link> if you want the classic Turkish style, or a{" "}
              <Link href="/motor-yacht-charter">motor yacht</Link> if you want speed.
            </p>
          </section>

          {/* Types */}
          <section id="types" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">Turkey charter yachts by type</h2>
            <p className="mt-2 text-slate-600">Every kind of boat we offer in Turkey, with how many we list and the {YACHT_TURKEY_YEAR} weekly price range.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {types.map((t) => {
                const c = getCategory(t.category);
                const txt = typeText[t.category];
                if (!c || !txt) return null;
                return (
                  <article key={t.category} className="flex flex-col overflow-hidden rounded-2xl border border-sea-100 bg-white p-5">
                    {(() => {
                      const ph = typePhoto(t.category);
                      return ph ? (
                        <Link href={c.path} className="relative -mx-5 -mt-5 mb-4 block aspect-[16/9]">
                          <Image src={ph.images[0]} alt={`${ph.name}, a ${c.label.toLowerCase().replace(/ charters?$/, "").replace(/s$/, "")} for private charter in ${portName(ph.port)}, Turkey`} fill sizes="(min-width: 640px) 380px, 100vw" className="object-cover" />
                        </Link>
                      ) : null;
                    })()}
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-bold text-sea-900"><Link href={c.path} className="hover:text-sea-700">{c.label}</Link></h3>
                      <span className="text-xs font-semibold text-slate-500">{t.count} in Turkey</span>
                    </div>
                    <p className="mt-1 font-bold text-sea-900">
                      {t.from ? <>From <Money eur={t.from} /> to <Money eur={t.top!} /> / week</> : "Price on request"}
                    </p>
                    <p className="mt-2 text-sm text-slate-700">{txt.what}</p>
                    <p className="mt-2 text-sm text-slate-700"><span className="font-semibold text-sea-900">Best for: </span>{txt.best}</p>
                    <Link href={`/all-boats?country=turkey&type=${t.category}`} className="mt-auto pt-3 text-sm font-bold text-sea-700 hover:text-coral-500">
                      See the {c.label.toLowerCase()} in Turkey →
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">Can you charter a motor sailer in Turkey?</h2>
            <p className="mt-3 text-slate-700">
              {msAnswer.split(`${msCount} larger motorsailers`)[0]}
              <Link href="/motorsailer-charter">{msCount} larger motorsailers</Link>
              {msAnswer.split(`${msCount} larger motorsailers`)[1]} Prefer the traditional wooden boats? Compare them on our{" "}
              <Link href="/gulet-charter">classic Turkish gulets</Link> page.
            </p>
          </section>

          {/* Ports */}
          <section id="ports" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">Where is the best place to charter a yacht in Turkey?</h2>
            <p className="mt-2 text-slate-700">
              It depends on what you want from the week. <strong>Bodrum</strong> has the widest choice and the largest luxury yachts,{" "}
              <strong>Marmaris</strong> the quietest village gulfs, gulets and sail-yourself yachts, <strong>Fethiye</strong> the Lycian ruins and the best
              value, and <strong>Göcek</strong> the motor yacht scene, the calmest water and the shortest transfer from the airport.
            </p>
            <div className="mt-6 space-y-10">
              {TURKEY_PORTS.map((port) => {
                const p = portStats(port, 4);
                const txt = portText[port];
                const name = portName(port);
                return (
                  <article key={port} id={port} className="scroll-mt-32 rounded-2xl border border-sea-100 bg-white p-5 sm:p-6">
                    <h3 className="font-display text-2xl font-bold text-sea-900">Yacht charter in {name}</h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><Plane size={14} /> {txt.airport} from the airport · {p.count} boats</p>
                    <ReadMore className="mt-3" collapsed="6rem">
                      <div className="space-y-3 text-slate-700">
                        <p>{txt.lead}</p>
                        {txt.more.map((m) => <p key={m}>{m}</p>)}
                      </div>
                    </ReadMore>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs">
                      {p.types.toSorted((a, b) => typeRank(a.category) - typeRank(b.category)).map((t) => (
                        <Link key={t.category} href={`/all-boats?country=turkey&port=${port}&type=${t.category}`} className="rounded-full border border-sea-100 bg-cream-50 px-3 py-1 font-semibold text-sea-900 hover:border-sea-500">
                          {t.count} {getCategory(t.category)?.label.toLowerCase() ?? t.category}
                          {t.from ? <> · from <Money eur={t.from} /></> : null}
                        </Link>
                      ))}
                    </div>
                    {p.show.length > 0 && (
                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        {p.show.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold">
                      <Link href={`/all-boats?country=turkey&port=${port}`} className="text-sea-700 hover:text-coral-500">All {p.count} boats in {name} →</Link>
                      <Link href={`/itineraries/turkey/${port}`} className="text-sea-700 hover:text-coral-500">Routes from {name} →</Link>
                      <Link href={`/places-to-visit/turkey/${port}`} className="text-sea-700 hover:text-coral-500">{name} travel guide →</Link>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Prefer a smaller harbour? Bozburun, between Marmaris and Datça, is the home of Turkey&apos;s gulet boatyards; see{" "}
              <Link href="/itineraries/turkey/bozburun" className="underline">routes from Bozburun</Link>.
            </p>
          </section>

          {/* Costs */}
          <section id="prices" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">How much does it cost to rent a yacht in Turkey?</h2>
            <p className="mt-2 text-slate-700">
              A week on a private crewed yacht in Turkey costs from {euro(s.from)} to {euro(s.top)} for the whole boat. Half of the boats we list
              start at {euro(s.medLow)} a week or less in the low season, and the typical boat costs {euro(s.medHigh)} in its most expensive week.
              Prices below are in euros per week for the whole yacht with crew.
            </p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-sea-100">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-sea-900 text-white">
                  <tr>
                    <th className="p-3">Boat type</th>
                    <th className="p-3 text-right">Boats</th>
                    <th className="p-3 text-right">From</th>
                    <th className="p-3 text-right">Typical low season</th>
                    <th className="p-3 text-right">Typical high season</th>
                    <th className="p-3 text-right">Top</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {types.map((t) => (
                    <tr key={t.category} className="border-b border-sea-100 last:border-0">
                      <td className="p-3 font-semibold"><Link href={getCategory(t.category)?.path ?? "/all-boats"} className="text-sea-700 underline">{getCategory(t.category)?.label ?? t.category}</Link></td>
                      <td className="p-3 text-right tabular-nums">{t.count}</td>
                      {t.from ? (
                        <>
                          <td className="p-3 text-right tabular-nums"><Money eur={t.from} /></td>
                          <td className="p-3 text-right tabular-nums"><Money eur={t.medLow!} /></td>
                          <td className="p-3 text-right tabular-nums"><Money eur={t.medHigh!} /></td>
                          <td className="p-3 text-right tabular-nums"><Money eur={t.top!} /></td>
                        </>
                      ) : (
                        <td colSpan={4} className="p-3 text-right text-slate-500">On request</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              &quot;Typical&quot; is the median boat of each type: half cost less, half more. Low season is May and October, high season July and
              August. For gulets alone, see our <Link href="/gulet-price-index" className="underline">gulet price index</Link>.<FxNote />
            </p>
            <ReadMore className="mt-5" collapsed="7rem" fade="from-cream-50">
              <div className="prose-ebc">
                <h3>Per person, a yacht can cost less than a hotel</h3>
                <p>
                  Split across a full boat, the median gulet works out at about {euro(r50(gulets.ppLow))} per person for a week in May or October and{" "}
                  {euro(r50(gulets.ppHigh))} in the peak weeks, with a private crew, a different bay every day and no transfers between hotels. Food
                  and drinks come on top. Luxury yachts take fewer guests for more money, so the cost per head rises quickly.
                </p>
                <h3>How to pay less for the same yacht</h3>
                <p>
                  Sail in May, June, September or October. The boat, the crew and the route are the same, and on many yachts the rate drops by a
                  third to a half: see our <Link href={LOW_SEASON_HREF}>low season gulets</Link>. Fill every berth, choose a boat that is based
                  where your route starts, and book early for July and August, when the best boats go first.
                </p>
              </div>
            </ReadMore>
          </section>

          {/* Included */}
          <section id="included" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">What is included in a yacht charter in Turkey?</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-sea-100 bg-cream-50 p-5">
                <p className="font-bold text-sea-900">Most gulets, trawlers and motorsailers</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  <li>The whole boat with captain and crew</li>
                  <li>Cruising fuel and port fees</li>
                  <li>Bed linen, towels and cleaning</li>
                  <li>Food and drinks paid from an APA, at cost</li>
                  <li>Marina entry in Göcek is extra on many boats</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-sea-100 bg-cream-50 p-5">
                <p className="font-bold text-sea-900">Luxury yachts, motor yachts, bareboats and catamarans</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  <li>The yacht (with crew, except bareboats)</li>
                  <li>Every running cost on top, paid from an APA:</li>
                  <li>cruising fuel, marinas and port fees, food and drinks</li>
                  <li>The APA is accounted for and the balance refunded</li>
                </ul>
              </div>
            </div>
            <p className="mt-4 text-slate-700">
              Each boat page shows which rule applies, and your written offer lists every item before you book. Prefer one price for everything?
              See our <Link href={ALL_INCLUSIVE_HREF} className="font-semibold text-sea-700 underline">all inclusive weeks from Bodrum</Link>.
              Crew tips are not included and are at your discretion.
            </p>
          </section>

          {/* Group size */}
          <section id="group-size" className="scroll-mt-32">
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><Users className="text-coral-500" /> What size yacht do you need?</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {groupSizes.map((g) => (
                <li key={g.who} className="rounded-xl border border-sea-100 bg-white p-5">
                  <p className="font-bold text-sea-900">{g.who}</p>
                  <p className="mt-1 text-sm text-slate-700">{g.pick}</p>
                  <Link href={g.href} className="mt-2 inline-block text-sm font-bold text-sea-700 hover:text-coral-500">See boats →</Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-slate-500">Most of our {guestRange.count} gulets in Turkey with a known capacity sleep {guestRange.low} to {guestRange.high} guests.</p>
          </section>

          <section className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">Can you charter a private crewed yacht for 10–14 guests in Turkey?</h2>
            <p className="mt-3 text-slate-700">
              {groupAnswer} Compare layouts on our <Link href="/collections/8-cabin-gulets">8 cabin gulets</Link> list, see the{" "}
              <Link href="/collections/large-capacity">boats for larger groups</Link>, or join the Greek
              islands on the{" "}
              {nDodec ? <Link href={routeHref(nDodec)}>Bodrum and North Dodecanese round trip</Link> : "North Dodecanese round trip from Bodrum"}. For more
              than 12 guests in Greek waters, the boat must also hold Lloyd&apos;s papers.
            </p>
          </section>

          {/* Crew vs bareboat */}
          <section>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><ShieldCheck className="text-coral-500" /> Can you hire a yacht with a captain in Turkey?</h2>
            <div className="prose-ebc mt-4">
              <p>
                Yes, and that is how most yachts here are chartered. On a crewed charter the captain holds the licences and knows the bays, the
                cook plans the meals around the local markets, and the deckhands run the tender and the toys. You do not need any sailing
                experience. If you would rather sail yourself, a <Link href="/bareboat-charter">bareboat charter</Link> from Marmaris gives you
                the boat without crew; one person needs a recognised licence. And if you are only two or four people, a{" "}
                <Link href="/cabin-charter">cabin charter</Link> lets you book one cabin on a shared gulet instead of the whole yacht.
              </p>
            </div>
          </section>

          {/* Routes */}
          <section id="routes" className="scroll-mt-32">
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><Waves className="text-coral-500" /> Best routes for a yacht holiday in Turkey</h2>
            <p className="mt-2 text-slate-600">Seven-night routes that work on any type of boat. Your captain fixes the exact bays around the wind.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {routes.map((r) => (
                <article key={r.name} className="rounded-2xl border border-sea-100 bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-coral-500">From {r.from}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-sea-900">{r.name}</h3>
                  <p className="mt-1 text-sm text-slate-700">{r.text}</p>
                  {r.r && <Link href={routeHref(r.r)} className="mt-2 inline-block text-sm font-bold text-sea-700 hover:text-coral-500">Day by day →</Link>}
                </article>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Every route side by side: <Link href="/itineraries/turkey" className="underline">Turkey gulet itineraries</Link>.
            </p>
          </section>

          {/* Season */}
          <section>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><CalendarDays className="text-coral-500" /> Which months can you charter a yacht in Turkey?</h2>
            <div className="prose-ebc mt-4">
              <p>
                The charter season runs from late April to late October, and a few boats sail into November. July and August are the hottest
                and busiest weeks, with the highest prices. May, June, September and October bring warm sea, quieter bays and lower rates. For
                the weather and sea temperature month by month, read our{" "}
                <Link href="/blog/best-time-for-a-blue-cruise-month-by-month">month by month guide</Link>. Looking for sun in winter? One of our
                luxury yachts spends the winter in the <Link href="/caribbean-yacht-charter">Caribbean</Link>.
              </p>
            </div>
          </section>

          <NewsletterBox source="yacht-charter-turkey" />

          {/* FAQ */}
          <section id="faq" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">Frequently asked questions</h2>
            <div className="mt-5 space-y-3">
              {faq.map((f) => (
                <details key={f.q} className="group rounded-xl border border-sea-100 bg-white p-5">
                  <summary className="cursor-pointer list-none font-bold text-sea-900 group-open:text-coral-500">{f.q}</summary>
                  <p className="mt-2 text-slate-700">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Shorter trips: <Link href="/3-nights-charter" className="underline">3 nights charter</Link>. How booking works:{" "}
              <Link href="/how-to-charter" className="underline">how to charter</Link>.
            </p>
          </section>

          <section className="rounded-2xl bg-sea-900 p-8 text-center text-white">
            <p className="font-display text-3xl font-bold">Tell us your week, we find your yacht</p>
            <p className="mx-auto mt-2 max-w-xl text-white/80">
              Send your dates, group size and budget. We check every boat on this page, and others we work with, and reply within 24 hours with
              availability and confirmed prices.
            </p>
            <Link href={quote()} className="mt-5 inline-block rounded-full bg-sun-400 px-8 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Get A Quote</Link>
          </section>
        </div>
        <aside className="space-y-6">
          <SidebarSearch country="turkey" />
          <div className="space-y-6 lg:sticky lg:top-32">
            <BrokerCard />
            <Link href="/all-boats?country=turkey" className="block rounded-xl border border-sea-100 bg-white p-5 font-semibold text-sea-700 hover:shadow">
              See all {s.total} boats in Turkey →
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
