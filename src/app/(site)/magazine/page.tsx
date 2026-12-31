import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { site } from "@/lib/site";

const PDF = "/magazine/ebluecruise-magazine-2027.pdf";
const PDF_SIZE = "5.8 MB";
const PAGES = 26;
const PUBLISHED = "2026-12-15";
/** Change when the PDF or this page is updated. */
const UPDATED: string = "2026-12-28";
const fmt = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const metadata: Metadata = {
  title: { absolute: "eBlueCruise Magazine: 2027 Highlights (Free PDF) | eBlueCruise" },
  description:
    "Our free 26-page magazine for summer 2027: signature routes in Turkey, the Greek islands and Croatia, the quiet weeks of May and October, boats we know well and what the 2027 price lists say about timing.",
  alternates: { canonical: "/magazine" },
  openGraph: { images: [{ url: "/magazine/cover.jpg", width: 909, height: 1287, alt: "Cover of eBlueCruise Magazine, Issue 01, Summer 2027" }] },
};

/** What is inside, each with a link to the page on the site that goes deeper. */
const inside = [
  {
    title: "Signature routes on the Turkish coast: Bozburun, Gökova and Lycia",
    text: "The magazine opens with the three loops we suggest most often. From Marmaris, the Bozburun peninsula packs short hops, the Kızkumu sandbar and family-run quayside restaurants in Selimiye and Bozburun into one week. From Bodrum, the Gulf of Gökova is the calm, green original: Orak Island, Sedir Island and the fjord of Longoz, with very little road access. From Fethiye, the Lycian coast offers two moods: the sheltered islands of the Gulf of Göcek for young families, or Butterfly Valley, Kaş and the sunken city of Kekova for history lovers. Each route comes with a map, a day-by-day outline and a captain's tip.",
    links: [
      { label: "Marmaris round trip", href: "/itineraries/turkey/marmaris/from-marmaris-to-marmaris" },
      { label: "Gulf of Gökova from Bodrum", href: "/itineraries/turkey/bodrum/from-bodrum-to-gokova-and-return-to-bodrum" },
      { label: "Fethiye, Kaş and Kekova", href: "/itineraries/turkey/fethiye/from-fethiye-to-kas-kalkan-kekova-and-return-to-fethiye" },
    ],
  },
  {
    title: "Greek island routes from Bodrum and Marmaris",
    text: "Two round trips cross the border for four or five days in Greek waters. From Bodrum, the North Dodecanese loop visits Leros, Patmos and its monastery, Lipsi and the tiny islets of Arki and Marathi, with Kalymnos on the way home. From Marmaris, the South Dodecanese loop takes in the Old Town of Rhodes, the acropolis at Lindos, the painted harbour of Symi and the crater on Nisyros. The section explains passports, customs at Kos or Rhodes and Greek port fees, and why we recommend only survey-checked Turkish-flagged boats, or Greek-flagged yachts from Kos or Rhodes, for these weeks.",
    links: [
      { label: "Bodrum and the North Dodecanese", href: "/itineraries/turkey/bodrum/from-bodrum-to-north-dodecanese-and-return-to-bodrum" },
      { label: "Marmaris and the South Dodecanese", href: "/itineraries/turkey/marmaris/from-marmaris-to-south-dodecanese-and-return-to-marmaris" },
    ],
  },
  {
    title: "Croatia: Split to Dubrovnik and three Adriatic yachts",
    text: "Croatia feels different from the Turkish coast: Venetian towns, busy café harbours and islands close enough to swim in a cove at lunch and walk a medieval old town the same evening. Our favourite week runs one way from Split through Brač, Hvar and the Pakleni islands, Korčula, the national park on Mljet and the Elafiti islands to the walls of Dubrovnik. The fleet leans towards large motorsailers and modern yachts, so we profile three we know: the sailing yacht Rara Avis, the new 53 m motor yacht Maia and the steel-hulled motorsailer Son de Mar.",
    links: [
      { label: "Split to Dubrovnik", href: "/itineraries/croatia/split/from-split-to-dubrovnik" },
      { label: "Rara Avis", href: "/all-boats/rara-avis" },
      { label: "Maia", href: "/all-boats/maia" },
      { label: "Son de Mar", href: "/all-boats/son-de-mar" },
    ],
  },
  {
    title: "Low season: why captains prefer May and October",
    text: "Ask a captain which month they like best and the answer is rarely August. In May the hills are still green and the evenings fresh; by October the sea has warmed all summer and is often warmer than in June, while the air is pleasant for walking and ruins. The boats, crews and menus are the same as in high season, but the bays are quieter and day-trip boats fewer. The section covers sea and weather, the in-between weeks of early June and late September, and the four boats we suggest for the quiet months.",
    links: [{ label: "Low season gulets", href: "/low-season-gulet-cruises" }],
  },
  {
    title: "Boats we would book ourselves: nine favourites",
    text: "Not a catalogue, just the boats we know well and recommend most. The sister gulets Prenses Esila and Prenses Bugce from Marmaris, refitted every winter and crewed by English speakers. Kaptan Mehmet Bugra, with eight cabins for groups of up to 18. Bella Mare, a 38 m gulet for only 12 guests that suits a one-way week. Then five very different boats: the new 51 m motorsailer Oguz Khan, Queen of Salmakis for large families, Luce del Mare for the Göcek islands, the fast trawler Calm Down and Love Boat for weddings and company trips.",
    links: [
      { label: "Prenses Esila", href: "/all-boats/prenses-esila" },
      { label: "Prenses Bugce", href: "/all-boats/prenses-bugce" },
      { label: "Kaptan Mehmet Bugra", href: "/all-boats/kaptan-mehmet-bugra" },
      { label: "Bella Mare", href: "/all-boats/bella-mare" },
    ],
  },
  {
    title: "Price Index 2027: how timing changes the price of a week",
    text: "A short reading of our Price Index, built only from confirmed 2027 price lists. Across the gulets in Turkey with final lists, the median week costs 49% more in its most expensive period than in its cheapest. For the same boat, crew and route, moving from August to late May or early October usually saves more than switching to a smaller or older boat. The page explains how the index is built, why we use medians rather than averages, and where to find the full tables by length, port and cabin cruise.",
    links: [{ label: "Gulet Price Index 2027", href: "/gulet-price-index" }],
  },
  {
    title: "All inclusive weeks, a day on board and a planning checklist",
    text: "The last pages are practical. How our fixed-price weeks from Bodrum work, with meals, soft drinks, Turkish wine and airport transfers in one agreed price, on Bodrum Queen, Wicked Felina or Bella Mare. What a normal day looks like, from a swim before breakfast to dinner at the captain's table. And the ten points we go through with every client before booking: cabins versus guests, fuel, APA, Greek paperwork, flights to Bodrum or Dalaman and tipping, plus when a cabin cruise makes more sense than a whole boat.",
    links: [
      { label: "All inclusive weeks", href: "/all-inclusive-gulet-cruise-bodrum" },
      { label: "Cabin cruises", href: "/cabin-charter" },
      { label: "What is APA?", href: "/what-is-apa" },
    ],
  },
];

const previews = [
  { src: "/magazine/page-05.jpg", alt: "Magazine page: the Bozburun peninsula route from Marmaris" },
  { src: "/magazine/page-12.jpg", alt: "Magazine page: Bodrum and the North Dodecanese islands" },
  { src: "/magazine/page-16.jpg", alt: "Magazine page: three yachts in Croatia" },
  { src: "/magazine/page-19.jpg", alt: "Magazine page: the sister gulets Prenses Esila and Prenses Bugce" },
];

export default function MagazinePage() {
  const issue = {
    "@context": "https://schema.org",
    "@type": "PublicationIssue",
    name: "eBlueCruise Magazine: 2027 Highlights",
    issueNumber: "1",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    numberOfPages: PAGES,
    inLanguage: "en",
    url: `${site.url}/magazine`,
    image: `${site.url}/magazine/cover.jpg`,
    isAccessibleForFree: true,
    publisher: { "@type": "Organization", name: "eBlueCruise", url: site.url },
    isPartOf: { "@type": "Periodical", name: "eBlueCruise Magazine", publisher: { "@type": "Organization", name: "eBlueCruise", url: site.url } },
    encoding: { "@type": "MediaObject", contentUrl: `${site.url}${PDF}`, encodingFormat: "application/pdf" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(issue) }} />
      <PageHero
        title="eBlueCruise Magazine: 2027 Highlights"
        subtitle="Issue 01, Summer 2027. The coasts we know best, from Turkey to the Greek islands and Croatia, free to download."
        crumbs={[{ label: "Magazine", href: "/magazine" }]}
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_300px]">
          <section className="grid items-start gap-8 sm:grid-cols-[260px_1fr]">
            <a href={PDF} className="block overflow-hidden rounded-lg shadow-lg ring-1 ring-sea-100 transition hover:shadow-xl">
              <Image src="/magazine/cover.jpg" alt="Cover of eBlueCruise Magazine, Issue 01, Summer 2027" width={909} height={1287} priority sizes="260px" />
            </a>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-sea-500">Free PDF · {PAGES} pages · {PDF_SIZE}</p>
              <p className="mt-1 text-sm text-slate-500">
                Published <time dateTime={PUBLISHED}>{fmt(PUBLISHED)}</time>
                {UPDATED !== PUBLISHED && <> · Updated <time dateTime={UPDATED}>{fmt(UPDATED)}</time></>}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-sea-900">Not everything. Just the best of it.</h2>
              <p className="mt-4 text-lg text-slate-700">
                This is not a brochure of every boat we sell. It is the short list we would give a friend: the routes we never tire of, the weeks most
                people overlook, a handful of boats we know well and an honest look at timing. Read it on your phone, print it for the family
                or forward it to the friends you are trying to convince.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={PDF}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-sun-400 px-6 py-3 font-bold text-sea-950 hover:bg-sun-500"
                >
                  <Download size={18} /> Download the magazine
                </a>
                <a href="#inside" className="inline-flex items-center rounded-full border border-sea-700 px-6 py-3 font-semibold text-sea-700 hover:bg-sea-100">
                  Read the highlights
                </a>
              </div>
              <p className="mt-3 text-sm text-slate-500">No sign-up needed.</p>
            </div>
          </section>

          <section id="inside" className="scroll-mt-24 lg:col-span-2">
            <h2 className="font-display text-3xl font-bold text-sea-900">Inside this issue</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {inside.map((s, i) => (
                <div
                  key={s.title}
                  className={`flex flex-col rounded-2xl border border-sea-100 bg-white p-5 ${i === inside.length - 1 ? "lg:col-span-2" : ""}`}
                >
                  <h3 className="text-base font-bold leading-snug text-sea-900">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{s.text}</p>
                  <p className="mt-auto flex flex-wrap pt-3 gap-x-4 gap-y-1 text-sm font-semibold">
                    {s.links.map((l) => (
                      <Link key={l.href} href={l.href} className="text-sea-700 underline hover:text-coral-500">
                        {l.label}
                      </Link>
                    ))}
                  </p>
                </div>
              ))}
              <div className="flex flex-col justify-center rounded-2xl bg-sea-700 p-5 text-white">
                <p className="font-display text-xl font-bold">The full issue, free</p>
                <p className="mt-2 text-[15px] leading-relaxed text-sea-100">26 pages with maps, photos and the captain&apos;s tips. Read it offline on board.</p>
                <a
                  href={PDF}
                  download
                  className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-sun-400 px-5 py-2.5 font-bold text-sea-950 hover:bg-sun-500"
                >
                  <Download size={18} /> Download PDF
                </a>
              </div>
            </div>
          </section>

        <div className="space-y-12">
          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">A look at the pages</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {previews.map((p) => (
                <a key={p.src} href={PDF} className="block overflow-hidden rounded-md shadow ring-1 ring-sea-100 transition hover:shadow-lg">
                  <Image src={p.src} alt={p.alt} width={620} height={877} sizes="(min-width: 640px) 200px, 45vw" />
                </a>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-sea-100 bg-white p-6">
            <h2 className="font-display text-2xl font-bold text-sea-900">Share or quote the magazine</h2>
            <p className="mt-2 text-slate-700">
              Travel writers, bloggers and agents are welcome to share the PDF or quote from it. Please link to this page rather than to the file, so
              readers always get the latest edition. For high-resolution photos or a chat about the coast, write to{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-sea-700 underline">{site.email}</a>.
            </p>
          </section>

          <NewsletterBox source="magazine" />
        </div>

        <aside className="space-y-6 lg:col-start-2 lg:row-start-1">
          <BrokerCard compact />
        </aside>
      </div>
    </>
  );
}
