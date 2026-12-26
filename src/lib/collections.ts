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
  /** Boats shown first, in this order; the rest keep the site's luxury order. */
  lead?: string[];
  boats: string[]; // yacht slugs, checked against each boat's layout and deck features
};

/** Cabin count, using the lower bound of a range label such as "9–12". */
const cabinCount = (y: Yacht) => y.cabins ?? (parseInt(y.cabinsLabel, 10) || 0);

/** Crewed boats with exactly `n` cabins, plus the counts and prices their collection page quotes. */
function sizeFacts(n: number) {
  const boats = yachts.filter((y) => cabinCount(y) === n && !["bareboat", "catamaran"].includes(y.category));
  const tr = boats.filter((y) => y.country === "turkey");
  /** Lowest and highest weekly price among the Turkish boats that pass the filter. */
  const range = (keep: (y: Yacht) => boolean = () => true) => {
    const ps = tr.filter(keep).flatMap((y) => { const p = getPrice(y.slug); return p?.from ? [p.from, ...p.rows.map((r) => r.price ?? 0)] : []; }).filter((p) => p > 0);
    return { low: euro(Math.min(...ps)), high: euro(Math.max(...ps)) };
  };
  return { boats: boats.map((y) => y.slug), tr, inPort: (port: string) => tr.filter((y) => y.port === port).length, range };
}
const isGulet = (y: Yacht) => y.category === "gulet";
const weekFrom = (slug: string) => { const p = getPrice(slug)?.from; return p ? euro(p) : "a price on request"; };

const four = sizeFacts(4);
const fourPrices = four.range();
const six = sizeFacts(6);
const sixPrices = six.range(isGulet);
const eight = sizeFacts(8);
const eightPrices = eight.range(isGulet);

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
      "mio-vento", "libra", "oriy", "love-story", "acapella", "lycian-dream", "diva-deniz", "aegean-schatz", "belleza-del-mar",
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
      `A 4 cabin gulet is the natural size for two families or four couples: small enough to anchor in narrow bays, big enough for a full crew and a proper dining deck. We list ${four.tr.length} crewed boats with four cabins in Turkey: ${four.inPort("bodrum")} in Bodrum, ${four.inPort("fethiye")} in Fethiye and ${four.inPort("marmaris")} in Marmaris.`,
      "Most of them are classic wooden gulets; a few are trawlers or motor yachts with the same number of cabins. With room for eight, a 4 cabin boat also works as a private crewed gulet for a small group of four to six adults who like a spare cabin and plenty of deck space.",
    ],
    table: "Compare 4 cabin boats and weekly prices",
    faq: [
      {
        q: "How many people can sleep on a 4 cabin gulet?",
        a: "Eight guests on almost every boat, two in each cabin. Floki and TanWay take nine. The crew have their own quarters and do not use the guest cabins.",
      },
      {
        q: "How much does it cost to charter a 4 cabin gulet in Turkey?",
        a: `The crewed 4 cabin boats we list in Turkey cost from ${fourPrices.low} to ${fourPrices.high} a week for the whole boat, depending on the boat and the month. May and October are the cheapest months, July and August the most expensive. Food and drinks are extra.`,
      },
      {
        q: "Can you hire a 4 cabin gulet from Marmaris?",
        a: "Yes. Mio Vento and Blu Dream are both 4 cabin gulets for 8 guests based in Marmaris. From there you can sail to the Bozburun peninsula or east towards Göcek; see the [routes from Marmaris](/itineraries/turkey/marmaris).",
      },
      {
        q: "Do all four cabins have their own bathroom?",
        a: "On most boats yes, but not on all. On some, the master cabins have their own bathroom and the smaller cabins share one. Check the cabin layout on the boat page, or ask us before you book.",
      },
    ],
    boats: four.boats,
  },
  {
    slug: "6-cabin-gulets",
    title: "6 Cabin Gulets",
    h1: "6 Cabin Gulet Charter in Turkey",
    seoTitle: "6 Cabin Gulet Charter Turkey: Boats & Prices",
    description: "Private 6 cabin gulets and boats with crew for up to 12 guests, from Bodrum, Marmaris and Fethiye. Compare cabin layouts and weekly prices.",
    criteria: "6 guest cabins, a private charter and its own crew",
    groupTitle: "6 cabin boats",
    filter: false,
    lead: ["bella-mare", "prenses-esila"],
    intro: [
      `Six cabins and twelve guests: this is the size to look at when two or three families, or six couples, want one boat to themselves. We list ${six.tr.length} crewed boats with six cabins in Turkey, ${six.inPort("bodrum")} of them in Bodrum and ${six.inPort("marmaris")} in Marmaris, from simple wooden gulets to large motorsailers and motor yachts.`,
      `Two gulets to start with: [Bella Mare](/all-boats/bella-mare) in Bodrum, 38 m long with a crew of six, from ${weekFrom("bella-mare")} a week, and [Prenses Esila](/all-boats/prenses-esila) in Marmaris, 32 m, built in 2019, with two triple cabins for children, from ${weekFrom("prenses-esila")} a week.`,
    ],
    table: "Compare 6 cabin boats and weekly prices",
    faq: [
      {
        q: "How many people can sleep on a 6 cabin gulet?",
        a: "Twelve guests, two in each cabin. Some boats have triple cabins, which help when children share with a parent, but the total stays at twelve. The crew sleep in their own quarters.",
      },
      {
        q: "How much does it cost to charter a 6 cabin gulet in Turkey?",
        a: `The 6 cabin gulets we list in Turkey cost from ${sixPrices.low} to ${sixPrices.high} a week for the whole boat with crew, depending on the gulet and the month. Large motorsailers and motor yachts with six cabins can cost much more. May and October are the cheapest months, July and August the most expensive, and food and drinks are extra.`,
      },
      {
        q: "Which 6 cabin gulets sail from Bodrum?",
        a: "Bella Mare is the one we suggest first: 38 m, two master and four double cabins, all with their own bathroom. For a smaller budget, look at [Bodrum Queen](/all-boats/bodrum-queen) or [Halil Aga 5](/all-boats/halil-aga-5). See where they can take you on our [routes from Bodrum](/itineraries/turkey/bodrum).",
      },
      {
        q: "Can you hire a 6 cabin gulet from Marmaris?",
        a: "Yes. Prenses Esila and [Prenses Bugce](/all-boats/prenses-bugce) are both based in Marmaris and take 12 guests in six en-suite cabins. Esila has two triple cabins, so she is the easier choice with children. Compare the [routes from Marmaris](/itineraries/turkey/marmaris) before you choose.",
      },
      {
        q: "Is a 6 cabin gulet big enough for two families?",
        a: "Yes, two families of up to six people each fit well. Look for a boat with [two master cabins](/collections/2-master-cabins), so both sets of parents get the same comfort; Bella Mare and Prenses Esila both have two.",
      },
    ],
    boats: six.boats,
  },
  {
    slug: "8-cabin-gulets",
    title: "8 Cabin Gulets",
    h1: "8 Cabin Gulet Charter in Turkey",
    seoTitle: "8 Cabin Gulet Charter Turkey: 16+ Guests",
    description: "Private 8 cabin gulets with crew for groups of 16 to 21 guests, from Marmaris, Bodrum and Fethiye. Compare cabin layouts and weekly prices.",
    criteria: "8 guest cabins, a private charter and its own crew",
    groupTitle: "8 cabin gulets",
    filter: false,
    lead: ["kaptan-mehmet-bugra", "gumus-1"],
    intro: [
      `An 8 cabin gulet keeps a group of sixteen or more on one boat, around one table, instead of splitting it over two. We list ${eight.tr.length} of them in Turkey: ${eight.inPort("bodrum")} in Bodrum, ${eight.inPort("marmaris")} in Marmaris and ${eight.inPort("fethiye")} in Fethiye, all chartered privately as fully crewed gulets with captain, cook and deckhands. They suit groups of 16 or more, and smaller groups of 10 to 14 can choose one too when they want more cabins and space.`,
      `Two to start with, both with two master, four double and two triple cabins: [Kaptan Mehmet Bugra](/all-boats/kaptan-mehmet-bugra), 34 m, for 18 guests with a crew of seven, from ${weekFrom("kaptan-mehmet-bugra")} a week, and [Gumus 1](/all-boats/gumus-1), 32.5 m, based in Marmaris with a flybridge, from ${weekFrom("gumus-1")} a week.`,
    ],
    table: "Compare 8 cabin gulets and weekly prices",
    faq: [
      {
        q: "How many people can sleep on an 8 cabin gulet?",
        a: "Sixteen guests with two in each cabin. Gulets with triple cabins take more: Kaptan Mehmet Bugra sleeps 18, [Sun World 8](/all-boats/sun-world-8) 19 and [Oguz Bey](/all-boats/oguzbey) 21.",
      },
      {
        q: "How much does it cost to charter an 8 cabin gulet in Turkey?",
        a: `The 8 cabin gulets we list in Turkey cost from ${eightPrices.low} to ${eightPrices.high} a week for the whole boat with crew, depending on the gulet and the month. Divide that by sixteen or more guests to compare it with a hotel. May and October are the cheapest months, and food and drinks are extra.`,
      },
      {
        q: "Which 8 cabin gulets can you hire in Marmaris?",
        a: "Kaptan Mehmet Bugra and Gumus 1 are the two we suggest first. Choose Kaptan Mehmet Bugra for more crew and space for 18, or Gumus 1 for a lower weekly price. [Vesta 1 Sevil](/all-boats/vesta-1-sevil), [Sanda Life](/all-boats/sanda-life) and [Turquoise Seas](/all-boats/turquoise-seas) are based there too. See the [routes from Marmaris](/itineraries/turkey/marmaris).",
      },
      {
        q: "Can a group of 16 sail from Turkey to the Greek islands?",
        a: "Only on some boats. With more than 12 guests the gulet needs extra certification for Greek waters, and not every 8 cabin gulet has it. Kaptan Mehmet Bugra, [Queen of Salmakis](/all-boats/queen-of-salmakis), [Lycian Queen](/all-boats/lycian-queen) and [Parss](/all-boats/parss) do. Tell us early if you want Greek islands on your route.",
      },
      {
        q: "What if our group is too big for eight cabins?",
        a: "Look at the gulets with [7 or more cabins](/collections/large-capacity), where the largest boats are listed, such as the [Elara 1 gulet](/all-boats/elara-1) from Bodrum with twelve cabins for 24 guests, also cleared for Greek-island cruises with more than 12 guests. Or charter two gulets that sail the same route together.",
      },
    ],
    boats: eight.boats,
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const collectionHref = (c: Collection) => `/collections/${c.slug}`;
export const collectionYachts = (c: Collection): Yacht[] => {
  const order = new Map(yachts.map((y, i) => [y.slug, i])); // keep the site's luxury order
  c.lead?.forEach((slug, i, all) => order.set(slug, i - all.length));
  return c.boats.map((s) => yachts.find((y) => y.slug === s)).filter((y): y is Yacht => Boolean(y)).sort((a, b) => order.get(a.slug)! - order.get(b.slug)!);
};
