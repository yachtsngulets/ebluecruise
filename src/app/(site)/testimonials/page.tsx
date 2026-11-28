import type { Metadata } from "next";
import Link from "next/link";
import { Quote, Star } from "lucide-react";
import { NewsletterBrokerRow } from "@/components/NewsletterBrokerRow";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Testimonials: Blue Cruise Reviews from Our Guests",
  description:
    "Real reviews from guests who sailed with us on gulets and yachts in Turkey and Croatia: crew, food, cabins and how the week felt. Rated 4.8 on Google.",
  alternates: { canonical: "/testimonials" },
};

const GOOGLE_URL = "https://maps.google.com/?cid=7591072775366939012";

type Review = { text: string; name: string; from?: string; boat: string; slug?: string; country: string };

// Verbatim from guest messages published on miryaguletcharter.com/gulet-tour-reviews and Google.
const reviews: Review[] = [
  { text: "Our Bella Mare gulet experience was truly memorable. The boat was charming, spotless, and very comfortable. The crew went out of their way to be friendly and helpful.", name: "Mrs. Galina", from: "Russia", boat: "Bella Mare", slug: "bella-mare", country: "Turkey" },
  { text: "We had a great experience overall. The gulet was amazing, the crew incredibly nice and willing, and the food great. Cruising Turkey is unique. We loved our first visit and the trip with Prenses Bugce.", name: "Guest", boat: "Prenses Bugce", slug: "prenses-bugce", country: "Turkey" },
  { text: "The 4* gulet was overall excellent, food was wonderful. The change of sheets during the week was very pleasing. The crew was excellent and responsible in large measure for the enjoyment we experienced.", name: "A.H.", from: "Australia", boat: "Kaptan Mehmet Bugra", slug: "kaptan-mehmet-bugra", country: "Turkey" },
  { text: "We have had the most wonderful week on The Queen of Karia. The crew have been brilliant and the food excellent. All in all a very successful holiday and we are sad to leave the boat.", name: "Victoria", from: "UK", boat: "Queen of Karia", country: "Turkey" },
  { text: "The boat was very comfortable, but even more important the crew were pleasant and professional. Thank you for the jet ski — water toys make a big difference when you travel with children!", name: "V.B.", from: "Italy", boat: "Kaptan Mehmet Bugra", slug: "kaptan-mehmet-bugra", country: "Turkey" },
  { text: "We absolutely loved our trip! The boat was fantastic, the crew were so lovely and we loved Croatia. It couldn't have been a nicer holiday. We are hoping to book again next year.", name: "K.W.", from: "Australia", boat: "Blue Eyes", country: "Croatia" },
  { text: "The boat is stunning and exceeded our expectations, the crew are lovely and the itinerary is perfect! What more could we ask?! Thank you for setting everything up.", name: "Ian", from: "UK", boat: "Carpe Diem 7", country: "Croatia" },
  { text: "Everything is perfect, also the captain and the crew are very nice and professional… the boat is very beautiful and in perfect condition.", name: "C.B.", from: "Germany", boat: "Angelica", country: "Croatia" },
  { text: "We had an amazing gulet vacation with Mirya Yachting this year! Thank you so much, Broker Baris, for your professional service and kind support. We'll definitely book another yacht again in 2026!", name: "Özgür Ö.", from: "Google review", boat: "Gulet charter", country: "Turkey" },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Guest Reviews of Our Blue Cruises"
        subtitle="What guests say after a week on board: the crew, the food, the cabins and the bays. These are their own words."
        crumbs={[{ label: "Testimonials", href: "/testimonials" }]}
      />
      <div className="mx-auto max-w-6xl px-4 py-14">
        <a
          href={GOOGLE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto flex max-w-md items-center justify-center gap-4 rounded-2xl border border-sea-100 bg-white p-5 shadow-sm hover:border-sea-300"
        >
          <span className="font-display text-4xl font-bold text-sea-900">4.8</span>
          <span>
            <span className="flex text-sun-500">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </span>
            <span className="text-sm text-slate-600">Rated on Google · read all reviews →</span>
          </span>
        </a>

        <ul className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {reviews.map((r) => (
            <li key={r.text} className="mb-6 break-inside-avoid rounded-2xl border border-sea-100 bg-white p-6">
              <Quote className="h-6 w-6 text-coral-500" />
              <p className="mt-3 text-slate-700">“{r.text}”</p>
              <p className="mt-4 font-bold text-sea-900">{r.name}</p>
              <p className="text-sm text-slate-500">
                {[r.from, r.country].filter(Boolean).join(" · ")} ·{" "}
                {r.slug ? (
                  <Link href={`/all-boats/${r.slug}`} className="text-sea-700 underline">
                    {r.boat}
                  </Link>
                ) : (
                  r.boat
                )}
              </p>
            </li>
          ))}
        </ul>
        <NewsletterBrokerRow source="testimonials" className="mt-8" />
      </div>
    </>
  );
}
