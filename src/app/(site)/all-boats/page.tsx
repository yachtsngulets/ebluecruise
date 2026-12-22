import type { Metadata } from "next";
import { Suspense } from "react";
import { BoatExplorer } from "@/components/BoatExplorer";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";
import { TrustBar } from "@/components/TrustBar";
import Link from "next/link";
import { yachts } from "@/lib/content";
import { boatCategories } from "@/lib/categories";
import { CollectionStrip } from "@/components/CollectionStrip";
import { collections } from "@/lib/collections";

const features = collections.filter((c) => c.filter !== false).map((c) => ({ slug: c.slug, title: c.title, boats: c.boats }));

export const metadata: Metadata = {
  title: "Gulet & Yacht Charter: All Boats in Turkey, Greece & Croatia",
  description:
    "Browse inspected gulets, motor sailers and motor yachts for your blue cruise. Filter by port, cabins and boat type in Turkey, Greece and Croatia.",
  alternates: { canonical: "/all-boats" },
};

async function Explorer({ searchParams }: { searchParams: PageProps<"/all-boats">["searchParams"] }) {
  const { country, port, type, guests } = await searchParams;
  const c = typeof country === "string" && ["turkey", "greece", "croatia"].includes(country) ? country : undefined;
  const p = c && typeof port === "string" && yachts.some((y) => y.country === c && y.port === port) ? port : undefined;
  const t = typeof type === "string" && boatCategories.some((b) => b.slug === type) ? type : undefined;
  const g = typeof guests === "string" ? Math.max(0, parseInt(guests, 10) || 0) : 0;
  return <BoatExplorer key={`${c}-${p}-${t}-${g}`} yachts={yachts} features={features} initial={{ country: c, port: p, type: t, guests: g }} />;
}

export default function AllBoatsPage({ searchParams }: PageProps<"/all-boats">) {
  return (
    <>
      <PageHero
        title="Hand-Picked Charter Yachts & Gulets"
        subtitle="Every boat below has been inspected by our team. Pick a destination, filter by boat type, guests and cabins, and ask for this week's availability and best price."
        crumbs={[{ label: "All Boats", href: "/all-boats" }]}
      />
      <TrustBar />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Boat types" className="mb-8 hidden gap-3 lg:grid lg:grid-cols-6">
          {boatCategories.map((c) => (
            <Link key={c.slug} href={c.path} className="rounded-2xl border border-sea-100 bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-sea-500">
              <span className="block font-display text-lg font-bold text-sea-900">{c.label}</span>
              <span className="text-xs text-slate-500">{yachts.filter((y) => y.category === c.slug).length || "On request"}{yachts.some((y) => y.category === c.slug) ? " boats" : ""}</span>
            </Link>
          ))}
        </nav>
        <Suspense fallback={<BoatExplorer yachts={yachts} features={features} initial={{}} />}>
          <Explorer searchParams={searchParams} />
        </Suspense>
        <CollectionStrip className="mt-14" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <NewsletterBox source="all-boats" />
          <BrokerCard compact />
        </div>
      </div>
    </>
  );
}
