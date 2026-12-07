import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";
import { TrustBar } from "@/components/TrustBar";
import { YachtCard } from "@/components/YachtCard";
import { collectionHref, collections, collectionYachts, getCollection } from "@/lib/collections";
import { countryName } from "@/lib/content";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const c = getCollection((await params).slug);
  if (!c) return {};
  return { title: { absolute: `${c.seoTitle} | eBlueCruise` }, description: c.description, alternates: { canonical: collectionHref(c) } };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const c = getCollection((await params).slug);
  if (!c) notFound();
  const list = collectionYachts(c);
  const byCountry = ["turkey", "greece", "croatia"].map((k) => ({ k, items: list.filter((y) => y.country === k) })).filter((g) => g.items.length);
  return (
    <>
      <PageHero title={c.h1} subtitle={c.description} crumbs={[{ label: "All Boats", href: "/all-boats" }, { label: c.title, href: collectionHref(c) }]} />
      <TrustBar />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Collections" className="flex flex-wrap gap-2">
          {collections.map((o) => (
            <Link key={o.slug} href={collectionHref(o)} className={`rounded-full px-4 py-2 text-sm font-bold ${o.slug === c.slug ? "bg-sea-900 text-white" : "bg-white text-sea-900 hover:bg-sea-100"}`}>
              {o.title} <span className="opacity-60">({collectionYachts(o).length})</span>
            </Link>
          ))}
        </nav>
        <p className="mt-6 flex items-center gap-2 rounded-xl border border-sea-100 bg-white p-4 text-sm text-slate-700">
          <CheckCircle2 size={18} className="shrink-0 text-sea-500" /> <b className="text-sea-900">Every boat on this page:</b> {c.criteria}.
        </p>
        {byCountry.map((g) => (
          <section key={g.k} id={g.k} className="mt-10 scroll-mt-24">
            <h2 className="font-display text-3xl font-bold text-sea-900">
              {c.title} in {countryName(g.k)} <span className="text-lg text-slate-500">({g.items.length})</span>
            </h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}
            </div>
          </section>
        ))}
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]">
          <NewsletterBox source={`collection-${c.slug}`} />
          <BrokerCard compact />
        </div>
      </div>
    </>
  );
}
