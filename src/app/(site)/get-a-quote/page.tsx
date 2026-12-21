import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { BrokerCard } from "@/components/BrokerCard";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { alternatesFor } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Get A Free Blue Cruise Quote | Gulet & Yacht Charter Prices",
  description:
    "Tell us your dates, group and destination. Our broker replies within 24 hours with hand-picked gulets and yachts and the best price for your blue cruise.",
  alternates: alternatesFor("quote", "en"),
};

const promises = [
  { icon: Clock, title: "Reply within 24 hours", text: "A real broker answers, not a bot." },
  { icon: Sparkles, title: "Hand-picked options", text: "Boats that fit your group, dates and taste." },
  { icon: Wallet, title: "Direct prices", text: "Real weekly rates, every extra listed in your offer." },
  { icon: ShieldCheck, title: "Licensed agency", text: "TÜRSAB licence 11615, safe payments." },
];

async function FormWithInterest({ searchParams }: { searchParams: PageProps<"/get-a-quote">["searchParams"] }) {
  const { interest } = await searchParams;
  const i = typeof interest === "string" ? interest.slice(0, 200) : "";
  return <QuoteForm interest={i} sourcePage="/get-a-quote" />;
}

export default function QuotePage({ searchParams }: PageProps<"/get-a-quote">) {
  return (
    <>
      <PageHero
        title="Get Your Free Blue Cruise Quote"
        subtitle="Two minutes to fill in. Within 24 hours you get yacht options, availability and the best price, chosen by a broker who knows every boat."
        crumbs={[{ label: "Get A Quote", href: "/get-a-quote" }]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_360px]">
        <Suspense fallback={<QuoteForm sourcePage="/get-a-quote" />}>
          <FormWithInterest searchParams={searchParams} />
        </Suspense>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <ul className="space-y-3">
            {promises.map((p) => (
              <li key={p.title} className="flex gap-3 rounded-xl border border-sea-100 bg-white p-4">
                <p.icon className="shrink-0 text-sea-500" />
                <div>
                  <p className="font-bold text-sea-900">{p.title}</p>
                  <p className="text-sm text-slate-600">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <BrokerCard compact />
        </aside>
      </div>
    </>
  );
}
