import type { Metadata } from "next";
import Link from "next/link";
import { Quote, Star } from "lucide-react";
import { NewsletterBrokerRow } from "@/components/NewsletterBrokerRow";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Testimonials: Blue Cruise Reviews from Our Guests",
  description:
    "Real reviews from guests who sailed with us on gulets and yachts in Turkey and Croatia: crew, food, cabins and how the week felt. Mirya Yachting, the company behind eBlueCruise, is rated 4.8 on Google.",
  alternates: { canonical: "/testimonials" },
};

import { GOOGLE_REVIEW_URL, GOOGLE_URL, reviews } from "@/lib/testimonials";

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
          rel="nofollow noopener noreferrer"
          className="mx-auto flex max-w-md items-center justify-center gap-4 rounded-2xl border border-sea-100 bg-white p-5 shadow-sm hover:border-sea-300"
        >
          <span className="font-display text-4xl font-bold text-sea-900">4.8</span>
          <span>
            <span className="flex text-sun-500">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </span>
            <span className="text-sm text-slate-600">4.8 on Google, reviews of Mirya Yachting, the company behind eBlueCruise · read all reviews →</span>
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
        <p className="mt-4 text-center text-slate-700">
          Sailed with us? <Link href="/reviews/new" className="font-semibold text-sea-700 underline">Leave a review</Link> or{" "}
          <a href={GOOGLE_REVIEW_URL} target="_blank" rel="nofollow noopener" className="font-semibold text-sea-700 underline">leave a Google review</a>.
        </p>
        <NewsletterBrokerRow source="testimonials" className="mt-8" />
      </div>
    </>
  );
}
