import { yachts, type Yacht } from "@/lib/content";

export type Collection = {
  slug: string;
  title: string;
  h1: string;
  seoTitle: string;
  description: string;
  criteria: string;
  boats: string[]; // yacht slugs, checked against each boat's layout and deck features
};

/** Cabin count, using the lower bound of a range label such as "9–12". */
const cabinCount = (y: Yacht) => y.cabins ?? (parseInt(y.cabinsLabel, 10) || 0);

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
      "libra", "oriy", "love-story", "acapella", "lycian-dream", "diva-deniz", "aegean-schatz",
    ],
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const collectionHref = (c: Collection) => `/collections/${c.slug}`;
export const collectionYachts = (c: Collection): Yacht[] => {
  const order = new Map(yachts.map((y, i) => [y.slug, i])); // keep the site's luxury order
  return c.boats.map((s) => yachts.find((y) => y.slug === s)).filter((y): y is Yacht => Boolean(y)).sort((a, b) => order.get(a.slug)! - order.get(b.slug)!);
};
