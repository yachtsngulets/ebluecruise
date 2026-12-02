import Link from "next/link";
import { collectionHref, collections } from "@/lib/collections";

/** Links to the curated collections and the main bases, shown under the boat-type menu. */
export function CollectionStrip() {
  const bases = [
    { label: "Bodrum", href: "/places-to-visit/turkey/bodrum" },
    { label: "Marmaris", href: "/places-to-visit/turkey/marmaris" },
    { label: "Fethiye", href: "/places-to-visit/turkey/fethiye" },
    { label: "Göcek", href: "/places-to-visit/turkey/gocek" },
    { label: "Rhodes", href: "/places-to-visit/greece/rhodes" },
    { label: "Split", href: "/places-to-visit/croatia/split" },
  ];
  return (
    <div className="mt-6 space-y-2 text-sm">
      <p className="flex flex-wrap items-center gap-2">
        <span className="font-semibold text-slate-600">Curated collections:</span>
        {collections.map((c) => (
          <Link key={c.slug} href={collectionHref(c)} className="rounded-full border border-sea-200 bg-white px-3 py-1 font-semibold text-sea-700 hover:border-sea-500">
            {c.title}
          </Link>
        ))}
      </p>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="font-semibold text-slate-600">Main bases:</span>
        {bases.map((b) => (
          <Link key={b.href} href={b.href} className="font-semibold text-sea-700 hover:text-coral-500 hover:underline">
            {b.label}
          </Link>
        ))}
      </p>
    </div>
  );
}
