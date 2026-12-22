import { cabinFrom } from "@/lib/cabin-cruises";
import { euro, getPrice } from "@/lib/prices";
import { INDEX_YEAR, guletGuestRange, indexRows, indexSummary } from "@/lib/price-index";
import type { Metadata } from "next";
import Link from "next/link";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { site } from "@/lib/site";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { RouteCard } from "@/components/RouteCard";
import { TrustBar } from "@/components/TrustBar";
import { HomeReviews } from "@/components/HomeReviews";
import Image from "next/image";
import { YachtCard } from "@/components/YachtCard";
import { PICKS, PICKS_YEAR } from "@/lib/picks";
import { YachtSearch } from "@/components/YachtSearch";
import { collectionHref, collections, collectionYachts } from "@/lib/collections";
import { searchBoats } from "@/components/SidebarSearch";
import { routes, yachts } from "@/lib/content";
import { sleepsGroup } from "@/lib/guest-fit";
import { formatPostDate, newestPosts, postHref } from "@/lib/blog";
import { LOW_SEASON_HREF, lowSeasonRows, lowSeasonYear } from "@/lib/low-season";
import { alternatesFor } from "@/i18n/config";
import { CARIBBEAN_HREF, caribbean, caribbeanFrom } from "@/lib/caribbean";

// The 3 newest blog posts; updates itself with every new post in blog.json.
const latestPosts = newestPosts.slice(0, 3);

// 12 featured boats chosen by Barış (2026-12-11), in his order; the 3 Croatian boats last.
const featuredYachts = [
  "boa-kingdom", "oguz-khan", "queen-of-makri",
  "bella-mare", "good-life", "calm-down",
  "queen-of-salmakis", "deep-water", "king-of-the-sea",
  "rara-avis", "maia", "son-de-mar",
]
  // Boats already in "Our 2027 picks" above are not repeated here.
  .filter((s) => !PICKS.includes(s))
  .map((s) => yachts.find((y) => y.slug === s))
  .filter((y) => y !== undefined);
// "Our 2027 picks" (Barış, 2026-12-21), in his order.
const pickYachts = PICKS.map((s) => yachts.find((y) => y.slug === s)).filter((y) => y !== undefined);
// Low season promo: median May/October saving vs peak week, from prices.json (same figure as the low season page).
const lowSeasonSave = (() => {
  const a = lowSeasonRows().map((r) => r.save).toSorted((x, y) => x - y);
  const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : Math.round((a[m - 1] + a[m]) / 2);
})();
const lowSeasonPhoto = yachts.find((y) => y.slug === "prenses-esila")!.images[0];
const caribbeanPhoto = yachts.find((y) => y.slug === caribbean.boat)!.images[0];
const heroPhoto = yachts.find((y) => y.slug === "bella-mare")!.images[0];
const featuredRoutes = ["from-bodrum-to-gokova-and-return-to-bodrum", "from-marmaris-to-fethiye", "from-fethiye-to-kas-kalkan-kekova-and-return-to-fethiye", "from-split-to-dubrovnik"]
  .map((s) => routes.find((r) => r.slug === s))
  .filter((r) => r !== undefined);

const why = [
  {
    // "Best rate guarantee" only for the boats we operate ourselves (Barış, 2026-12-21): see src/lib/own-fleet.ts.
    title: "Direct, Clear Prices",
    text: "The weekly prices on our boat pages are real rates, and every extra is listed in your offer. On the gulets we run ourselves, Kaptan Mehmet Bugra, Prenses Esila and Prenses Bugce, we guarantee the best rate.",
  },
  {
    title: "Sail & Stay Tours",
    text: "Combine your blue cruise with guided land tour packages in Turkey and visit historical sites and cities.",
  },
  {
    title: "End-to-End VIP Service",
    text: "Private transfers and dedicated embarkation assistance. We manage every detail from your arrival to the boat.",
  },
  {
    title: "Gourmet Dining On Board",
    text: "Fine dining prepared daily with fresh local ingredients, customised to your group's taste and dietary needs.",
  },
];

const LUX_FROM = 40000;
/** Crewed boats whose highest weekly price is above LUX_FROM, and their lowest low season week. */
const luxury = (() => {
  const rows = yachts
    .filter((y) => !["bareboat", "catamaran"].includes(y.category))
    .map((y) => getPrice(y.slug))
    .filter((p) => p?.from)
    .map((p) => ({ low: p!.from!, high: Math.max(p!.from!, ...p!.rows.map((r) => r.price ?? 0)) }))
    .filter((r) => r.high > LUX_FROM);
  return { count: rows.length, from: Math.min(...rows.map((r) => r.low)) };
})();

const homeCollections = collections.map((c) => ({ title: c.title, href: collectionHref(c), count: collectionYachts(c).length }));

const countries = [
  {
    name: "Turkey",
    href: "/itineraries/turkey",
    text: "Quiet pine-fringed coves of the Turkish Riviera, from Bodrum and Bozburun to Marmaris, Göcek and Fethiye.",
  },
  {
    name: "Greece",
    href: "/itineraries/greece",
    text: "Island hopping across the Dodecanese: Rhodes, Kos, Symi, Patmos and beyond.",
  },
  {
    name: "Croatia",
    href: "/itineraries/croatia",
    text: "Historic fortresses and the Dalmatian islands between Split and Dubrovnik.",
  },
];

export const metadata: Metadata = {
  title: { absolute: "Blue Cruise Holidays in the Mediterranean | eBlueCruise" },
  description: "Plan your blue cruise holiday, the Blue Voyage, on a gulet in Turkey, Greece or Croatia. Compare boats, routes and weekly prices, with private and cabin options.",
  alternates: alternatesFor("home", "en"),
  openGraph: { siteName: site.name, type: "website", title: "Blue Cruise Holidays in the Mediterranean | eBlueCruise", description: "Plan your blue cruise holiday, the Blue Voyage, on a gulet in Turkey, Greece or Croatia. Compare boats, routes and weekly prices, with private and cabin options.", images: [heroPhoto] },
  twitter: { card: "summary_large_image", title: "Blue Cruise Holidays in the Mediterranean | eBlueCruise", description: "Plan your blue cruise holiday, the Blue Voyage, on a gulet in Turkey, Greece or Croatia. Compare boats, routes and weekly prices, with private and cabin options.", images: [heroPhoto] },
};

const homeFaq: { q: string; a: string; link?: { href: string; text: string } }[] = (() => {
  const t = indexSummary(indexRows());
  const g = guletGuestRange();
  const big16 = yachts.filter((y) => y.country === "turkey" && sleepsGroup(y, 16)).length;
  return [
    {
      q: "Is a blue cruise right for me?",
      a: "A blue cruise suits you if you like swimming, slow days at sea and meals on deck more than a busy sightseeing programme. Families, groups of friends and couples all sail with us, on a private gulet or in a single cabin.",
      link: { href: "/what-is-a-blue-cruise", text: "Read what a blue cruise is" },
    },
    {
      q: "How much does a blue cruise cost?",
      a: `A cabin on a shared gulet starts at ${euro(cabinFrom(3))} per person for 3 nights and ${euro(cabinFrom(6))} per person for 6 nights in Turkey. A private gulet with confirmed ${INDEX_YEAR} prices costs a median ${euro(t.low)} a week in low season and ${euro(t.high)} in high season, for the whole boat.`,
      link: { href: "/gulet-price-index", text: "See the gulet price index" },
    },
    {
      q: "How many people can a gulet take?",
      a: `Most gulets we list in Turkey take ${g.low} to ${g.high} guests. Smaller boats suit a family or two couples, larger ones a big group of friends. ${big16 ? `For a group of 16 adults or more, ${big16} of the boats we list in Turkey take 16 guests or more. ` : ""}Every boat page shows its guests and cabins.`,
      link: big16 ? { href: "/all-boats?country=turkey&guests=16", text: "See the boats for 16 or more guests" } : { href: "/gulet-charter", text: "Compare gulets" },
    },
    { q: "Where does a blue cruise start?", a: "In Turkey the main ports are Bodrum, Marmaris, Göcek and Fethiye. In Greece cruises start from Kos, Rhodes and Corfu, and in Croatia from Split and Dubrovnik." },
  ];
})();

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["TravelAgency", "Organization"],
      "@id": `${site.url}/#agency`,
      name: "eBlueCruise",
      alternateName: ["ebluecruise.com", "eBlueCruise.com"],
      description: "eBlueCruise is a licensed travel agency that has planned blue cruise holidays on private gulets and yachts in Turkey, Greece and Croatia since 2011.",
      url: site.url,
      email: site.email,
      telephone: site.phone,
      foundingDate: "2011",
      image: heroPhoto,
      logo: `${site.url}/logo.png`,
      areaServed: ["Turkey", "Greece", "Croatia"],
      founder: { "@type": "Person", name: site.broker.name },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: `TÜRSAB travel agency licence No. ${site.legal.licence}`,
        credentialCategory: "license",
        identifier: site.legal.licence,
        recognizedBy: { "@type": "Organization", name: "TÜRSAB – Association of Turkish Travel Agencies", url: "https://www.tursab.org.tr" },
      },
      sameAs: [site.instagram, site.pinterest, site.medium],
      parentOrganization: {
        "@type": "Organization",
        name: "Mirya Yachting",
        url: "https://miryaguletcharter.com",
        sameAs: ["https://miryaguletcharter.com", "https://maps.google.com/?cid=7591072775366939012"],
      },
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: "eBlueCruise", alternateName: "ebluecruise.com", url: site.url, publisher: { "@id": `${site.url}/#agency` } },
  ],
};

function SectionTitle({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="mb-8 text-center">
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-widest text-sea-500">{eyebrow}</p>}
      <h2 className="mt-2 font-display text-3xl font-bold text-sea-900 sm:text-4xl">{title}</h2>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      <FaqJsonLd faq={homeFaq} />
      {/* Hero */}
      <section className="relative overflow-hidden bg-sea-900 text-white">
        <Image src={heroPhoto} alt="Bella Mare gulet on a private blue cruise in Turkey" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/55 via-sea-950/25 to-sea-950/75" />
        <div className="relative mx-auto max-w-5xl px-4 pb-14 pt-12 text-center [text-shadow:0_1px_12px_rgb(0_0_0/0.35)] sm:pb-20 sm:pt-28">
          <p className="font-display text-2xl italic text-cream-100 sm:text-3xl">Sail the Blue, Live the Dream</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">
            Blue Cruise Holidays in the Mediterranean
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base text-white/90 sm:text-lg">
            A blue cruise is a week-long holiday on a traditional wooden gulet, sailing between quiet bays in Turkey, Greece and Croatia
            with a private crew, also called the Blue Voyage. You swim in hidden coves, eat meals cooked on board and sleep at anchor. Start with a{" "}
            <Link href="/places-to-visit/turkey" className="font-semibold text-white underline decoration-white/60">blue cruise in Turkey</Link>, the islands of{" "}
            <Link href="/places-to-visit/greece" className="font-semibold text-white underline decoration-white/60">Greece</Link> or the coast of{" "}
            <Link href="/places-to-visit/croatia" className="font-semibold text-white underline decoration-white/60">Croatia</Link>.
          </p>
          <div className="mt-8 sm:mt-10">
            <YachtSearch yachts={searchBoats} />
          </div>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/all-boats" className="rounded-full bg-sun-400 px-8 py-3 font-bold uppercase tracking-wide text-sea-950 hover:bg-sun-500">
              View Charter Boats
            </Link>
            <Link href="/get-a-quote" className="rounded-full border-2 border-white px-8 py-3 font-bold uppercase tracking-wide hover:bg-white hover:text-sea-900">
              Inquire Now
            </Link>
          </div>
        </div>
      </section>

      <TrustBar dark />

      {/* Winter Hot Spot: replaces the cabin price strip (Barış, 2026-12-17). Cabin charter stays in the menu. */}
      <section className="bg-sea-100 text-sea-900">
        <Link href={CARIBBEAN_HREF} className="group mx-auto flex max-w-5xl items-center gap-4 px-4 py-4 sm:gap-6">
          <span className="relative hidden h-16 w-28 shrink-0 overflow-hidden rounded-lg sm:block">
            <Image src={caribbeanPhoto} alt="Oguz Khan yacht" fill sizes="112px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1 text-center sm:text-left">
            <span className="block text-xs font-semibold uppercase tracking-widest text-sea-500">Winter Hot Spot · {caribbean.seasonShort}</span>
            <span className="mt-0.5 block font-display text-xl font-bold leading-snug sm:text-2xl">
              Caribbean Yacht Charter on Oguz Khan
            </span>
            <span className="mt-0.5 block text-sm text-slate-600">51 m luxury yacht · 12 guests · 10 crew · from {euro(caribbeanFrom)} / week</span>
          </span>
          <span className="hidden shrink-0 rounded-full bg-sun-400 px-5 py-2.5 text-sm font-bold text-sea-950 group-hover:bg-sun-500 sm:inline-block">
            Discover →
          </span>
        </Link>
      </section>

      {/* Why us */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle eyebrow="Why ebluecruise.com?" title="Your Yacht Charter Brokers & Local Experts Since 2011" />
          {/* Welcome text moved here from its own band so the boats sit higher (Barış, 2026-12-16). Merged with the old one-line subtitle. */}
          <p className="mx-auto mb-10 max-w-4xl text-center text-lg leading-relaxed">
            Welcome to ebluecruise.com. We invite you to an unforgettable blue cruise holiday across the turquoise waters
            of Turkey, Greece and Croatia: private yacht charters, cabin cruises, last minute deals and curated land
            experiences. We inspect every yacht in our fleet personally, so we only offer verified vessels that pass our
            strict quality standards, and every detail is handled for you, from your arrival to hidden coves across the
            Mediterranean.
          </p>
          {/* 2×2 reasons on the left, then the low season and magazine promos side by side (Barış, 2026-12-15). Stacks on mobile. */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="grid gap-6 sm:col-span-2 sm:grid-cols-2">
              {why.map((w) => (
                <div key={w.title} className="rounded-xl border border-sea-100 bg-cream-50 p-6">
                  <p className="font-display text-xl font-bold text-sea-700">{w.title}</p>
                  <p className="mt-3 text-sm leading-relaxed">{w.text}</p>
                </div>
              ))}
            </div>
            <Link
              href={LOW_SEASON_HREF}
              className="group flex flex-col overflow-hidden rounded-xl bg-sea-900 text-white shadow-sm hover:shadow-md"
            >
              <div className="relative aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-40">
                <Image
                  src={lowSeasonPhoto}
                  alt="Prenses Esila gulet at anchor in a quiet bay"
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-sun-400">Low season {lowSeasonYear}</p>
                <p className="mt-2 font-display text-2xl font-bold leading-snug">Sail in May or October and pay around {lowSeasonSave}% less</p>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Quiet bays, mild weather and the same crew service as in August. See our hand-picked gulets for the
                  shoulder months.
                </p>
                <span className="mt-5 inline-block self-start rounded-full bg-sun-400 px-5 py-2.5 text-sm font-semibold text-sea-950 group-hover:bg-sun-500">
                  See low season gulets →
                </span>
              </div>
            </Link>
            {/* Magazine promo: links to the indexable /magazine page (the PDF itself is noindex). */}
            <Link
              href="/magazine"
              className="group flex flex-col overflow-hidden rounded-xl bg-sea-700 text-white shadow-sm hover:shadow-md"
            >
              <div className="relative aspect-[16/9] bg-sea-900 lg:aspect-auto lg:flex-1 lg:min-h-40">
                <Image
                  src="/magazine/cover.jpg"
                  alt="Cover of eBlueCruise Magazine, Summer 2027"
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-sky-200">New · Free PDF</p>
                <p className="mt-2 font-display text-2xl font-bold leading-snug">eBlueCruise Magazine: 2027 Highlights</p>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  Our favourite routes in Turkey, the Greek islands and Croatia, the quiet weeks and boats we know well. 26 pages, free to read.
                </p>
                <span className="mt-5 inline-block self-start rounded-full bg-sun-400 px-5 py-2.5 text-sm font-semibold text-sea-950 group-hover:bg-sun-500">
                  Read the magazine →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Our 2027 picks: a short editor's list chosen by Barış, so first-time visitors have a place to start. */}
      <section className="bg-cream-100 py-16" aria-labelledby="picks-title">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-sea-500">Our {PICKS_YEAR} Picks</p>
            <h2 id="picks-title" className="mt-2 font-display text-3xl font-bold text-sea-900 sm:text-4xl">
              The Boats We Would Book Ourselves in {PICKS_YEAR}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-slate-700">
              Out of every boat we list, these are the {pickYachts.length} we know best and recommend first: boats we have inspected,
              crews we know and good value for what you get. Tell us your dates and we will check these first.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {pickYachts.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}
          </div>
        </div>
      </section>

      {/* Yachts */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle eyebrow="Tailored Charters in Turkey, Greece & Croatia" title="Hand-Picked Charter Yachts & Gulets" />
          <p className="mx-auto max-w-3xl text-center">
            Explore our fleet of inspected Turkish gulets, motor yachts, catamarans and bareboats, or compare them port by port and by
            price in our guide to <Link href="/yacht-charter-turkey" className="font-semibold text-sea-700 underline">yacht charter in Turkey</Link>.
            Choose between private or shared charter options for your ideal voyage.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredYachts.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}
          </div>
          <div className="mt-8 text-center">
            <Link href="/all-boats" className="font-semibold text-sea-700 hover:underline">See all {yachts.length} boats →</Link>
          </div>
        </div>
      </section>

      {/* Guest reviews */}
      <HomeReviews />

      {/* Luxury blue cruise */}
      <section className="bg-cream-100 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-bold text-sea-900">Luxury blue cruise</h2>
          <p className="mt-4 text-slate-700">
            For a luxury blue cruise, choose one of our {luxury.count} largest gulets and motor yachts, with high season weeks above{" "}
            {euro(LUX_FROM)}. In low season they start at {euro(luxury.from)} a week for the whole boat with crew. Many have a jacuzzi on deck: see
            our <Link href="/collections/jacuzzi" className="font-semibold text-sea-700 underline">yachts with a jacuzzi</Link>, or compare every boat on
            our <Link href="/gulet-charter" className="font-semibold text-sea-700 underline">gulet charter</Link> page.
          </p>
        </div>
      </section>

      {/* Collections */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle title="Curated Collections for Every Blue Voyage" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeCollections.map((c) => (
              <Link key={c.href} href={c.href} className="rounded-xl bg-sea-900 p-8 text-center font-display text-xl font-bold text-white hover:bg-sea-700">
                {c.title}
                <span className="mt-2 block font-sans text-sm font-normal text-white/70">{c.count} boats</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Routes */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle eyebrow="Unforgettable Voyages" title="Blue Cruise Routes and Gulet Holidays" />
          <div className="grid gap-6 md:grid-cols-3">
            {countries.map((c) => (
              <Link key={c.name} href={c.href} className="rounded-xl border border-sea-100 bg-white p-6 shadow-sm hover:shadow-md">
                <p className="font-display text-2xl font-bold text-sea-900">{c.name} Gulet Routes</p>
                <p className="mt-3 text-sm">{c.text}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featuredRoutes.map((r) => <RouteCard key={r.slug} route={r} />)}
          </div>
        </div>
      </section>

      {/* Personally handled */}
      <section className="bg-sea-900 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-display text-3xl font-bold">Your Tour, Personally Handled</h2>
          <p className="mt-4 text-white/85">
            From your first inquiry until your final disembarkation, your dedicated charter manager stays in touch with you and
            your captain. After booking you get your own private Charter Portal with your contract, itinerary and a live chat
            with your broker and crew.
          </p>
          <Link href="/how-to-charter" className="mt-8 inline-block rounded-full bg-sun-400 px-8 py-3 font-bold uppercase text-sea-950">
            How to Charter
          </Link>
        </div>
      </section>

      {/* Latest blog posts (kept below the money sections, neutral heading) */}
      <section className="pt-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle eyebrow="Latest Stories" title="From the Blog" />
          <ul className="grid gap-6 md:grid-cols-3">
            {latestPosts.map((p) => (
              <li key={p.slug}>
                <Link
                  href={postHref(p)}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="relative block aspect-[16/9] bg-sea-50">
                    <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className={p.imagePortrait ? "object-cover object-top" : "object-cover"} />
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <time dateTime={p.date} className="text-xs font-semibold uppercase text-slate-500">{formatPostDate(p.date)}</time>
                    <h3 className="mt-2 font-display text-xl font-bold text-sea-900 group-hover:text-coral-500">{p.title}</h3>
                    <span className="mt-4 text-sm font-semibold text-sea-700">Read more →</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <Link href="/blog" className="font-semibold text-sea-700 hover:underline">All blog posts →</Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[1fr_360px] lg:items-center">
          <NewsletterBox source="home" />
          <BrokerCard compact />
        </div>
      </section>

      {/* Blue cruise guide + FAQ */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2">
          <div className="prose-ebc">
            <h2 className="font-display text-3xl font-bold text-sea-900">What is a blue cruise?</h2>
            <p>
              A blue cruise, often called a gulet cruise, is a holiday on a traditional wooden gulet or a modern yacht, sailing
              from bay to bay along the coast. Each day you swim in clear turquoise water, eat fresh meals cooked by the crew and spend the night at anchor
              in a quiet cove. The name comes from the Turkish &quot;Mavi Yolculuk&quot;, made famous by writers who sailed the
              Aegean coast in the 1950s. Read our full guide:{" "}
              <Link href="/what-is-a-blue-cruise">what is a blue cruise and how it works</Link>.
            </p>
            <h2 className="mt-8 font-display text-3xl font-bold text-sea-900">Where to sail: Turkey, Greece and Croatia</h2>
            <p>
              Turkey is the home of the blue cruise. The most popular routes start in <Link href="/itineraries/turkey/bodrum">Bodrum</Link>,{" "}
              <Link href="/itineraries/turkey/marmaris">Marmaris</Link>, Göcek and{" "}
              <Link href="/itineraries/turkey/fethiye">Fethiye</Link>, and lead to the Gulf of Gökova, the 12 Islands, Kekova and the
              Lycian coast. For bays, seasons and practical tips, read our guide to a{" "}
              <Link href="/places-to-visit/turkey">blue cruise in Turkey</Link>.
            </p>
            <p>
              In Greece, our routes sail the Dodecanese from <Link href="/itineraries/greece/kos">Kos</Link> and{" "}
              <Link href="/itineraries/greece/rhodes">Rhodes</Link>, past the medieval Old Town of Rhodes and quiet islands close to the
              Turkish coast. See our guide to a <Link href="/places-to-visit/greece">blue cruise in Greece</Link>.
            </p>
            <p>
              Croatia&apos;s Dalmatian coast is made for island hopping. Routes between{" "}
              <Link href="/itineraries/croatia/split">Split</Link> and <Link href="/itineraries/croatia/dubrovnik">Dubrovnik</Link>{" "}
              take in Hvar, Korčula and hidden Adriatic coves. Read more about a{" "}
              <Link href="/places-to-visit/croatia">blue cruise in Croatia</Link>.
            </p>
            <p>
              Book a private <Link href="/gulet-charter">gulet charter</Link> for your own group, book a single cabin on a{" "}
              <Link href="/cabin-charter">cabin charter</Link>, or take a short <Link href="/3-nights-charter">3 nights cruise</Link> in
              spring and autumn. We have arranged gulet holidays in Turkey, Greece and Croatia since 2011.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-sea-900">Blue cruise questions</h2>
            <div className="mt-5 space-y-3">
              {homeFaq.map((f) => (
                <details key={f.q} className="rounded-xl border border-sea-100 bg-cream-50 p-4">
                  <summary className="cursor-pointer font-bold text-sea-900">{f.q}</summary>
                  <p className="mt-2 text-slate-700">
                    {f.a}
                    {f.link && (
                      <>
                        {" "}
                        <Link href={f.link.href} className="font-semibold text-sea-700 underline">{f.link.text}</Link>.
                      </>
                    )}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sea-700 py-14 text-center text-white">
        <h2 className="font-display text-3xl font-bold">Ready to Sail?</h2>
        <p className="mt-3">Contact ebluecruise.com today to lock in your blue cruise holiday.</p>
        <Link href="/get-a-quote" className="mt-6 inline-block rounded-full bg-sun-400 px-8 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">
          Get A Quote
        </Link>
      </section>
    </>
  );
}
