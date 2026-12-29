import { InlineLinks } from "@/components/InlineLinks";
import { qaSchema } from "@/components/QuestionAnswers";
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

/** hub: a short pointer to the page that owns the question; shown here but left out of this page's FAQPage. */
const groups: { title: string; items: { q: string; a: string; hub?: boolean }[] }[] = [
  {
    title: "Planning your blue cruise",
    items: [
      { q: "What is a blue cruise?", a: "A holiday on a traditional wooden gulet with a captain and crew, sailing from bay to bay for usually a week. Read our guide to [what a blue cruise is](/what-is-a-blue-cruise).", hub: true },
      { q: "When is the best time for a blue cruise in Turkey?", a: "May, June, September and October bring warm water and quieter bays. See [when to go in Turkey](/places-to-visit/turkey).", hub: true },
      { q: "Where does a blue cruise start?", a: "Mainly in Bodrum, Marmaris, Göcek and Fethiye in Turkey, Kos, Rhodes and Corfu in Greece, and Split and Dubrovnik in Croatia. Start planning on our [blue cruise](/) page.", hub: true },
      { q: "How long is a typical cruise?", a: "Most private charters are 7 nights, Saturday to Saturday. In spring and autumn many yachts also accept 3 to 5 night charters, and in July and August some boats accept them on request, especially for last-minute dates. Cabin charters run for 3, 6 or 7 nights on fixed dates." },
      { q: "Do you work with travel agents?", a: "Yes, we work with travel agents as well as with guests who book directly. Agents can send us their clients' dates, group size and wishes, and we reply with the boats that are available. We also take referral enquiries from agents and partners abroad, and handle their clients' plans directly. Travel agents are welcome; [send us a request](/get-a-quote)." },
      { q: "Can we choose our own route?", a: "On a private charter, yes. The captain shapes the route around your wishes and the weather. Cabin charters follow a fixed weekly route." },
    ],
  },
  {
    title: "Prices and payment",
    items: [
      { q: "How much does a blue cruise cost?", a: "It depends on the boat, the season and whether you book a cabin or the whole gulet. Our [blue cruise](/) page shows current cabin and private prices.", hub: true },
      { q: "What is included in a gulet charter?", a: "The boat, captain and crew, and on most gulets in Turkey also fuel and port fees; some luxury and motor yachts and all bareboats and catamarans pay these from an APA, and Göcek marina entry is extra on many boats. VAT depends on the boat and the contract, so ask your broker: the quote shows it. See [what a gulet charter price includes](/gulet-charter).", hub: true },
      { q: "What is not included?", a: "Usually drinks, port and marina fees outside the base port, transfers, and tips for the crew. Some yachts also charge for extra cruising beyond the standard programme. On our cruises in Turkey you are welcome to bring your own alcoholic drinks on board, with no corkage fee. Your offer lists every item clearly." },
      { q: "How do I book and pay for a private gulet charter?", a: "A deposit confirms your private gulet and the balance follows as written in your charter contract. We send the contract with your offer. Cabin charters have their own payment terms on the [cabin charter](/cabin-charter) page." },
      { q: "Should we tip the crew?", a: "Tipping is not obligatory, but it is customary when you are happy with the service. Guests often leave around 5 to 10% of the charter price for the whole crew at the end of the week." },
    ],
  },
  {
    title: "Life on board",
    items: [
      { q: "What is the food like on board?", a: "The chef cooks fresh, local food every day: breakfast, lunch and dinner, with fish, meze, salads and grilled dishes. On a private charter you fill in a preference list before the cruise, so diets and allergies are taken care of." },
      { q: "Is a gulet suitable for children?", a: "Yes, private gulets are very popular with families. Ask for a yacht with safety nets and children's life jackets. Turkish cabin cruises do not accept children under 10." },
      { q: "Do the cabins have air conditioning?", a: "Most modern gulets have air conditioning in the cabins. It usually runs when the generator is on, for example in the evening and at night. We show this for every boat." },
      { q: "Is a jet ski included on a gulet charter?", a: "Not usually. Only some boats carry a jet ski, and on most of them using it costs extra. On a few high-end yachts the jet ski is free to use and you pay only its fuel, in cash to the captain at the end of the trip. Each boat page lists its water toys." },
      { q: "What should I pack?", a: "Light clothes, swimwear, a hat, sunscreen, a light jacket for the evening and soft shoes or bare feet on deck. A soft bag is easier to store than a hard suitcase. Bed linen and towels are provided." },
      { q: "Do I need a skipper licence?", a: "No, gulets and crewed yachts come with a professional captain. Read [how to charter](/how-to-charter) for the details.", hub: true },
    ],
  },
];

const all = qaSchema(groups.flatMap((g) => g.items).filter((x) => !x.hub));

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
                    <p className="mt-3 text-slate-700"><InlineLinks text={f.a} className="font-semibold text-sea-700 underline" /></p>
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
