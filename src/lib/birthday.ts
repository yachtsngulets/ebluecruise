import { getYacht, type Yacht } from "@/lib/content";
import { getPrice } from "@/lib/prices";

export const BIRTHDAY_HREF = "/birthday-gulet-charter";
export const birthdayYear = 2027;

/**
 * Boats suggested on the birthday / celebration page, grouped by the milestone they suit best.
 * Prices are never typed here: they come from prices.json through getPrice.
 * Only facts already on the boat pages go into "why" (no crew services such as cakes or decoration unless Barış confirms them).
 */
export type BirthdayBand = "30" | "40" | "50" | "party";
export type BirthdayPick = { slug: string; band: BirthdayBand; why: string };

export const birthdayPicks: BirthdayPick[] = [
  // 30th: a group of friends, toys, speed, a night ashore in Bodrum
  { slug: "lucky-you", band: "30", why: "A 37 m gulet for only 10 guests, with a jacuzzi on deck, two jet skis and a paddle board. Big-boat space for a group of friends at a mid-range price." },
  { slug: "dea-del-mare", band: "30", why: "Ten guests and the longest toy list in her price range: jet ski, Subwing, water ski, kneeboard and wakeboard. Two master cabins for the couples in the group." },
  { slug: "calm-down", band: "30", why: "A 2023 trawler with up to 24 knots, an upper-deck jacuzzi and bar, and a jet ski. Less time under way, more time at anchor, and Bodrum's nightlife is never far." },
  { slug: "halil-aga-5", band: "30", why: "Refitted in 2025, six en-suite cabins for 12 and a Seabob on board. One of the lowest-priced full-size gulets for twelve friends sharing the bill." },
  // 40th: couples and friends, comfort, flexible cabins, some families
  { slug: "prenses-esila", band: "40", why: "Built in 2019 and refitted every winter, with wide decks, plenty of water toys and a crew in which two or three speak good English. Doubles plus two triples suit couples with children." },
  { slug: "prenses-bugce", band: "40", why: "Six air-conditioned en-suite cabins, a long list of water toys and a 4.90 m tender that runs the group ashore to village restaurants while the boat waits in a calm cove." },
  { slug: "kaptan-mehmet-bugra", band: "40", why: "Eight cabins for up to 18 guests and a crew of seven: room for the couples, the friends and the friends' children on one boat." },
  { slug: "larin-su", band: "40", why: "Five doubles and three triples for up to 16 guests in Fethiye, so two or three families can celebrate together on one boat with one bill." },
  // 50th: comfort and space, hostess, luxury interiors, three generations
  { slug: "bella-mare", band: "50", why: "A 38 m gulet with a full crew, a hostess among them, and air conditioning in every cabin and the saloon. Her size suits a relaxed one-way week." },
  { slug: "canariam", band: "50", why: "A 37 m ketch with some of the most luxurious interiors in our gulet fleet and a crew of six, hostess included. Master, VIP and two triples work well for three generations." },
  { slug: "la-bella-vita", band: "50", why: "At 47 m one of the largest gulets from Marmaris, yet she takes only 12 guests, with a crew of seven, a 115 HP tender and a full set of water toys. Space is the luxury here." },
  { slug: "oguz-khan", band: "50", why: "A 51 m motorsailer, new for 2025, with a crew of ten for only 12 guests. For the birthday when only the biggest boat on the coast will do." },
  // Big parties: 20 to 36 guests on one hull
  { slug: "elara-1", band: "party", why: "Twelve cabins for 24 guests, a flybridge and a jacuzzi, with a crew of seven. Big enough for the whole party, small enough to feel like one group." },
  { slug: "love-boat", band: "party", why: "Sixteen cabins for up to 36 guests, with indoor and outdoor dining big enough for everyone at once. The boat for a birthday that is really a reunion." },
  { slug: "grand-admiral", band: "party", why: "A 46 m three-master in Fethiye with 18 en-suite doubles for up to 36 guests, a long saloon with a proper wooden bar and a shaded upper-deck lounge." },
];

export type BirthdayRow = { pick: BirthdayPick; y: Yacht; from: number; top: number; perPerson: number | null };

export function birthdayRows(): BirthdayRow[] {
  return birthdayPicks
    .map((pick) => {
      const y = getYacht(pick.slug);
      const p = getPrice(pick.slug);
      if (!y || !p) return null;
      const all = p.rows.map((r) => r.price).filter((x): x is number => !!x);
      if (!all.length) return null;
      const from = Math.min(...all);
      return { pick, y, from, top: Math.max(...all), perPerson: y.guests ? Math.round(from / y.guests) : null };
    })
    .filter((r) => r !== null);
}
