import { portHubs } from "@/lib/port-hubs";
import { PinImage } from "@/components/PinImage";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";
import { TrustBar } from "@/components/TrustBar";
import { YachtCard } from "@/components/YachtCard";
import { CollectionStrip } from "@/components/CollectionStrip";
import { boatCategories, getCategory } from "@/lib/categories";
import { countryName, yachts } from "@/lib/content";
import type { Metadata } from "next";

export function categoryMetadata(slug: string): Metadata {
  const c = getCategory(slug)!;
  return { title: { absolute: `${c.seoTitle} | eBlueCruise` }, description: c.seoDescription, alternates: { canonical: c.path } };
}

/** Long country lists get a second newsletter and broker block after this many boats. */
const SPLIT_AT = 18;

export function CategoryPage({ slug }: { slug: string }) {
  const c = getCategory(slug)!;
  const list = yachts.filter((y) => y.category === slug); // already sorted most luxurious first
  const byCountry = ["turkey", "greece", "croatia"].map((k) => ({ k, items: list.filter((y) => y.country === k) })).filter((g) => g.items.length);
  return (
    <>
      <PageHero title={c.h1} subtitle={c.intro} crumbs={[{ label: "All Boats", href: "/all-boats" }, { label: c.label, href: c.path }]} />
      <TrustBar />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Boat types" className="flex flex-wrap gap-2">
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
        <CollectionStrip />

        {byCountry.length > 1 && (
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-slate-600">Jump to:</span>
            {byCountry.map((g) => (
              <a key={g.k} href={`#${g.k}`} className="rounded-full border border-sea-500 px-4 py-1.5 font-bold text-sea-700 hover:bg-sea-500 hover:text-white">
                {countryName(g.k)} ({g.items.length})
              </a>
            ))}
          </div>
        )}

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.points.map((p) => (
            <li key={p} className="flex gap-2 rounded-xl border border-sea-100 bg-white p-4 text-sm text-slate-700">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sea-500" /> {p}
            </li>
          ))}
        </ul>

        {byCountry.map((g, gi) => (
          <section key={g.k} id={g.k} className="mt-12 scroll-mt-28">
            <h2 className="font-display text-3xl font-bold text-sea-900">
              {c.label} in {countryName(g.k)} <span className="text-lg font-normal text-slate-500">({g.items.length})</span>
            </h2>
            {slug === "gulet" && g.k === "turkey" && (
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
            )}
            {(g.items.length > SPLIT_AT + 6 ? [g.items.slice(0, SPLIT_AT), g.items.slice(SPLIT_AT)] : [g.items]).map((part, pi) => (
              <div key={pi}>
                {pi > 0 && <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[1fr_360px]"><NewsletterBox source={`category-${slug}-mid`} /><BrokerCard compact /></div>}
                <div className={`${pi > 0 ? "mt-12" : "mt-5"} grid gap-6 sm:grid-cols-2 lg:grid-cols-3`}>
                  {part.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i + pi * SPLIT_AT} />)}
                </div>
              </div>
            ))}
            {gi === 0 && byCountry.length > 1 && <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[1fr_360px]"><NewsletterBox source={`category-${slug}`} /><BrokerCard compact /></div>}
          </section>
        ))}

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

        {byCountry.length <= 1 && (
          <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[1fr_360px]">
            <NewsletterBox source={`category-${slug}`} />
            <BrokerCard compact />
          </div>
        )}

        <PinImage id={`category-${slug}`} />
      </div>
    </>
  );
}
