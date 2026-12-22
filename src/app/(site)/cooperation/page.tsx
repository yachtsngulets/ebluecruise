import type { Metadata } from "next";
import { Handshake, MapPinned, Megaphone, ShieldCheck, TrendingUp } from "lucide-react";
import { BrokerCard } from "@/components/BrokerCard";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cooperation: Partner with a Local Yacht Charter Agency",
  description:
    "Yacht owners, travel agencies and brokers: work with a licensed blue cruise agency in Turkey since 2011. Charter management, yacht sales and a growing international guest network.",
  alternates: { canonical: "/cooperation" },
};

const reasons = [
  { icon: MapPinned, title: "Local expertise", text: "We are based on the Turkish coast and know the boats, captains, marinas and bays first hand." },
  { icon: Megaphone, title: "Strong sales network", text: "We reach guests in Europe, the UK, the US and beyond, and work closely with shipyards and owners." },
  { icon: ShieldCheck, title: "Inspected fleet", text: "Every yacht we offer is checked by our team, so partners and guests can trust what they book." },
  { icon: TrendingUp, title: "Growing reach", text: "Our websites and guides bring new guests every season across Turkey, Greece and Croatia." },
];

const partners = [
  { title: "Yacht owners", text: "Add your gulet or yacht to our fleet. We handle marketing, enquiries, contracts and guest communication, and keep you informed at every step." },
  { title: "Travel agencies and tour operators", text: "Offer blue cruises to your clients with net prices, ready itineraries and a local team on the ground." },
  { title: "Brokers", text: "Access our fleet in Turkey, Greece and Croatia and work with a licensed agency that answers fast." },
  { title: "Yacht sales", text: "Thinking of buying or selling a gulet or motor yacht? We connect owners, buyers and shipyards." },
];

export default function CooperationPage() {
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello, I would like to discuss a cooperation with ebluecruise.com.")}`;
  return (
    <>
      <PageHero
        title="Cooperation: Grow Your Business with Us"
        subtitle="We work with yacht owners, agencies and brokers from our own central fleet and a network of partner owners, in both charter and yacht sales."
        crumbs={[{ label: "Cooperation", href: "/cooperation" }]}
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-[1fr_340px]">
        <div className="space-y-14">
          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Who we work with</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {partners.map((p) => (
                <div key={p.title} className="rounded-2xl border border-sea-100 bg-white p-5">
                  <p className="font-bold text-sea-900">{p.title}</p>
                  <p className="mt-2 text-sm text-slate-700">{p.text}</p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Why partner with us</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {reasons.map((r) => (
                <li key={r.title} className="flex gap-4 rounded-2xl bg-sea-50 p-5">
                  <r.icon className="h-6 w-6 shrink-0 text-sea-700" />
                  <div>
                    <p className="font-bold text-sea-900">{r.title}</p>
                    <p className="mt-1 text-sm text-slate-700">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-slate-700">
              We are a licensed travel agency (TÜRSAB No. {site.legal.licence}) and have been arranging blue cruises since {site.since}.
            </p>
          </section>
          <section className="rounded-2xl bg-sea-900 p-8 text-white">
            <Handshake className="h-8 w-8 text-sun-400" />
            <h2 className="mt-3 font-display text-3xl font-bold">Expand your business with us</h2>
            <p className="mt-2 text-white/85">Tell us about your yacht or your company. We reply within 24 hours.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={wa} rel="nofollow noopener noreferrer" className="rounded-full bg-sun-400 px-6 py-2 font-bold uppercase text-sea-950 hover:bg-sun-500">WhatsApp</a>
              <a href={`mailto:${site.email}?subject=Cooperation`} className="rounded-full border border-white/40 px-6 py-2 font-bold uppercase hover:bg-white/10">
                {site.email}
              </a>
            </div>
          </section>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <BrokerCard />
        </aside>
      </div>
    </>
  );
}
