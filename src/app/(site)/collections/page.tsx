import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrokerCard } from "@/components/BrokerCard";
import { Money } from "@/components/Money";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";
import { TrustBar } from "@/components/TrustBar";
import { collectionHref, collections, collectionYachts } from "@/lib/collections";
import { getPrice } from "@/lib/prices";

export const metadata: Metadata = {
  title: { absolute: "Boat Collections by Cabins & Features | eBlueCruise" },
  description: "Hand-picked boat lists: 4, 6 and 8 cabin gulets, large boats for groups, boats with a jacuzzi and boats with two master cabins, with weekly prices.",
  alternates: { canonical: "/collections" },
};

// One cover photo per list; a boat that already covers an earlier list is skipped, so no two cards look the same.
const covers = new Map<string, string>();
for (const c of collections) {
  const photo = collectionYachts(c).map((y) => y.images[0]).find((src) => src && ![...covers.values()].includes(src));
  if (photo) covers.set(c.slug, photo);
}

/** Index of the curated lists, so the parent address of /collections/{slug} is a real page. */
export default function CollectionsPage() {
  return (
    <>
      <PageHero
        title="Boat Collections"
        subtitle="Not sure where to start? Pick the list that fits your group, then compare boats and weekly prices."
        crumbs={[{ label: "All Boats", href: "/all-boats" }, { label: "Collections", href: "/collections" }]}
      />
      <TrustBar />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-2">
          {collections.map((c) => {
            const list = collectionYachts(c);
            const cover = covers.get(c.slug);
            const prices = list.map((y) => getPrice(y.slug)?.from).filter((p): p is number => Boolean(p));
            return (
              <article key={c.slug} className="flex flex-col overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm">
                {cover && (
                  <div className="relative aspect-[16/9]">
                    <Image src={cover} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-2xl font-bold text-sea-900">
                    <Link href={collectionHref(c)} className="hover:text-sea-700">{c.title}</Link>
                  </h2>
                  <p className="mt-2 flex-1 text-slate-700">{c.description}</p>
                  <p className="mt-4 text-sm font-semibold text-sea-900">
                    {list.length} boats{prices.length > 0 && <> · from <Money eur={Math.min(...prices)} /> a week</>}
                  </p>
                  <Link href={collectionHref(c)} aria-label={`See the boats: ${c.title}`} className="mt-4 rounded-full border-2 border-sea-700 px-5 py-2 text-center font-bold text-sea-700 hover:bg-sea-100">
                    See the boats
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-10 text-slate-700">
          Want to filter by port, guests or boat type instead? See <Link href="/all-boats" className="font-semibold text-sea-700 underline">all our boats</Link>.
        </p>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
          <NewsletterBox source="collections" />
          <BrokerCard compact />
        </div>
      </div>
    </>
  );
}
