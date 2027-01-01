import type { Metadata } from "next";
import { SidebarSearch } from "@/components/SidebarSearch";
import Image from "next/image";
import Link from "next/link";
import { BedDouble, CheckCircle2, Users, Utensils, Wallet } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { CabinCruiseCard } from "@/components/CabinCruiseCard";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { NewsletterBox } from "@/components/NewsletterBox";
import { TrustBar } from "@/components/TrustBar";
import { cabinCruises, cabinFrom, cabinHref, cabinYear, eur, fromPrice, prettyDate } from "@/lib/cabin-cruises";
import { getYacht } from "@/lib/content";
import { Money } from "@/components/Money";

export const metadata: Metadata = {
  title: { absolute: `Cabin Charter Blue Cruise ${cabinYear} | Turkey and Greek Islands | eBlueCruise` },
  description: `Book a single cabin on a shared gulet. ${cabinYear} blue cruise in Turkey and the Greek islands: Bodrum and the Gulf of Gökova, Kos, Rhodes and Corfu, 3 to 7 nights, from ${eur(Math.min(...cabinCruises.map(fromPrice)))} per person.`,
  alternates: { canonical: "/cabin-charter" },
};

const quote = "/cabin-charter/book";
const turkey = cabinCruises.filter((c) => c.region === "Turkey");
const greece = cabinCruises.filter((c) => c.region === "Greece");

const why = [
  { icon: Wallet, title: "Pay only for your cabin", text: "Enjoy a real gulet holiday without chartering the whole boat. Prices are per person and include VAT." },
  { icon: Utensils, title: "Meals cooked on board", text: "Turkish cruises are full board. Greek island cruises are half board, with evenings in harbour tavernas." },
  { icon: Users, title: "Meet fellow travellers", text: "Couples, friends and solo travellers share the decks, the swims and the sunsets. Single cabins are available." },
  { icon: BedDouble, title: "Your own ensuite cabin", text: "Every cabin has a private shower, WC and air conditioning. Book one cabin or several for your group." },
];

const faq = [
  { q: "What is a cabin charter?", a: "On a cabin charter you book one or more cabins on a gulet that sails a fixed weekly route with other guests. You get the same bays, crew and food as a private charter, but you only pay for your own cabin." },
  { q: "How much does a cabin charter cost in 2027?", a: `Prices start at ${eur(cabinFrom(3))} per person for a 3 night mini cruise and around ${eur(cabinFrom(6))} per person for a 6 night week in Turkey, sharing a double cabin. Single use costs more, and port charges are added. Each route page lists the price of every departure.` },
  { q: "Can I travel alone?", a: "Yes. Single cabins are available on every route at the single price shown in the tables. Cabin cruises are a popular choice for solo travellers." },
  { q: "Can I book the whole boat for my group?", a: "Yes. If your group fills most of the cabins, a private gulet charter is often better value and lets you choose your own dates and route. See our gulet charter page or ask us for both options." },
  { q: "Are children allowed?", a: "Children under 10 are not accepted on the Turkish cabin cruises. Families with young children usually prefer a private gulet charter." },
  { q: "How do I book and pay?", a: "Send us your preferred route and date. We confirm the cabin, and you pay a 30% deposit within 7 days. The balance is due 30 days before departure." },
];

export default function CabinCharterPage() {
  const hero = getYacht("boreas")?.images[0];
  return (
    <>
      <FaqJsonLd faq={faq} />
      <section className="relative overflow-hidden bg-sea-900 text-white">
        {hero && <Image src={hero} alt="Gulet on a cabin charter blue cruise" fill priority sizes="100vw" className="object-cover opacity-50" />}
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/70 via-sea-900/50 to-sea-950/80" />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:py-24">
          <Breadcrumbs items={[{ label: "Cabin Charter", href: "/cabin-charter" }]} />
          <p className="mt-6 font-display text-xl italic text-cream-100">Your cabin, our gulet, the whole coast</p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">Cabin Charter Blue Cruise {cabinYear}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            Book a cabin on a shared gulet and join a weekly blue cruise in Turkey or the Greek islands. Choose from {cabinCruises.length} routes of 3 to 7
            nights, every week from May to October, with fixed prices per person.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#routes" className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">See Routes and Prices</a>
            <Link href={quote} className="rounded-full border border-white/60 px-6 py-3 font-bold hover:bg-white/10">Book a Cabin</Link>
          </div>
        </div>
      </section>
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1fr_340px]">
        <div className="space-y-14">
          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Why a cabin charter?</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {why.map((w) => (
                <div key={w.title} className="rounded-2xl border border-sea-100 bg-white p-5">
                  <w.icon className="text-sea-500" />
                  <p className="mt-3 font-bold text-sea-900">{w.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{w.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-slate-600">
              Not sure whether to share a boat or book the whole gulet? Our guide{" "}
              <Link href="/blog/shared-cabin-or-the-whole-boat-choosing-your-week-at-sea" className="font-semibold text-sea-700 underline hover:text-sea-900">
                Shared cabin or the whole boat
              </Link>{" "}
              compares cost, privacy, routes and who each one suits.
            </p>
          </section>

          <section id="routes" className="scroll-mt-28">
            <h2 className="font-display text-3xl font-bold text-sea-900">Blue cruise in Turkey by cabin</h2>
            <p className="mt-2 text-slate-600">Full board on traditional wooden gulets from Bodrum into the Gulf of Gökova, plus three premium one-way sailings between Bodrum and Fethiye in May, June and July.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">{turkey.map((c) => <CabinCruiseCard key={c.slug} cruise={c} />)}</div>
          </section>

          <NewsletterBox source="cabin-charter" />

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Greek island cabin cruises</h2>
            <p className="mt-2 text-slate-600">Island hopping in the Dodecanese and the Ionian Sea, half board with evenings ashore.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">{greece.map((c) => <CabinCruiseCard key={c.slug} cruise={c} />)}</div>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">{cabinYear} prices at a glance</h2>
            <p className="mt-2 text-slate-600">Per person in a double cabin, including VAT. Port charges are extra.</p>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-sea-100 bg-white">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-sea-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr><th className="p-3">Route</th><th className="p-3">Nights</th><th className="p-3">Season</th><th className="p-3 text-right">From</th><th className="p-3 text-right">Peak</th></tr>
                </thead>
                <tbody>
                  {cabinCruises.map((c) => (
                    <tr key={c.slug} className="border-t border-sea-100">
                      <td className="p-3"><Link href={cabinHref(c)} className="font-semibold text-sea-900 hover:text-coral-500">{c.title}</Link></td>
                      <td className="p-3">{c.nights}</td>
                      <td className="p-3 whitespace-nowrap">{c.departures.length === 1 ? prettyDate(c.departures[0].from) : `${prettyDate(c.departures[0].from)} to ${prettyDate(c.departures.at(-1)!.from)}`}</td>
                      <td className="p-3 text-right font-bold text-sea-900"><Money eur={Math.min(...c.departures.map((d) => d.dbl))} /></td>
                      <td className="p-3 text-right"><Money eur={Math.max(...c.departures.map((d) => d.dbl))} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl bg-cream-100 p-6">
            <h2 className="font-display text-2xl font-bold text-sea-900">How booking works</h2>
            <ul className="mt-4 space-y-2 text-slate-700">
              {[
                "Pick a route and a departure date, and tell us how many cabins you need.",
                "We confirm availability, usually the same day.",
                "Pay a 30% deposit within 7 days. The balance is due 30 days before departure.",
                "Receive your boarding details and enjoy your blue cruise.",
              ].map((t) => <li key={t} className="flex gap-2"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sea-500" /> {t}</li>)}
            </ul>
            <p className="mt-4 text-sm text-slate-600">
              A cabin cruise is the easiest way into <Link href="/" className="font-semibold text-sea-700 underline">blue cruise holidays</Link> for
              couples and solo travellers. Prefer a boat just for your group? See our <Link href="/gulet-charter" className="font-semibold text-sea-700 underline">private gulet charters</Link> or a short{" "}
              <Link href="/3-nights-charter" className="font-semibold text-sea-700 underline">3 nights charter</Link>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Cabin charter questions</h2>
            <div className="mt-5 space-y-3">
              {faq.map((f) => (
                <details key={f.q} className="group rounded-xl border border-sea-100 bg-white p-4">
                  <summary className="cursor-pointer font-bold text-sea-900">{f.q}</summary>
                  <p className="mt-2 text-slate-700">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
        <aside className="space-y-6">
          <SidebarSearch />
          <div className="lg:sticky lg:top-24">
            <BrokerCard />
          </div>
        </aside>
      </div>
    </>
  );
}
