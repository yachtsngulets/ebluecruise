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
  /** Text sections between the table and the questions. */
  sections?: { h: string; p: string[] }[];
  /** Label of a quote button under the intro. */
  quote?: string;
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

/** Boats with seven or more cabins, for the large group page. */
const groups = yachts.filter((y) => cabinCount(y) >= 7);
const groupsFor = (guests: number) => groups.filter((y) => (y.guests ?? 0) >= guests).length;
/** Lowest weekly price divided by the guests the boat sleeps. */
const perGuest = (slug: string) => {
  const p = getPrice(slug)?.from, g = yachts.find((y) => y.slug === slug)?.guests;
  return p && g ? euro(Math.round(p / g)) : "a price on request";
};

/** Curated lists. Boats are picked from their cabin layout and deck features; edit the slugs here to add or remove one. */
export const collections: Collection[] = [
  {
    slug: "large-capacity",
    title: "Large Group Yachts",
    h1: "Large Group Yacht & Gulet Charter",
    seoTitle: "Large Group Yacht Charter: 14 to 36 Guests",
    description: "Private yachts and gulets for large groups of 14 to 36 guests, with crew. Compare cabins, layouts and weekly prices for family, friends and company trips.",
    criteria: "7 or more cabins, chartered privately for your group",
    groupTitle: "Large group yachts and gulets",
    quote: "Get a group quote",
    lead: ["king-of-the-sea", "boreas", "love-boat", "elara-1", "de-love", "nevra-queen", "tersane-8", "grand-admiral"],
    intro: [
      `Finding a boat for 12 people is easy. Finding one yacht for 20, 24 or 36 is not, because most yachts are built for 12 guests or fewer. This page lists the boats that keep a big group together: ${groups.length} of them have seven cabins or more, and ${groupsFor(20)} sleep 20 guests or more.`,
      `Start with these five: [King of the Sea](/all-boats/king-of-the-sea), 50 m, for 22 guests in Marmaris; [Boreas](/all-boats/boreas) and [Love Boat](/all-boats/love-boat), both for 36 guests in Bodrum; [Elara 1](/all-boats/elara-1), for 24 in Bodrum; and [De Love](/all-boats/de-love), 50 m, for 14 guests who want master-size cabins.`,
    ],
    table: "Compare large group boats and weekly prices",
    sections: [
      {
        h: "Which yacht fits your group size?",
        p: [
          "For 14 guests: [De Love](/all-boats/de-love) for new, master-size cabins, or a 7 cabin gulet such as [Esma Sultan](/all-boats/esma-sultan) in Bodrum.",
          "For 16 to 19 guests: eight cabins are enough. Compare the [8 cabin gulets](/collections/8-cabin-gulets).",
          "For 20 to 22 guests: [Nevra Queen](/all-boats/nevra-queen), a 40 m gulet with ten cabins, or [King of the Sea](/all-boats/king-of-the-sea), 50 m and built in 2024.",
          "For 24 guests: [Elara 1](/all-boats/elara-1), with twelve cabins: six doubles and six twins.",
          "For 30 to 36 guests: [Tersane 8](/all-boats/tersane-8) sleeps 32. [Boreas](/all-boats/boreas), [Love Boat](/all-boats/love-boat) and [Grand Admiral](/all-boats/grand-admiral) sleep 36.",
        ],
      },
      {
        h: "Yacht charter for company trips and corporate retreats",
        p: [
          "For colleagues, the bed plan matters more than the length of the boat. Count how many people need their own bed, then look for twin cabins: Elara 1 has six, Boreas and Tersane 8 have four each.",
          "The whole boat is yours, so a morning meeting on deck and an afternoon swim fit in the same day. Tell us about dinners ashore, a team event or a fixed budget per person, and we put it in the offer.",
        ],
      },
      {
        h: "Gulets for family reunions and groups of friends",
        p: [
          "Three generations on one boat usually need a mix of doubles, twins and triples. Love Boat has four triple cabins and Boreas two quads, so children can sleep near their parents.",
          "If the trip is for a special birthday, our page about [birthday boat trips](/birthday-boat-trips) covers the cake, music and decorations.",
        ],
      },
    ],
    faq: [
      {
        q: "Can you charter one yacht for more than 12 guests?",
        a: `Yes. Many private yachts are limited to 12 guests, but large Turkish gulets are built and licensed for more. On this page ${groupsFor(16)} boats sleep 16 or more, and the largest sleep 36.`,
      },
      {
        q: "How much does it cost to rent a yacht for 20 people?",
        a: `[Nevra Queen](/all-boats/nevra-queen) sleeps 20 and costs from ${weekFrom("nevra-queen")} a week for the whole boat with crew, about ${perGuest("nevra-queen")} per person. [King of the Sea](/all-boats/king-of-the-sea), larger and newer, sleeps 22 from ${weekFrom("king-of-the-sea")} a week, about ${perGuest("king-of-the-sea")} per person. These are the lowest-season prices; food and drinks are extra.`,
      },
      {
        q: "How much is a gulet for 30 people?",
        a: `[Tersane 8](/all-boats/tersane-8), for 32 guests, starts at ${weekFrom("tersane-8")} a week, with fuel and port fees paid on top. For 36 guests, [Love Boat](/all-boats/love-boat) starts at ${weekFrom("love-boat")} and [Boreas](/all-boats/boreas) at ${weekFrom("boreas")}. With every berth filled, Love Boat works out at about ${perGuest("love-boat")} per person for a week in the cheapest months, before food and drinks.`,
      },
      {
        q: "What is the biggest gulet we can hire for a private group?",
        a: "By guests, Boreas, Love Boat and Grand Admiral, with 36 each. By length, King of the Sea and De Love, both 50 m, but they carry fewer people in more space: 22 and 14.",
      },
      {
        q: "Is it better to hire one big boat or two smaller ones?",
        a: "One boat is simpler: one table, one crew, one plan. Two boats make sense when you are more than 36, or when part of the group wants quiet and the other part music. In that case we arrange a tandem charter, where two or more gulets sail the same route and anchor in the same bays.",
      },
      {
        q: "Can a group of more than 12 sail from Turkey to the Greek islands?",
        a: "On some boats. Boreas, Love Boat, Elara 1 and Nevra Queen hold the papers needed to take more than 12 guests to the Greek islands. For other boats, ask us before you plan the route.",
      },
      {
        q: "Can a large group hire a gulet for 3 or 4 days?",
        a: "Sometimes. In July and August boats this size go by the week. In spring and autumn some of them accept shorter private trips; see our [3 night charters](/3-nights-charter) and send us your dates.",
      },
      {
        q: "When should a large group book for summer 2027?",
        a: `As soon as you know your dates and a rough number of guests. We list only ${groupsFor(20)} boats for 20 guests or more, so there is much less choice than for a group of eight or twelve.`,
      },
    ],
    boats: groups.map((y) => y.slug),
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
      "mio-vento", "libra", "oriy", "love-story", "acapella", "lycian-dream", "diva-deniz", "aegean-schatz", "belleza-del-mar", "la-liberta",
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
        a: "On most boats yes. Layouts differ from boat to boat, so check the cabin layout on the boat page or ask us before you book.",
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
        a: "Sixteen guests with two in each cabin, so a family or group of 15 fits on one boat. Gulets with triple cabins take more: Kaptan Mehmet Bugra sleeps 18, [Sun World 8](/all-boats/sun-world-8) 19 and [Oguz Bey](/all-boats/oguzbey) 21. The cabin mix varies between doubles, twins and triples, and we send the cabin layouts with your quote.",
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
        a: "Look at our page for [large groups](/collections/large-capacity), where the largest boats are listed, such as the [Elara 1 gulet](/all-boats/elara-1) from Bodrum with twelve cabins for 24 guests, also cleared for Greek-island cruises with more than 12 guests. Or charter two gulets that sail the same route together.",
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
