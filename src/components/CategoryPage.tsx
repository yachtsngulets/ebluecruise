import { QuestionAnswers, qaSchema } from "@/components/QuestionAnswers";
import { InlineLinks } from "@/components/InlineLinks";
import { euro, getPrice } from "@/lib/prices";
import { INDEX_YEAR, indexRows, indexSummary } from "@/lib/price-index";
import { portHubs } from "@/lib/port-hubs";
import { PinImage } from "@/components/PinImage";
import Link from "next/link";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";
import { TrustBar } from "@/components/TrustBar";
import { CollectionStrip } from "@/components/CollectionStrip";
import { CategoryBoats } from "@/components/CategoryBoats";
import { collections } from "@/lib/collections";
import { boatCategories, getCategory } from "@/lib/categories";
import { countryName, yachts } from "@/lib/content";
import { boatCabins, boatGuests } from "@/lib/guest-fit";
import { priceStats } from "@/components/PortHubPage";
import { cabinFrom } from "@/lib/cabin-cruises";
import type { Metadata } from "next";
import { Money } from "@/components/Money";
import { alternatesFor } from "@/i18n/config";

const bareboatLicence = {
  q: "Do you need a licence to bareboat charter in Turkey?",
  a: "Yes. To bareboat charter in Turkey you need a valid skipper licence, because you sail the boat yourself with no crew on board. If you do not hold one, you can add a professional skipper to your charter. Tell us your dates and sailing experience and we will match you with the right boat.",
};

export function categoryMetadata(slug: string): Metadata {
  const c = getCategory(slug)!;
  return { title: { absolute: `${c.seoTitle} | eBlueCruise` }, description: c.seoDescription, alternates: slug === "gulet" ? alternatesFor("gulet", "en") : { canonical: c.path } };
}

export function CategoryPage({ slug }: { slug: string }) {
  const c = getCategory(slug)!;
  const list = yachts.filter((y) => y.category === slug); // already sorted most luxurious first
  const countries = new Set(list.map((y) => y.country));
  return (
    <>
      <PageHero title={c.h1} subtitle={c.intro} crumbs={[{ label: "All Boats", href: "/all-boats" }, { label: c.label, href: c.path }]} />
      <TrustBar />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Boat types" className="hidden flex-wrap gap-2 lg:flex">
          {boatCategories.map((o) => (
            <Link
              key={o.slug}
              href={o.path}
              className={`rounded-full px-4 py-2 text-sm font-bold ${o.slug === slug ? "bg-sea-900 text-white" : "bg-white text-sea-900 hover:bg-sea-100"}`}
            >
              {o.label} <span className="opacity-60">({yachts.filter((y) => y.category === o.slug).length})</span>
            </Link>
          ))}
        </nav>
        {["motor-yacht", "motorsailer", "trawler"].includes(slug) && countries.has("turkey") && (
          <p className="mt-4 text-sm text-slate-600">
            Comparing every yacht type in Turkey by port and budget? See our guide to{" "}
            <Link href="/yacht-charter-turkey" className="font-semibold text-sea-700 underline">luxury yacht charter in Turkey</Link>.
          </p>
        )}
        {slug === "gulet" && countries.has("turkey") && (
          <p className="mt-4 text-sm text-slate-600">
            Want more crew, a jacuzzi or a faster boat? Compare gulets with motorsailers and motor yachts in our guide to{" "}
            <Link href="/yacht-charter-turkey" className="font-semibold text-sea-700 underline">private yachts in Turkey</Link>.
          </p>
        )}
        {slug === "gulet" && countries.size > 1 && (
          <nav aria-label="Gulets by country" className="mt-4 text-sm font-semibold text-sea-700">
            {["turkey", "greece", "croatia"].filter((k) => countries.has(k)).map((k, i) => (
              <span key={k}>
                {i > 0 && <span className="mx-2 text-slate-400">·</span>}
                <a href={`#${k}`} className="underline">{countryName(k)} ({list.filter((y) => y.country === k).length})</a>
              </span>
            ))}
          </nav>
        )}
        <CategoryBoats
          label={c.label}
          slug={slug}
          types={boatCategories.map((o) => ({ slug: o.slug, label: o.label, path: o.path, count: yachts.filter((y) => y.category === o.slug).length }))}
          list={list}
          features={collections.filter((k) => k.filter !== false).map((k) => ({ slug: k.slug, title: k.title, boats: k.boats.filter((b) => list.some((y) => y.slug === b)) })).filter((k) => k.boats.length)}
          countryNote={slug === "gulet" ? { country: "turkey", node: <PortHubNote /> } : undefined}
          between={<div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[1fr_360px]"><NewsletterBox source={`category-${slug}`} /><BrokerCard compact /></div>}
        />

        {slug === "gulet" && <GuletSalesCopy />}
        {slug === "bareboat" && <QuestionAnswers items={[bareboatLicence]} className="max-w-3xl" />}

        {!list.length && (
          <div className="mt-10 rounded-2xl bg-sea-900 p-8 text-center text-white">
            <p className="font-display text-2xl font-bold">We are adding {c.label.toLowerCase()} to the site</p>
            <p className="mx-auto mt-2 max-w-xl text-white/80">
              We work with {c.label.toLowerCase()} in Turkey, Greece and Croatia. Send us your dates and group size and we will reply with the boats that are free.
            </p>
            <Link href={`/get-a-quote?interest=${encodeURIComponent(c.label)}`} className="mt-5 inline-block rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950">
              Ask for {c.label}
            </Link>
          </div>
        )}

        {countries.size <= 1 && (
          <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[1fr_360px]">
            <NewsletterBox source={`category-${slug}`} />
            <BrokerCard compact />
          </div>
        )}

        {list.length > 0 && <CollectionStrip className="mt-14" />}

        <PinImage id={`category-${slug}`} />
      </div>
    </>
  );
}

function PortHubNote() {
  return (
    <p className="mt-2 text-slate-700">
      Routes, boats and prices by departure port:{" "}
      {portHubs.map((h, i) => (
        <span key={h.port}>
          {i > 0 && ", "}
          <Link href={`/itineraries/turkey/${h.port}`} className="font-semibold text-sea-700 underline">{h.name}</Link>
        </span>
      ))}
      .
    </p>
  );
}

/** Weekly price range of the private gulets in Turkey, from the boat data. */
function turkishGuletPrices() {
  const rows = yachts
    .filter((y) => y.category === "gulet" && y.country === "turkey")
    .map((y) => ({ y, p: getPrice(y.slug) }))
    .filter((r) => r.p?.from);
  const lows = rows.map((r) => r.p!.from!).toSorted((a, b) => a - b);
  const big = rows.filter((r) => (r.y.lengthM ?? 0) >= 40).map((r) => r.p!.from!);
  return {
    count: rows.length,
    min: lows[0],
    max: Math.max(...rows.map((r) => Math.max(r.p!.from!, ...r.p!.rows.map((x) => x.price ?? 0)))),
    median: lows[Math.floor(lows.length / 2)],
    bigFrom: big.length ? Math.min(...big) : null,
  };
}


/** Live group-size facts for Turkish gulets: cabins, guests and length bands (Batch 6 questions). */
function guletSizeFacts() {
  const gs = yachts.filter((y) => y.country === "turkey" && y.category === "gulet");
  const cab = (y: (typeof gs)[number]) => boatCabins(y);
  const band = (lo: number, hi: number) => {
    const b = gs.filter((y) => cab(y) >= lo && cab(y) <= hi);
    const len = b.map((y) => y.lengthM).filter((x): x is number => !!x).toSorted((a, c) => a - c);
    const guests = b.map((y) => boatGuests(y));
    return { count: b.length, lenMin: len[0], lenMax: len[len.length - 1], gMin: Math.min(...guests), gMax: Math.max(...guests) };
  };
  const small = priceStats(yachts.filter((y) => y.country === "turkey" && ["gulet", "trawler", "motorsailer", "motor-yacht"].includes(y.category) && boatCabins(y) > 0 && boatCabins(y) <= 3));
  return { total: gs.length, four: gs.filter((y) => cab(y) >= 4).length, eight: gs.filter((y) => cab(y) >= 8).length, small: band(3, 4), mid: band(5, 6), big: band(7, 8), smallFrom: small?.min ?? null };
}

function GuletSalesCopy() {
  const t = turkishGuletPrices();
  const ix = indexSummary(indexRows());
  const faq = [
    {
      q: "How much does a gulet charter in Turkey cost?",
      a: `Across the ${t.count} private gulets we list in Turkey, a week costs from ${euro(t.min)} to ${euro(t.max)} for the whole boat with crew. Half of them start at ${euro(t.median)} a week or less.`,
    },
    {
      q: "What is the difference between a private gulet charter and a cabin charter?",
      a: "On a private gulet charter the whole boat is yours and you plan the route with your captain. On a cabin charter you book a single cabin and share the boat with other guests on a fixed route.",
    },
    {
      q: "Can you hire a private gulet for 4 days?",
      a: "Yes, from April to June and from September to November some boats accept a private charter shorter than 7 nights, such as 4 days, depending on their other bookings. In July and August most charters are 7 nights, though some boats accept a shorter one on request, especially for last-minute dates. Give your dates and length in your request and we check which boats accept it, or see our [short gulet charters](/3-nights-charter).",
    },
    {
      q: "How big is a luxury gulet?",
      a: `For a luxury gulet charter, look at the larger boats over 40 metres. They have more space on deck and room for more guests. In Turkey these boats start at around ${t.bigFrom ? euro(t.bigFrom) : "the top of our price range"} a week.`,
    },
  ];
  const z = guletSizeFacts();
  const groupQs = [
    {
      q: "Is a gulet good for a group of couples?",
      a: `Yes, a gulet suits a group of couples well, because most gulet cabins are double cabins with their own bathroom, so every couple has a private room. Four couples fit a four-cabin gulet, and ${z.four} of the ${z.total} gulets we list in Turkey have four cabins or more; ${z.eight} have eight or more, enough for eight couples. See our [4 cabin gulets](/collections/4-cabin-gulets) for eight guests, [6 cabin gulets](/collections/6-cabin-gulets) for twelve or [8 cabin gulets](/collections/8-cabin-gulets) for sixteen and more.`,
    },
    {
      q: "Can two people hire a private gulet?",
      a: `Yes, two people can hire a private gulet or a small motor boat, with the whole boat and crew to themselves. The smallest crewed boats we list in Turkey, with up to three cabins, start from ${z.smallFrom ? euro(z.smallFrom) : "the lower end of our range"} a week for the whole boat. To share the cost, book a single cabin on a [cabin charter](/cabin-charter) from ${euro(cabinFrom(3))} per person for 3 nights.`,
    },
    {
      q: "What size gulet do you need for your group?",
      a: `Count about one cabin per couple or pair of friends: among the gulets we list in Turkey, those with 3 to 4 cabins take ${z.small.gMin} to ${z.small.gMax} guests and measure ${z.small.lenMin} to ${z.small.lenMax} metres; 5 to 6 cabins take ${z.mid.gMin} to ${z.mid.gMax} guests (${z.mid.lenMin} to ${z.mid.lenMax} m); 7 to 8 cabins take ${z.big.gMin} to ${z.big.gMax} guests. [Filter boats by group size](/all-boats?country=turkey&guests=12).`,
    },
    {
      q: "What are the best gulet cruises in Turkey?",
      a: "The best gulet cruises in Turkey depend on the coast you want: Bodrum and the pine bays of the Gulf of Gökova, Marmaris with the quiet villages of Bozburun and Hisarönü, or Fethiye and Göcek with the sheltered 12 Islands and the Lycian coast. Each week can be shaped around your group. Compare the routes from [Bodrum](/itineraries/turkey/bodrum), [Marmaris](/itineraries/turkey/marmaris) and [Göcek](/itineraries/turkey/gocek).",
    },
    {
      q: "Can the chef cook gluten-free or for other diets?",
      a: "Yes, the cook plans the menus around your group's dietary needs, including gluten-free, vegetarian and vegan guests. Tell us when you book, and gluten-free products are bought from local markets before the cruise. A gulet galley is small, so coeliac guests should discuss their needs with us before booking. See [how to charter](/how-to-charter).",
    },
  ];
  const included = { q: "Are gulet holidays all inclusive?", a: "No. On most Turkish gulets the price covers the boat, crew, cruising fuel and port fees; food and drinks are paid from an [APA](/what-is-apa), which is topped up if it runs out and refunded if money is left. Marina entry in Göcek is extra on many boats. On some luxury yachts and motor yachts, and on all bareboats and catamarans, every running cost, cruising fuel included, is paid from an APA; each boat page shows which applies. VAT depends on the boat and the contract, so ask your broker and your quote will show it. Whether you call it gulet hire or a gulet rental, your offer lists every item. For one price for everything, see our [all inclusive gulet cruise](/all-inclusive-gulet-cruise-bodrum) from Bodrum." };
  return (
    <div className="prose-ebc mt-14 max-w-3xl">
      <FaqJsonLd faq={qaSchema([included, ...faq, ...groupQs])} />
      <h2>Private and luxury gulet charter</h2>
      <p>
        On a private gulet charter the whole boat is yours: the cabins, the decks and a crew of captain, cook and deckhands who look after the
        sailing, the meals and the cleaning. There are no other guests, and you plan the route with your captain, stopping in the bays you like
        for as long as you like. It is the classic way to enjoy <Link href="/">blue cruise holidays</Link> with family or friends, and split between the guests it is often the best value
        way to spend a week at sea. Many groups book one for a milestone, and our guide to{" "}
        <Link href="/birthday-boat-trips">birthday boat trips</Link> suggests boats for a 30th, 40th or 50th.
      </p>
      <p>
        For a luxury gulet charter, look at the larger boats over 40 metres. They have more space on deck and room for more guests. In Turkey these boats start at around {t.bigFrom ? euro(t.bigFrom) : "the top of the range"} a week. Every boat
        page lists its cabins, guest numbers, equipment and weekly prices.
      </p>
      <h2>Turkish gulet charter prices</h2>
      <p>
        Across the {t.count} private gulets we list in Turkey, a week costs from <Money eur={t.min} /> to <Money eur={t.max} /> for the whole boat with crew. Half of
        them start at <Money eur={t.median} /> a week or less. Prices rise from spring and autumn to July and August, and the size of the boat matters most.
        On most gulets in Turkey cruising fuel and port fees are included, while food and drinks are added as a package or paid on board.
        Marina entry in Göcek is extra on many boats. On some luxury yachts and motor yachts, and on all bareboats and catamarans, every running cost, cruising fuel included, is paid from an APA; each boat page shows which applies.
        If you want to hire a gulet for a week, the gulet rental price for the whole boat with crew has a {INDEX_YEAR} median of{" "}
        <Money eur={ix.low} /> in low season and <Money eur={ix.high} /> in high season, based on the gulets with confirmed {INDEX_YEAR} price lists.
        For medians by season, length and port, see our <Link href="/gulet-price-index">2027 gulet price index</Link>.
      </p>
      <p>
        On a smaller budget, book a single cabin on a <Link href="/cabin-charter">cabin charter</Link>, or take a short private{" "}
        <Link href="/3-nights-charter">3 nights charter</Link> in spring or autumn.
      </p>
      <h2>{included.q}</h2>
      <p>
        <InlineLinks text={included.a} />
      </p>
      <div className="not-prose"><QuestionAnswers items={groupQs} schema={false} /></div>
      <h2>Gulet charter FAQ</h2>
      {faq.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p><InlineLinks text={f.a} /></p>
        </div>
      ))}
    </div>
  );
}
