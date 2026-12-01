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

/** Curated lists. Boats are picked from their cabin layout and deck features; edit the slugs here to add or remove one. */
export const collections: Collection[] = [
  {
    slug: "large-capacity",
    title: "Large Capacity Boats",
    h1: "Large Capacity Gulets & Yachts for Groups",
    seoTitle: "Large Gulets for Groups: 8+ Cabins, 16+ Guests",
    description: "Private gulets and motor sailers with 8 or more cabins for 16 guests and up. Ideal for big families, friends and company trips on a blue cruise.",
    criteria: "8 or more cabins, room for 16 guests or more",
    boats: [
      "love-boat", "boreas", "tersane-8", "elara-1", "king-of-the-sea", "nevra-queen", "cataleya", "tajna-mora",
      "queen-of-salmakis", "lycian-queen", "gumus-1", "oguzbey", "vesta-1-sevil", "sun-world-8", "queen-of-rtt", "ada-deniz",
      "athena", "parss", "fortuna", "kaya-guneri-3", "kaptan-mehmet-bugra", "romanca",
    ],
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
      "derya-deniz", "optimist", "blu-dream", "maya", "eagle-eyes", "simay-s", "simay-f", "compass", "floki",
    ],
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const collectionHref = (c: Collection) => `/collections/${c.slug}`;
export const collectionYachts = (c: Collection): Yacht[] => {
  const order = new Map(yachts.map((y, i) => [y.slug, i])); // keep the site's luxury order
  return c.boats.map((s) => yachts.find((y) => y.slug === s)).filter((y): y is Yacht => Boolean(y)).sort((a, b) => order.get(a.slug)! - order.get(b.slug)!);
};
