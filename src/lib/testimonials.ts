/** Guest reviews shown on /testimonials and on the boat pages of the boats they name. */
/** Opens the Google review form of Mirya Yachting, the company behind eBlueCruise. */
export const GOOGLE_REVIEW_URL = "https://g.page/r/CYSR4k946FhpEBM/review";

export const GOOGLE_URL = "https://maps.google.com/?cid=7591072775366939012";

/** Mirya Yachting's Google rating as shown on Google Maps; checked by hand, update when it changes. */
export const GOOGLE_RATING = { score: "4.8", count: 39, checked: "2026-12-21" };

export type Review = { text: string; name: string; from?: string; boat: string; slug?: string; country: string };

// Verbatim from guest messages published on miryaguletcharter.com/gulet-tour-reviews and Google.
export const reviews: Review[] = [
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

/** Reviews of one boat that is listed on the site. */
export const reviewsFor = (slug: string) => reviews.filter((r) => r.slug === slug);

/**
 * Feedback a boat's own team passed on to us. These are not our guests: keep them out of `reviews`, the testimonials page,
 * the Google rating and the review schema. Quotes are word for word; cuts are marked with […].
 */
export type BoatFeedback = { year: number; quotes: { text: string; date: string }[] };

const boatFeedback: Record<string, BoatFeedback> = {
  "tajna-mora": {
    year: 2026,
    quotes: [
      { text: "[…] The total commitment of everybody onboard was something that is hard to find these days. In addition the quality of the food (in my opinion) was up to par with a lot of top restaurants I know […]", date: "June 2026" },
      { text: "We had a fabulous time!! We loved Tajna Mora, she was the dream boat for us!", date: "August 2026" },
    ],
  },
};

export const boatFeedbackFor = (slug: string): BoatFeedback | undefined => boatFeedback[slug];
