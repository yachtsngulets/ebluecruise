import { cabinFrom } from "@/lib/cabin-cruises";
import { euro } from "@/lib/prices";
import type { Metadata } from "next";
import Link from "next/link";
import { BrokerCard } from "@/components/BrokerCard";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Blue Cruise FAQ: Gulet Charter Questions Answered",
  description:
    "Answers to the most common blue cruise questions: prices, best time to go, what is included, food on board, routes, cabin charters, payments and what to pack.",
  alternates: { canonical: "/faq" },
};

const groups: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Planning your blue cruise",
    items: [
      { q: "What is a blue cruise?", a: "A blue cruise is a holiday on a traditional wooden gulet or a yacht with a captain and crew. You sail a short distance each day, swim in quiet bays, eat fresh food on board and visit small harbours and ancient sites along the coast." },
      { q: "When is the best time for a blue cruise in Turkey?", a: "The season runs from April to November. June and September offer warm water and fewer boats, July and August are the warmest and busiest months, and May and October are ideal for short, quiet cruises." },
      { q: "Where does a blue cruise start?", a: "In Turkey the main ports are Bodrum, Marmaris, Göcek and Fethiye. In Greece cruises start from Kos, Rhodes and Corfu, and in Croatia from Split and Dubrovnik." },
      { q: "How long is a typical cruise?", a: "Most private charters are 7 nights, Saturday to Saturday. In spring and autumn many yachts also accept 3 to 5 night charters. Cabin charters run for 3, 6 or 7 nights on fixed dates." },
      { q: "Can we choose our own route?", a: "On a private charter, yes. The captain shapes the route around your wishes and the weather. Cabin charters follow a fixed weekly route." },
    ],
  },
  {
    title: "Prices and payment",
    items: [
      { q: "How much does a blue cruise cost?", a: `A cabin on a shared gulet starts at about ${euro(cabinFrom(3))} per person for 3 nights and ${euro(cabinFrom(6))} per person for 6 nights in Turkey. A private gulet for a group usually costs from €5,000 to over €50,000 a week, depending on the size of the boat and the month.` },
      { q: "What is included in a gulet charter?", a: "A private charter includes the boat, captain and crew. On most gulets in Turkey cruising fuel and port fees are included too. On motor yachts, bareboats, catamarans and some larger gulets, and on every yacht in Greece and Croatia, fuel and port fees are extra and paid from an APA. Food and drinks are added as a package or paid on board. A cabin charter in Turkey includes full board." },
      { q: "What is not included?", a: "Usually drinks, port and marina fees outside the base port, transfers, and tips for the crew. Some yachts also charge for extra cruising beyond the standard programme. Your offer lists every item clearly." },
      { q: "How do I book and pay?", a: "A deposit confirms the booking and the balance follows as written in your contract. For cabin charters you pay a 30% deposit within 7 days and the balance 30 days before departure." },
      { q: "Should we tip the crew?", a: "Tipping is not obligatory, but it is customary when you are happy with the service. Guests often leave around 5 to 10% of the charter price for the whole crew at the end of the week." },
    ],
  },
  {
    title: "Life on board",
    items: [
      { q: "What is the food like on board?", a: "The chef cooks fresh, local food every day: breakfast, lunch and dinner, with fish, meze, salads and grilled dishes. On a private charter you fill in a preference list before the cruise, so diets and allergies are taken care of." },
      { q: "Is a gulet suitable for children?", a: "Yes, private gulets are very popular with families. Ask for a yacht with safety nets and children's life jackets. Turkish cabin cruises do not accept children under 10." },
      { q: "Do the cabins have air conditioning?", a: "Most modern gulets have air conditioning in the cabins. It usually runs when the generator is on, for example in the evening and at night. We show this for every boat." },
      { q: "What should I pack?", a: "Light clothes, swimwear, a hat, sunscreen, a light jacket for the evening and soft shoes or bare feet on deck. A soft bag is easier to store than a hard suitcase. Bed linen and towels are provided." },
      { q: "Do I need a skipper licence?", a: "No. Gulets and crewed yachts come with a professional captain and crew. A licence is only needed for bareboat charters, where you sail the boat yourself." },
    ],
  },
];

const all = groups.flatMap((g) => g.items);

export default function FaqPage() {
  return (
    <>
      <FaqJsonLd faq={all} />
      <PageHero
        title="Blue Cruise FAQ"
        subtitle="Quick answers to the questions our guests ask most. If yours is not here, just ask your broker."
        crumbs={[{ label: "FAQ", href: "/faq" }]}
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-[1fr_340px]">
        <div className="space-y-12">
          {groups.map((g) => (
            <section key={g.title}>
              <h2 className="font-display text-3xl font-bold text-sea-900">{g.title}</h2>
              <div className="mt-6 space-y-3">
                {g.items.map((f) => (
                  <details key={f.q} className="group rounded-xl border border-sea-100 bg-white p-5">
                    <summary className="cursor-pointer list-none font-bold text-sea-900 group-open:text-coral-500">{f.q}</summary>
                    <p className="mt-3 text-slate-700">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <p className="text-slate-700">
            New to chartering? Read <Link href="/how-to-charter" className="font-semibold text-sea-700 underline">how to charter</Link>, browse
            the <Link href="/cabin-charter" className="font-semibold text-sea-700 underline">cabin charters</Link> or{" "}
            <Link href="/get-a-quote" className="font-semibold text-sea-700 underline">ask for a quote</Link>.
          </p>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <BrokerCard />
          <NewsletterBox source="faq" />
        </aside>
      </div>
    </>
  );
}
