import Link from "next/link";
import { collectionHref, collections } from "@/lib/collections";

const bases = [
  { label: "Bodrum", href: "/places-to-visit/turkey/bodrum" },
  { label: "Marmaris", href: "/places-to-visit/turkey/marmaris" },
  { label: "Fethiye", href: "/places-to-visit/turkey/fethiye" },
  { label: "Göcek", href: "/places-to-visit/turkey/gocek" },
  { label: "Rhodes", href: "/places-to-visit/greece/rhodes" },
  { label: "Split", href: "/places-to-visit/croatia/split" },
];

/** Crawlable links to the curated collections and the main bases, shown under the boat lists. */
export function CollectionStrip({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Collections and bases" className={`grid gap-6 rounded-2xl border border-sea-100 bg-white p-6 sm:grid-cols-2 ${className}`}>
      <div>
        <h2 className="font-display text-xl font-bold text-sea-900"><Link href="/collections" className="hover:text-sea-700">Curated collections</Link></h2>
        <ul className="mt-3 flex flex-wrap gap-2 text-sm">
          {collections.map((c) => (
            <li key={c.slug}>
              <Link href={collectionHref(c)} className="inline-block rounded-full border border-sea-100 px-3 py-1 font-semibold text-sea-700 hover:border-sea-500">
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="font-display text-xl font-bold text-sea-900">Main bases</h2>
        <ul className="mt-3 flex flex-wrap gap-2 text-sm">
          {bases.map((b) => (
            <li key={b.href}>
              <Link href={b.href} className="inline-block rounded-full border border-sea-100 px-3 py-1 font-semibold text-sea-700 hover:border-sea-500">
                {b.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
