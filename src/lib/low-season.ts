import { getYacht, type Yacht } from "@/lib/content";
import { getPrice } from "@/lib/prices";

export const LOW_SEASON_HREF = "/low-season-gulet-cruises";
export const lowSeasonYear = 2027;

/**
 * Boats picked for the low season page. Only boats with a confirmed 2027 price list (Barış approves the list).
 * Prices are never typed here: they come from prices.json through getPrice, so the page follows any price update.
 */
export type LowSeasonPick = { slug: string; band: "featured" | "value" | "mid" | "premium" | "group"; why: string; routeHint: string };

export const lowSeasonPicks: LowSeasonPick[] = [
  {
    slug: "prenses-esila",
    band: "featured",
    why: "Built in 2019 and refitted every winter, so she starts each season in top condition. Wide decks, high equipment standards, plenty of water toys and a five-person crew in which two or three speak good English. Two triple cabins next to the masters and doubles make her easy for families, and in May and October her rate falls by over 40%.",
    routeHint: "Marmaris, the Gulf of Hisarönü and back to Marmaris",
  },
  {
    slug: "prenses-bugce",
    band: "featured",
    why: "Like Esila, she is refitted every year and kept to a high standard, with generous deck space and an attentive crew, two or three of them English speakers. Add six air-conditioned en-suite cabins, a long list of water toys and a 4.90 m tender with a 100 HP outboard that runs you ashore to villages and walking paths while the boat waits in a calm cove.",
    routeHint: "Marmaris, the Gulf of Hisarönü and back to Marmaris",
  },
  {
    slug: "kaptan-mehmet-bugra",
    band: "featured",
    why: "Eight cabins for up to 18 guests and a crew of seven. Large groups feel the low season saving most: her May and October rate is about half of her August rate, and split across a full boat it costs less than many hotel weeks on the same coast.",
    routeHint: "Marmaris, the Gulf of Hisarönü and back to Marmaris",
  },
  {
    slug: "bella-mare",
    band: "featured",
    why: "A 38 m gulet with a full crew, a hostess among them, and air conditioning in every cabin and the saloon. Her size suits a longer, one-way week: in spring and autumn the service stays exactly the same while the price falls, and she is also one of the three boats with a fixed all inclusive package from Bodrum.",
    routeHint: "One way from Bodrum through the Gulf of Hisarönü to Göcek",
  },
  {
    slug: "halil-aga-5",
    band: "value",
    why: "A 30 m gulet refitted in 2025 that takes only 12 guests, with a Seabob and a paddle board on board. In May she costs about half her August rate, which makes her the lowest-priced full-size gulet on our 2027 lists for a group of twelve.",
    routeHint: "Gulf of Gökova from Bodrum",
  },
  {
    slug: "bodrum-queen",
    band: "value",
    why: "Six en-suite cabins (two of them masters), a flybridge for the spring sun and a crew of four. A simple, well-kept boat for a family or friends who want a private week at a price close to a hotel holiday.",
    routeHint: "Gulf of Gökova from Bodrum",
  },
  {
    slug: "dea-del-mare",
    band: "value",
    why: "Ten guests, two master cabins and the longest toy list in her price range: jet ski, Subwing, water ski and wakeboard. She also has an April rate, the cheapest week she sails, for groups who do not mind fresh water.",
    routeHint: "Bodrum to the Greek islands of the North Dodecanese",
  },
  {
    slug: "larin-su",
    band: "mid",
    why: "Five doubles and three triples for up to 16 guests, so two or three families can share one boat and one bill. In Fethiye, the low season is when the Göcek coves are at their quietest.",
    routeHint: "Göcek's 12 Islands from Fethiye",
  },
  {
    slug: "diva-deniz",
    band: "mid",
    why: "A 29 m Marmaris gulet with teak decks, two masters and a windsurf on board. A good base for the Bozburun peninsula, where spring and autumn bring the walking weather and the empty village quays.",
    routeHint: "Marmaris, the Gulf of Hisarönü and back to Marmaris",
  },
  {
    slug: "lucky-you",
    band: "mid",
    why: "A 37 m gulet with a deck jacuzzi and two jet skis for only 10 guests. Her May and October rate is half of her summer rate, so you get a big boat for a mid-range price.",
    routeHint: "Bodrum to the Greek islands of the North Dodecanese",
  },
  {
    slug: "love-boat",
    band: "group",
    why: "Sixteen cabins for up to 36 guests, with indoor and outdoor dining for everyone at once. For a wedding party, a company trip or a club, the low season rate split across a full boat is hard to beat on any coast.",
    routeHint: "Gulf of Gökova from Bodrum",
  },
  {
    slug: "calm-down",
    band: "premium",
    why: "A 2023 trawler with up to 24 knots, an upper-deck jacuzzi and a crew of six. Speed matters more in spring and autumn, when the days are shorter: you cover the distance quickly and spend the afternoon at anchor.",
    routeHint: "Bodrum to the Greek islands of the North Dodecanese",
  },
  {
    slug: "canariam",
    band: "premium",
    why: "A 37 m ketch with some of the finest interiors in our fleet, 24-hour air conditioning and a six-person crew, hostess included. In low season her weekly rate halves, so this level of finish costs what a mid-size gulet costs in August.",
    routeHint: "Gulf of Gökova from Bodrum",
  },
  {
    slug: "la-bella-vita",
    band: "premium",
    why: "At 47 m one of the largest boats we offer from Marmaris, yet she takes only 12 guests, with a crew of seven and a full set of water toys. Space is the luxury here, and the low season adds the quiet bays to match it.",
    routeHint: "Marmaris, the Gulf of Hisarönü and back to Marmaris",
  },
];

/** May and October are low season on every boat; April and November only on some, so they are left out of the comparison. */
const LOW_MONTHS = ["May", "October"];

export type LowSeasonRow = {
  pick: LowSeasonPick;
  y: Yacht;
  /** Weekly prices by month label, whole boat. */
  month: Record<string, number | null>;
  /** Cheapest May or October week and the highest week of the year. */
  low: number;
  peak: number;
  save: number;
};

export function lowSeasonRows(): LowSeasonRow[] {
  return lowSeasonPicks
    .map((pick) => {
      const y = getYacht(pick.slug);
      const p = getPrice(pick.slug);
      if (!y || !p) return null;
      const month = Object.fromEntries(p.rows.map((r) => [r.label, r.price]));
      const lows = p.rows.filter((r) => LOW_MONTHS.includes(r.label) && r.price).map((r) => r.price!);
      const all = p.rows.map((r) => r.price).filter((x): x is number => !!x);
      if (!lows.length || !all.length) return null;
      const low = Math.min(...lows);
      const peak = Math.max(...all);
      return { pick, y, month, low, peak, save: Math.round((1 - low / peak) * 100) };
    })
    .filter((r) => r !== null);
}
