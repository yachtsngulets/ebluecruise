import type { Metadata } from "next";
import { Suspense } from "react";
import { BoatExplorer } from "@/components/BoatExplorer";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";
import { TrustBar } from "@/components/TrustBar";
import { yachts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gulet & Yacht Charter: All Boats in Turkey, Greece & Croatia",
  description:
    "Browse inspected gulets, motor sailers and motor yachts for your blue cruise. Filter by port, cabins and boat type in Turkey, Greece and Croatia.",
  alternates: { canonical: "/all-boats" },
};

async function Explorer({ searchParams }: { searchParams: PageProps<"/all-boats">["searchParams"] }) {
  const { country } = await searchParams;
  const c = typeof country === "string" && ["turkey", "greece", "croatia"].includes(country) ? country : "turkey";
  return <BoatExplorer yachts={yachts} initialCountry={c} />;
}

export default function AllBoatsPage({ searchParams }: PageProps<"/all-boats">) {
  return (
    <>
      <PageHero
        title="Hand-Picked Charter Yachts & Gulets"
        subtitle="Every boat below has been inspected by our team. Pick a country, filter by port and cabins, and ask for this week's availability and best price."
        crumbs={[{ label: "All Boats", href: "/all-boats" }]}
      />
      <TrustBar />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Suspense fallback={<BoatExplorer yachts={yachts} initialCountry="turkey" />}>
          <Explorer searchParams={searchParams} />
        </Suspense>
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]">
          <NewsletterBox source="all-boats" />
          <BrokerCard compact />
        </div>
      </div>
    </>
  );
}
