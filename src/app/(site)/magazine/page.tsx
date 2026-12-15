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
    title: "Three signature routes",
    text: "The Bozburun peninsula from Marmaris for village dinners and short hops, the Gulf of Gökova from Bodrum for calm water and empty coves, and the Lycian coast from Fethiye for Göcek's islands and the sunken city of Kekova. Each comes with a route map, a day-by-day outline and a tip from the captains.",
    links: [
      { label: "Marmaris round trip", href: "/itineraries/turkey/from-marmaris-to-marmaris" },
      { label: "Gulf of Gökova from Bodrum", href: "/itineraries/turkey/from-bodrum-to-gokova-and-return-to-bodrum" },
      { label: "Fethiye, Kaş and Kekova", href: "/itineraries/turkey/from-fethiye-to-kas-kalkan-kekova-and-return-to-fethiye" },
    ],
  },
  {
    title: "Across to the Greek islands",
    text: "Two round trips that cross the border: the small, quiet islands of the North Dodecanese from Bodrum, and Rhodes, Lindos, Symi and Nisyros from Marmaris. Plus what to know about passports, customs and which boats can make the crossing.",
    links: [
      { label: "Bodrum and the North Dodecanese", href: "/itineraries/turkey/from-bodrum-to-north-dodecanese-and-return-to-bodrum" },
      { label: "Marmaris and the South Dodecanese", href: "/itineraries/turkey/from-marmaris-to-south-dodecanese-and-return-to-marmaris" },
    ],
  },
  {
    title: "Croatia: the Dalmatian islands",
    text: "A one-way week from Split to Dubrovnik through Brač, Hvar, Korčula, Mljet and the Elafiti islands, and three large yachts we know on that coast.",
    links: [
      { label: "Split to Dubrovnik", href: "/itineraries/croatia/from-split-to-dubrovnik" },
      { label: "Rara Avis", href: "/all-boats/rara-avis" },
      { label: "Maia", href: "/all-boats/maia" },
      { label: "Son de Mar", href: "/all-boats/son-de-mar" },
    ],
  },
  {
    title: "The quiet weeks",
    text: "Why May and October are the months many captains prefer, what the sea and the weather are like, and the four boats we suggest for those weeks.",
    links: [{ label: "Low season gulets", href: "/low-season-gulet-cruises" }],
  },
  {
    title: "Boats we would book ourselves",
    text: "Two sister gulets from Marmaris, a large family boat for 18, a 38 m gulet for a one-way week and five more for very different groups, from a fast trawler to a boat that seats a whole wedding party.",
    links: [
      { label: "Prenses Esila", href: "/all-boats/prenses-esila" },
      { label: "Prenses Bugce", href: "/all-boats/prenses-bugce" },
      { label: "Kaptan Mehmet Bugra", href: "/all-boats/kaptan-mehmet-bugra" },
      { label: "Bella Mare", href: "/all-boats/bella-mare" },
    ],
  },
  {
    title: "What the 2027 numbers say",
    text: "A short reading of our Price Index: how far prices move between the cheapest and the busiest weeks, and why the date you pick often matters more than the boat.",
    links: [{ label: "Gulet Price Index 2027", href: "/gulet-price-index" }],
  },
  {
    title: "All inclusive, a day on board and a planning checklist",
    text: "How the fixed-price weeks from Bodrum work, what a normal day at anchor looks like from the first swim to dinner, and the ten things we tell every client before they book, including when a cabin cruise makes more sense than a whole boat.",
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
        <div className="space-y-12">
          <section className="grid items-start gap-8 sm:grid-cols-[260px_1fr]">
            <a href={PDF} className="block overflow-hidden rounded-lg shadow-lg ring-1 ring-sea-100 transition hover:shadow-xl">
              <Image src="/magazine/cover.jpg" alt="Cover of eBlueCruise Magazine, Issue 01, Summer 2027" width={909} height={1287} priority sizes="260px" />
            </a>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-sea-500">Free PDF · {PAGES} pages · {PDF_SIZE}</p>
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
                <a href={PDF} target="_blank" rel="noopener" className="inline-flex items-center rounded-full border border-sea-700 px-6 py-3 font-semibold text-sea-700 hover:bg-sea-100">
                  Read it in your browser
                </a>
              </div>
              <p className="mt-3 text-sm text-slate-500">No sign-up needed.</p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Inside this issue</h2>
            <div className="mt-6 space-y-6">
              {inside.map((s) => (
                <div key={s.title} className="rounded-2xl border border-sea-100 bg-white p-6">
                  <h3 className="text-lg font-bold text-sea-900">{s.title}</h3>
                  <p className="mt-2 text-slate-700">{s.text}</p>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
                    {s.links.map((l) => (
                      <Link key={l.href} href={l.href} className="text-sea-700 underline hover:text-coral-500">
                        {l.label}
                      </Link>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </section>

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

        <aside className="space-y-6">
          <BrokerCard compact />
        </aside>
      </div>
    </>
  );
}
