import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { alternatesFor } from "@/i18n/config";
import { postHref, posts } from "@/lib/blog";
import { cabinCruises, cabinHref } from "@/lib/cabin-cruises";
import { boatCategories } from "@/lib/categories";
import { collectionHref, collections } from "@/lib/collections";
import { countries, placeHref, placesIn, portName, portsIn, routeHref, routesIn, yachtHref, yachts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "All pages on ebluecruise.com: boats, cabin charters, itineraries, places to visit, guides and company information.",
  alternates: alternatesFor("sitemap", "en"),
};

type L = { label: string; href: string };

function Block({ title, links, cols = false }: { title: string; links: L[]; cols?: boolean }) {
  return (
    <section className="break-inside-avoid">
      <h2 className="font-display text-2xl font-bold text-sea-900">{title}</h2>
      <ul className={`mt-3 space-y-1.5 text-sm ${cols ? "sm:columns-2 lg:columns-3" : ""}`}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sea-700 hover:text-coral-500">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function SitemapPage() {
  const main: L[] = [
    { label: "Home", href: "/" },
    { label: "Get a Quote", href: "/get-a-quote" },
    { label: "3 Nights Charter", href: "/3-nights-charter" },
    { label: "All Inclusive Gulet Cruise Bodrum", href: "/all-inclusive-gulet-cruise-bodrum" },
    { label: "Low Season Gulet Cruises", href: "/low-season-gulet-cruises" },
    { label: "Birthday Boat Trips", href: "/birthday-boat-trips" },
    { label: "Caribbean Yacht Charter", href: "/caribbean-yacht-charter" },
    { label: "Yacht Charter Turkey", href: "/yacht-charter-turkey" },
    { label: "Cabin Charter", href: "/cabin-charter" },
    { label: "Book a Cabin", href: "/cabin-charter/book" },
    { label: "Itineraries", href: "/itineraries" },
    { label: "Places to Visit", href: "/places-to-visit" },
  ];
  const company: L[] = [
    { label: "About Us", href: "/about-us" },
    { label: "How to Charter", href: "/how-to-charter" },
    { label: "Cooperation", href: "/cooperation" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "What Is APA?", href: "/what-is-apa" },
    { label: "Magazine 2027", href: "/magazine" },
    { label: "Booking Conditions", href: "/booking-conditions" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Cookie Policy", href: "/cookie-policy" },
  ];
  return (
    <>
      <PageHero title="Sitemap" subtitle="Every page on the site, in one place." crumbs={[{ label: "Sitemap", href: "/sitemap" }]} />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-14">
        <div className="grid gap-10 sm:grid-cols-3">
          <Block title="Main pages" links={main} />
          <Block title="Boats" links={[{ label: "All Boats", href: "/all-boats" }, ...boatCategories.map((c) => ({ label: c.label, href: c.path }))]} />
          <Block title="Company and legal" links={company} />
        </div>
        <Block title="Boat collections" links={[{ label: "All collections", href: "/collections" }, ...collections.map((c) => ({ label: c.title, href: collectionHref(c) }))]} cols />
        <Block title="Cabin charters" links={cabinCruises.map((c) => ({ label: c.title, href: cabinHref(c) }))} cols />
        {countries.map((c) => (
          <div key={c.slug} className="space-y-8">
            <Block
              title={`${c.name} itineraries`}
              links={[
                { label: `All ${c.name} itineraries`, href: `/itineraries/${c.slug}` },
                ...portsIn(c.slug).flatMap((p) => [
                  { label: `From ${portName(p)}`, href: `/itineraries/${c.slug}/${p}` },
                  ...routesIn(c.slug, p).map((r) => ({ label: r.name, href: routeHref(r) })),
                ]),
              ]}
              cols
            />
            <Block
              title={`Places to visit in ${c.name}`}
              links={[{ label: c.name, href: `/places-to-visit/${c.slug}` }, ...placesIn(c.slug).map((p) => ({ label: p.name, href: placeHref(p) }))]}
              cols
            />
          </div>
        ))}
        <Block title="Blog" links={posts.map((p) => ({ label: p.title, href: postHref(p) }))} cols />
        <Block title="Boats A to Z" links={yachts.toSorted((a, b) => a.name.localeCompare(b.name)).map((y) => ({ label: y.name, href: yachtHref(y) }))} cols />
      </div>
    </>
  );
}
