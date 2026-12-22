import { yachts, type Yacht } from "@/lib/content";
import { euro, getPrice } from "@/lib/prices";

export type Collection = {
  slug: string;
  title: string;
  h1: string;
  seoTitle: string;
  description: string;
  criteria: string;
  /** Heading for the boat groups when it differs from the title. */
  groupTitle?: string;
  intro?: string[];
  /** Shows a side-by-side table of size, home port, cabins and weekly price. */
  table?: string;
  faq?: { q: string; a: string }[];
  /** false keeps it out of the "Feature" filter, when another filter already covers it. */
  filter?: boolean;
  boats: string[]; // yacht slugs, checked against each boat's layout and deck features
};

/** Cabin count, using the lower bound of a range label such as "9–12". */
const cabinCount = (y: Yacht) => y.cabins ?? (parseInt(y.cabinsLabel, 10) || 0);

const fourCabin = yachts.filter((y) => cabinCount(y) === 4 && !["bareboat", "catamaran"].includes(y.category));
const fourTr = fourCabin.filter((y) => y.country === "turkey");
const portCount = (port: string) => fourTr.filter((y) => y.port === port).length;
const fourPrices = fourTr.flatMap((y) => { const p = getPrice(y.slug); return p?.from ? [{ low: p.from, high: Math.max(p.from, ...p.rows.map((r) => r.price ?? 0)) }] : []; });
const fourLow = Math.min(...fourPrices.map((p) => p.low));
const fourHigh = Math.max(...fourPrices.map((p) => p.high));

/** Curated lists. Boats are picked from their cabin layout and deck features; edit the slugs here to add or remove one. */
export const collections: Collection[] = [
  {
    slug: "large-capacity",
    title: "Large Capacity Boats",
    h1: "Large Capacity Gulets & Yachts for Groups",
    seoTitle: "Large Gulets for Groups: 7+ Cabins",
    description: "Private gulets, motor sailers and catamarans with 7 or more cabins. Ideal for big families, friends and company trips on a blue cruise.",
    criteria: "7 or more cabins",
    boats: yachts.filter((y) => cabinCount(y) >= 7).map((y) => y.slug),
  },
  {
    slug: "jacuzzi",
    title: "Jacuzzi on Deck",
    h1: "Gulets & Yachts with a Jacuzzi on Deck",
    seoTitle: "Gulet Charter with Jacuzzi on Deck",
    description: "Private gulets and yachts with a jacuzzi on deck for your blue cruise in Turkey, Greece and Croatia.",
    criteria: "A jacuzzi on the sun deck, foredeck or flybridge",
    boats: [
      "king-of-the-sea", "queen-of-salmakis", "nevra-queen", "elara-1", "esma-sultan", "queen-of-makri", "dolce-mare", "calm-down",
      "freedom", "gul-sultan", "vesta-1-sevil", "lucky-you", "gazella", "ulucinar", "good-life", "acapella", "son-de-mar", "omnia",
      "green-ray", "navilux", "cataleya", "love-story", "rara-avis", "maia", "oriy", "ariela", "lycian-dream", "archsea",
    ],
  },
  {
    slug: "2-master-cabins",
    title: "2 Master Cabins",
    h1: "Gulets & Yachts with Two or More Master Cabins",
    seoTitle: "Gulets with 2 Master Cabins for Two Families",
    description: "Private gulets and yachts with at least two master cabins, ideal for two families or two couples who each want the best cabin.",
    criteria: "At least two master cabins or master suites",
    boats: [
      "boreas", "ugur-2005", "queen-of-salmakis", "lycian-queen", "nevra-queen", "gumus-1", "oguzbey", "berrak-su", "deep-water",
      "queen-of-makri", "la-bella-vita", "dolce-mare", "carpe-diem-v", "sema-tuana", "virtuosso", "dea-del-mare", "mehmet-ayaz",
      "optimist", "blu-dream", "maya", "eagle-eyes", "simay-s", "simay-f", "compass", "floki",
      "bella-mare", "prenses-esila", "kaptan-mehmet-bugra", "de-love",
      "mio-vento", "libra", "oriy", "love-story", "acapella", "lycian-dream", "diva-deniz", "aegean-schatz",
    ],
  },
  {
    slug: "4-cabin-gulets",
    title: "4 Cabin Gulets",
    h1: "4 Cabin Gulet Charter in Turkey",
    seoTitle: "4 Cabin Gulet Charter Turkey: Boats & Prices",
    description: "Private 4 cabin gulets and boats with crew for up to 8 or 9 guests, from Marmaris, Bodrum and Fethiye. Compare layouts and weekly prices.",
    criteria: "4 guest cabins, a private charter and its own crew",
    groupTitle: "4 cabin boats",
    filter: false,
    intro: [
      `A 4 cabin gulet is the natural size for two families or four couples: small enough to anchor in narrow bays, big enough for a full crew and a proper dining deck. We list ${fourTr.length} crewed boats with four cabins in Turkey: ${portCount("bodrum")} in Bodrum, ${portCount("fethiye")} in Fethiye and ${portCount("marmaris")} in Marmaris.`,
      "Most of them are classic wooden gulets; a few are trawlers or motor yachts with the same number of cabins. In Marmaris, start with [Mio Vento](/all-boats/mio-vento), a 26 m gulet refitted in 2025, and [Blu Dream](/all-boats/blu-dream).",
    ],
    table: "Compare 4 cabin boats and weekly prices",
    faq: [
      {
        q: "How many people can sleep on a 4 cabin gulet?",
        a: "Eight guests on almost every boat, two in each cabin. Floki and TanWay take nine. The crew have their own quarters and do not use the guest cabins.",
      },
      {
        q: "How much does it cost to charter a 4 cabin gulet in Turkey?",
        a: `The crewed 4 cabin boats we list in Turkey cost from ${euro(fourLow)} to ${euro(fourHigh)} a week for the whole boat, depending on the boat and the month. May and October are the cheapest months, July and August the most expensive. Food and drinks are extra.`,
      },
      {
        q: "Can you hire a 4 cabin gulet from Marmaris?",
        a: "Yes. Mio Vento and Blu Dream are both 4 cabin gulets for 8 guests based in Marmaris. From there you can sail to the Bozburun peninsula or east towards Göcek; see the [routes from Marmaris](/itineraries/turkey/marmaris).",
      },
      {
        q: "Do all four cabins have their own bathroom?",
        a: "On most boats yes, but not on all. On Mio Vento, for example, the two master cabins have their own bathroom and the two guest cabins share one. Check the cabin layout on the boat page, or ask us before you book.",
      },
    ],
    boats: fourCabin.map((y) => y.slug),
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const collectionHref = (c: Collection) => `/collections/${c.slug}`;
export const collectionYachts = (c: Collection): Yacht[] => {
  const order = new Map(yachts.map((y, i) => [y.slug, i])); // keep the site's luxury order
  return c.boats.map((s) => yachts.find((y) => y.slug === s)).filter((y): y is Yacht => Boolean(y)).sort((a, b) => order.get(a.slug)! - order.get(b.slug)!);
};
