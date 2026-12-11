// Fixed-price all inclusive weeks from Bodrum. Package prices, separate from each boat's crewed charter rate.
// Source: Barış's 2027 all inclusive price list (same three boats as on his Mirya page).

export const ALL_INCLUSIVE_HREF = "/all-inclusive-gulet-cruise-bodrum";
export const allInclusiveYear = 2027;

export const aiMonths = ["April", "May", "June", "July", "August", "September", "October"] as const;
export type AiMonth = (typeof aiMonths)[number];

export type AiBoat = {
  slug: string;
  name: string;
  guests: number;
  /** Weekly whole-boat package price per month; missing month = no all inclusive sailings. */
  prices: Partial<Record<AiMonth, number>>;
  pitch: string;
};

export const aiBoats: AiBoat[] = [
  {
    slug: "bodrum-queen",
    name: "Bodrum Queen",
    guests: 12,
    prices: { April: 13750, May: 15000, June: 17500, July: 20750, August: 20750, September: 17500, October: 15000 },
    pitch: "The best value of the three. A 27 m gulet with six en-suite cabins, a flybridge and a crew of four, refitted in 2020.",
  },
  {
    slug: "wicked-felina",
    name: "Wicked Felina",
    guests: 10,
    prices: { May: 21500, June: 24300, July: 27800, August: 27800, September: 24300, October: 21500 },
    pitch: "A 34 m gulet for up to ten guests, with a long list of water toys including a jet ski and paddle boards. Sails May to October.",
  },
  {
    slug: "bella-mare",
    name: "Bella Mare",
    guests: 12,
    prices: { April: 33000, May: 40000, June: 47000, July: 54000, August: 54000, September: 47000, October: 40000 },
    pitch: "The flagship: 38 m long with a crew of seven, two master cabins and air conditioning in every cabin. For groups who want space and service.",
  },
];

export const aiRange = (b: AiBoat) => {
  const v = Object.values(b.prices) as number[];
  return { min: Math.min(...v), max: Math.max(...v) };
};

export const aiFrom = Math.min(...aiBoats.map((b) => aiRange(b).min));

export const aiIncluded = [
  "The private gulet with its captain and crew, and fuel for normal daily cruising",
  "Breakfast, lunch and dinner cooked by the chef, with seafood for dinner at least three nights",
  "Freshly squeezed orange juice and coffee every morning",
  "Tea and cake in the afternoon",
  "As much water, soft drinks, tea and coffee as you like",
  "Ten bottles of Turkish wine",
  "Private transfers between Bodrum Airport and the boat, on arrival and departure",
  "A guided tour of a Bodrum village",
];

export const aiExcluded = [
  "Alcohol beyond the wine (the crew can buy it for you at supermarket prices)",
  "A tip for the crew",
  "Berths in private marinas",
  "Fuel for motorised water toys, on boats that carry them",
  "Port and tax fees if you visit the Greek islands",
  "Your flights",
];
