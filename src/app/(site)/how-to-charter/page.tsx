import type { Metadata } from "next";
import Link from "next/link";
import { Anchor, ClipboardList, FileSignature, Headset, MessageCircle, Ship, Wallet } from "lucide-react";
import { BrokerCard } from "@/components/BrokerCard";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "How to Charter a Gulet: 7 Steps to Your Blue Cruise",
  description:
    "How booking a blue cruise works with us, step by step: first contact, choosing the yacht, the charter contract, preference lists, final payment, boarding and support during your cruise.",
  alternates: { canonical: "/how-to-charter" },
};

const steps = [
  {
    icon: MessageCircle,
    title: "Initial contact",
    text: "Tell us your dates, the number of guests, your preferred region and your budget, by form, email or WhatsApp. We reply within 24 hours with a short list of yachts that really fit, and answer every question along the way.",
  },
  {
    icon: Ship,
    title: "Yacht selection and contract",
    text: "Once you have chosen your yacht, we prepare a written charter contract with the dates, price, inclusions and payment plan. A deposit confirms the booking and the yacht is reserved for you.",
  },
  {
    icon: ClipboardList,
    title: "Guest preference lists",
    text: "About 4 to 6 weeks before departure we send you a preference list: food and drinks, allergies and diets, special occasions and the places you would like to see. The captain and chef use it to prepare your week.",
  },
  {
    icon: Wallet,
    title: "Itinerary and final payment",
    text: "We agree a sample route with the captain, based on your wishes and the season. The balance is paid as set in your contract, in many cases in cash at embarkation. Everything is listed clearly, with no surprises.",
  },
  {
    icon: Anchor,
    title: "Preparation and welcome aboard",
    text: "We arrange transfers if you need them and share the marina details and boarding time. On the day, the captain and crew welcome you on board, show you your cabins and talk you through the plan.",
  },
  {
    icon: Headset,
    title: "Support during your cruise",
    text: "Your broker stays reachable 24/7 while you are at sea. If anything comes up, from a change of plan to a special request, one message is enough.",
  },
  {
    icon: FileSignature,
    title: "Disembarkation and farewell",
    text: "On the last morning you enjoy breakfast on board and leave the yacht at the agreed time. We are happy to hear your feedback and help you plan the next trip.",
  },
];

const faq = [
  { q: "How far in advance should I book a gulet charter?", a: "For July and August, 6 to 12 months ahead gives you the widest choice of yachts. For May, June, September and October, 2 to 4 months is usually enough. Last minute options exist, but the choice is smaller." },
  { q: "How do I pay for a yacht charter?", a: "A deposit confirms the booking and the balance follows as written in your contract. Depending on the yacht, the balance is paid by bank transfer before the cruise or in cash at embarkation." },
  { q: "Do I need a skipper licence?", a: "No. Gulets and crewed yachts come with a professional captain and crew. A licence is only needed for bareboat charters, where you sail the boat yourself." },
];

export default function HowToCharterPage() {
  return (
    <>
      <FaqJsonLd faq={faq} />
      <PageHero
        title="How to Charter a Gulet with Us"
        subtitle="Booking a blue cruise is simple when one person handles it from start to finish. Here is what happens, step by step."
        crumbs={[{ label: "How to Charter", href: "/how-to-charter" }]}
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-[1fr_340px]">
        <div className="space-y-14">
          <ol className="relative space-y-8 border-l-2 border-sea-100 pl-8">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="absolute -left-[3.05rem] flex h-10 w-10 items-center justify-center rounded-full bg-sea-900 text-white">
                  <s.icon className="h-5 w-5" />
                </span>
                <p className="text-xs font-bold uppercase tracking-wide text-coral-500">Step {i + 1}</p>
                <h2 className="font-display text-2xl font-bold text-sea-900">{s.title}</h2>
                <p className="mt-2 text-slate-700">{s.text}</p>
              </li>
            ))}
          </ol>

          <section className="grid gap-4 sm:grid-cols-2">
            <Link href="/get-a-quote" className="rounded-2xl bg-sea-900 p-6 text-white hover:bg-sea-800">
              <p className="font-display text-xl font-bold">Private yacht charter</p>
              <p className="mt-2 text-sm text-white/80">The whole boat for your group, your dates and your route.</p>
              <p className="mt-4 text-sm font-bold uppercase text-sun-400">Get a quote →</p>
            </Link>
            <Link href="/cabin-charter/book" className="rounded-2xl border border-sea-100 bg-white p-6 hover:border-sea-300">
              <p className="font-display text-xl font-bold text-sea-900">Cabin charter</p>
              <p className="mt-2 text-sm text-slate-600">Book a cabin on a fixed weekly route and share the gulet with other guests.</p>
              <p className="mt-4 text-sm font-bold uppercase text-coral-500">Book a cabin →</p>
            </Link>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Common questions</h2>
            <div className="mt-6 space-y-3">
              {faq.map((f) => (
                <details key={f.q} className="group rounded-xl border border-sea-100 bg-white p-5">
                  <summary className="cursor-pointer list-none font-bold text-sea-900 group-open:text-coral-500">{f.q}</summary>
                  <p className="mt-3 text-slate-700">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-600">
              More answers on our <Link href="/faq" className="font-semibold text-sea-700 underline">FAQ page</Link>.
            </p>
          </section>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <BrokerCard />
          <NewsletterBox source="how-to-charter" />
        </aside>
      </div>
    </>
  );
}
