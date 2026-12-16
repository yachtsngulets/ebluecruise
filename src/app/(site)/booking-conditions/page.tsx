import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Booking Conditions for Yacht and Cabin Charters",
  description:
    "Booking, payment and cancellation conditions for private yacht charters and cabin charters booked with ebluecruise.com: deposits, balance, what is included and cancellation fees.",
  alternates: { canonical: "/booking-conditions" },
};

const body = `
These conditions apply to bookings made through **${site.name}**, operated by ${site.legal.company} together with its travel agency ${site.legal.agency} (TÜRSAB licence No. ${site.legal.licence}). Please read them before you confirm a booking.

## 1. Private yacht charters

A private charter is the rental of a whole yacht with its captain and crew for your group. Every private charter is confirmed with a **charter contract signed by both sides**. The contract states the yacht, dates, ports, price, what is included and the payment plan. If anything in the contract differs from this page, the contract applies.

### Payment in Turkey

- **Deposit.** After the contract is signed, a deposit of **30% to 50%** of the charter fee is paid. The exact rate depends on the yacht and is written in your contract.
- **Balance.** The rest of the charter fee is paid **in cash** at embarkation. If you prefer to pay the balance **by bank transfer**, VAT is added and the amount is sent **one month before** the charter.
- **Special requests.** If you need different payment terms, tell your broker before you sign. We will check what the yacht owner can accept.

### Payment in Greece

- **First payment.** **50% of the charter fee plus VAT**, paid after the contract is signed.
- **Balance.** **50% of the charter fee plus VAT**, paid **one month before** the charter.

### Fuel, port fees and APA

What the charter fee covers depends on the country and the yacht. Please check this line in your offer.

- **Gulets and motor sailers in Turkey.** On most yachts cruising fuel and port fees are included in the price. Marina entry in Göcek is extra on many boats.
- **Some luxury yachts and motor yachts, and all bareboats and catamarans.** Every running cost, including cruising fuel and port fees, is extra and paid from the APA. Each boat page shows which applies.
- **Greece.** All running costs are extra and paid from the APA.
- **Croatia.** In Croatia every running cost is extra, and each boat has its own list of charges; your offer shows them.

The APA is an advance amount you pay to the captain for these costs. The captain keeps a record of every expense and gives you the account at the end of the charter. Read more on our page [What is APA?](/what-is-apa)

### Usually included and not included

When fuel and port fees are included in the price, the list usually looks like this. Your offer shows the exact list for your yacht.

**Included:** cruising fuel, crew service, transit log fees in Turkey, port fees in Turkey, daily cabin cleaning.

**Not included:** food and drinks, fuel for motorised water sports, jet ski use, alcoholic drinks (you may bring your own), private marina fees if you ask for them, airport transfers, crew tips.

### Route and cancellation

- **Route.** The captain plans the route with you. For the safety and comfort of guests, the captain may change it because of weather, sea conditions or port regulations.
- **Cancellation.** Cancellation fees for private charters follow the terms in your charter contract.

## 2. Cabin charters in Turkey

On a cabin charter you book one or more cabins on a gulet sailing a fixed route with other guests.

### Included

- 7 breakfasts, 6 lunches, 6 afternoon snacks and 6 dinners on a weekly cruise.
- Unlimited drinking water. If possible, bring your own bottle for refilling.
- Coffee and tea at breakfast and snack times. At other times a surcharge applies.
- Crew service.
- Diesel and gasoline.
- Clean bed linen and bath towels. They are not changed during the cruise, and beach towels are not provided.
- Use of the equipment on board, such as fins, snorkels, fishing tackle and water toys.
- Yacht insurance. We advise every guest to take out personal travel insurance.
- VAT.

### Not included

- The last dinner.
- Alcoholic drinks and soft drinks, which can be bought from the bar on board.
- Optional land excursions and entrance fees to historical sites and museums.
- Port charges of €50 per person, paid at booking. They cover charter and berth taxes, harbour procedures, shipping agency formalities, water and shore power.
- Airport transfers.
- Crew gratuity, 10% of the cruise price, payable in cash at disembarkation.

### Payment

The booking is confirmed with a **30% deposit**, paid within **7 days** of the booking date. The balance must be paid in full at least **30 days before departure**. If a payment is not received on time, the booking is cancelled under the cancellation terms below.

### Cancellation

- 60 days or more before departure: 25% of the deposit is charged.
- 59 to 45 days before departure: 50% of the deposit is charged.
- 45 to 30 days before departure: the whole deposit is non-refundable.
- Less than 30 days before departure: the whole cruise price is non-refundable.

### Good to know

- Each cabin has a private WC and shower and air conditioning.
- Air conditioning is centrally controlled and runs for up to 6 hours a day, at times set by the captain. Port authorities do not allow it while the boat is in port.
- Children under 10 years old and pets are not accepted.
- Land excursions and bar bills are paid in cash only. Cards are not accepted on board.
- The boats shown in photos are sample boats. Cruises run on air-conditioned wooden gulets of 20 to 35 metres, with 6 to 10 cabins and 12 to 20 guests.
- We may change the boat or the route because of operational reasons, sea traffic, sea or weather conditions, to keep guests safe and comfortable.

## 3. Cabin charters in Greece

Cabin cruises in Greece follow the same principles. The exact inclusions, port charges and payment dates are shown on each route page and confirmed in your booking confirmation.

## 4. Travel documents and insurance

Guests are responsible for valid passports, visas and any entry requirements, including for cruises that cross between Turkey and Greece. We strongly recommend travel insurance that covers cancellation and medical costs.

## 5. Contact

Questions about these conditions? Write to [${site.email}](mailto:${site.email}) or call ${site.phone}.
`;

export default function BookingConditionsPage() {
  return (
    <LegalPage
      title="Booking Conditions"
      subtitle="Payment, cancellation and what is included for private yacht charters and cabin charters."
      href="/booking-conditions"
      body={body}
    />
  );
}
