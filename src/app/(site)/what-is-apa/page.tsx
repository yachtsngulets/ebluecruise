import { qaSchema } from "@/components/QuestionAnswers";
import type { Metadata } from "next";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "What Is APA on a Yacht Charter? Advance Payment Explained",
  description:
    "APA is the advance payment for running costs on a private yacht charter: fuel, port and marina fees, food and drinks. How much it is, who manages it and what happens to the balance.",
  alternates: { canonical: "/what-is-apa" },
};

const howCalculated = { q: "What is APA in a yacht charter and how is it calculated?", a: "APA is an advance payment for the running costs of your charter, such as fuel, port fees, food and drinks. It is usually calculated as 25% to 30% of the charter fee, and can be higher on large motor yachts. The captain keeps an account and refunds what is not spent. Compare boats on our [gulet charter](/gulet-charter) page." };

const faq = [
  {
    q: "What does APA mean on a yacht charter?",
    a: "APA is an advance payment for the running costs of your charter, such as fuel, port and marina fees, food and drinks. It is paid on top of the charter fee and the captain spends it on your behalf during the cruise.",
  },
  {
    q: "How much is the APA?",
    a: "It is usually 25% to 30% of the charter fee. On large motor yachts, or for long cruising days, it can be higher. Your offer states the amount for your yacht.",
  },
  {
    q: "What happens if we do not spend the whole APA?",
    a: "The captain gives you a full account at the end of the charter and refunds the unused amount. If the costs were higher than the APA, you pay the difference before you leave the yacht.",
  },
  {
    q: "Do all yachts charge APA?",
    a: "No. In Turkey most gulets include cruising fuel and port fees in the price, and the APA covers only extras such as food and drinks. Marina entry in Göcek is extra on many boats. Some luxury yachts and motor yachts, all bareboats and catamarans, and charters in Greece run every cost through the APA; each boat page shows which applies.",
  },
];

const body = `
When you charter a whole yacht, the price you pay is the **charter fee**: the yacht, its captain and crew. The costs of using the yacht during your week come on top. To cover them, you pay the captain an advance amount before the cruise starts. This amount is called the **APA** (advance payment).

## ${howCalculated.q}

${howCalculated.a}

## How much is the APA?

The APA is usually **25% to 30% of the charter fee**. For large motor yachts or a route with long cruising days it can be higher, because fuel use depends on the yacht and the distance. Your offer shows the APA for the yacht you choose.

## What does the APA pay for?

Everything that the charter fee does not include, for example:

- Fuel for cruising and for the generator
- Food and drinks, if they are not in a separate package
- Port fees, mooring fees and private marina fees
- Taxes, permits and any visa or entry fees on your route
- Other costs you ask for during the cruise

## Who manages it?

The **captain** keeps the APA and records every expense during the charter, with receipts where possible. You can ask to see the account at any time.

## What happens at the end?

On the last day the captain gives you the full account.

- **If you spent less than the APA**, the difference is refunded to you.
- **If you spent more**, you pay the difference before you leave the yacht.

## When do you pay APA?

It depends on the country and the yacht.

- **Gulets and motor sailers in Turkey.** Most include cruising fuel and port fees in the price. On those yachts the APA covers only extras such as food and drinks. Marina entry in Göcek is extra on many boats.
- **Some luxury yachts and motor yachts, and all bareboats and catamarans.** All running costs, cruising fuel included, are extra and paid from the APA. Each boat page shows which applies.
- **Greece.** All running costs are extra and paid from the APA.
- **Croatia.** In Croatia every running cost is extra, and each boat has its own list of charges; your offer shows them.

See our [booking conditions](/booking-conditions) for the payment plan in each country, or [ask us](/get-a-quote) for the exact APA of the yacht you like.

## Frequently asked questions

${faq.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;

export default function WhatIsApaPage() {
  return (
    <>
      <FaqJsonLd faq={[...qaSchema([howCalculated]), ...faq]} />
      <LegalPage
        title="What Is APA?"
        subtitle="The advance payment for fuel, port fees, food and drinks on a private yacht charter, and how it is settled at the end of your cruise."
        href="/what-is-apa"
        body={body}
        updated={false}
      />
    </>
  );
}
