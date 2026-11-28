import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { BrokerCard } from "@/components/BrokerCard";
import { CabinBookingForm } from "@/components/CabinBookingForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Book a Cabin | Cabin Charter Blue Cruise Request | ebluecruise" },
  description: "Request a cabin on a 2027 cabin charter blue cruise in Turkey or the Greek islands. Choose your route, date and cabins and see your price instantly.",
  alternates: { canonical: "/cabin-charter/book" },
};

async function Form({ searchParams }: { searchParams: PageProps<"/cabin-charter/book">["searchParams"] }) {
  const sp = await searchParams;
  const one = (x: string | string[] | undefined) => (Array.isArray(x) ? x[0] : x) ?? "";
  return <CabinBookingForm cruise={one(sp.cruise)} date={one(sp.date)} />;
}

const promises = [
  "No payment until your cabin is confirmed",
  "Fixed per person prices, VAT included",
  "Personal reply within 24 hours",
  "Single, double and triple cabins",
];

export default function BookCabinPage(props: PageProps<"/cabin-charter/book">) {
  return (
    <>
      <PageHero
        title="Book a Cabin"
        subtitle="Choose your cabin cruise, departure date and cabins. You will see your price straight away, and we confirm availability with the boat."
        crumbs={[{ label: "Cabin Charter", href: "/cabin-charter" }, { label: "Book a Cabin", href: "/cabin-charter/book" }]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_340px]">
        <Suspense fallback={<div className="h-[600px] animate-pulse rounded-2xl bg-sea-50" />}>
          <Form searchParams={props.searchParams} />
        </Suspense>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <ul className="space-y-3 rounded-2xl bg-cream-100 p-5">
            {promises.map((p) => <li key={p} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 size={18} className="shrink-0 text-sea-500" /> {p}</li>)}
          </ul>
          <BrokerCard />
        </aside>
      </div>
    </>
  );
}
