import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";
import { TrustBar } from "@/components/TrustBar";
import { YachtCard } from "@/components/YachtCard";
import { boatCategories, getCategory } from "@/lib/categories";
import { countryName, yachts } from "@/lib/content";
import type { Metadata } from "next";

export function categoryMetadata(slug: string): Metadata {
  const c = getCategory(slug)!;
  return { title: { absolute: `${c.seoTitle} | ebluecruise` }, description: c.seoDescription, alternates: { canonical: c.path } };
}

export function CategoryPage({ slug }: { slug: string }) {
  const c = getCategory(slug)!;
  // Most luxurious first: boats with photos, then longest, then most cabins
  const size = (y: (typeof yachts)[number]) => y.lengthM ?? (y.cabins ?? (parseInt(y.cabinsLabel, 10) || 0)) * 4;
  const list = yachts
    .filter((y) => y.category === slug)
    .toSorted((a, b) => Number(b.images.length > 0) - Number(a.images.length > 0) || size(b) - size(a) || (b.cabins ?? 0) - (a.cabins ?? 0));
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
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}
            </div>
            {gi === 0 && byCountry.length > 1 && <div className="mt-12"><NewsletterBox source={`category-${slug}`} /></div>}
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

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]">
          {byCountry.length <= 1 ? <NewsletterBox source={`category-${slug}`} /> : <div />}
          <BrokerCard compact />
        </div>
      </div>
    </>
  );
}
