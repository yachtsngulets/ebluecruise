import Link from "next/link";
import { Quote, Star } from "lucide-react";
import { GOOGLE_RATING, GOOGLE_URL, reviews, type Review } from "@/lib/testimonials";

/**
 * Homepage guest reviews: three real quotes as cards (grid from sm, swipe row on phones).
 * The picks are the reviews that the Mirya Yachting homepage does not show, so the two sites
 * don't carry the same block. No Review/AggregateRating schema here: Google ignores
 * self-serving reviews on the company's own site.
 */
const HOME_PICKS = ["V.B.", "C.B.", "Guest"];

const picks: Review[] = HOME_PICKS.map((n) => reviews.find((r) => r.name === n)).filter((r): r is Review => Boolean(r));

export function HomeReviews() {
  if (picks.length === 0) return null;
  return (
    <section className="bg-white py-16" aria-labelledby="home-reviews-title">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-sea-500">In Our Guests’ Words</p>
          <h2 id="home-reviews-title" className="mt-2 font-display text-3xl font-bold text-sea-900 sm:text-4xl">
            What Guests Say After a Week on Board
          </h2>
        </div>

        <a
          href={GOOGLE_URL}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="mx-auto mb-10 flex max-w-md items-center justify-center gap-4 rounded-2xl border border-sea-100 bg-cream-50 px-5 py-4 hover:border-sea-500"
        >
          <span className="font-display text-3xl font-bold text-sea-900">4.8</span>
          <span>
            <span className="flex text-sun-400" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </span>
            <span className="text-sm text-slate-600">on Google from {GOOGLE_RATING.count} reviews of Mirya Yachting, the company behind eBlueCruise</span>
          </span>
        </a>

        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0">
          {picks.map((r) => (
            <li
              key={r.text}
              className="flex w-[85%] shrink-0 snap-center flex-col rounded-2xl border border-sea-100 bg-white p-6 shadow-sm sm:w-auto"
            >
              <Quote className="h-6 w-6 text-sea-500" aria-hidden="true" />
              <p className="mt-3 flex-1 text-slate-700">“{r.text}”</p>
              <p className="mt-5 font-bold text-sea-900">{r.name}</p>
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

        <div className="mt-8 text-center">
          <Link href="/testimonials" className="font-semibold text-sea-700 hover:underline">
            Read all guest reviews →
          </Link>
        </div>
      </div>
    </section>
  );
}
