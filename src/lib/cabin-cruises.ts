/**
 * 2027 cabin charter (shared gulet) programmes.
 * Prices are per person in EUR and already include VAT. Port charges are extra.
 *
 * The operator (Barbaros Yachting) has two price lists for the Turkish routes: one for bookings made
 * until 31 December 2026 and a higher one for bookings from 1 January 2027. Both are kept here;
 * next.config.ts picks one per build from the date (CABIN_PRICE_LIST), so the pages, the booking form
 * and the enquiry emails always agree. Greek prices are the same in both lists.
 * The January list applies to every production build since 1 January 2027 (prices checked against the sheet that day).
 * The premium gulet sails Bodrum to Fethiye on 22 May and 5 June, and Fethiye to Bodrum on 10 July, so those
 * weeks are not in the Gökova programme (operator sheet, 31 December 2026).
 * Weeks marked on request are sold out in the operator's availability sheet (checked 28 December 2026).
 *
 * The Marmaris-based routes (Marmaris and Gulf of Fethiye 6 nights, Marmaris to Fethiye and
 * Fethiye to Marmaris 3 nights) do not run in 2027. Their old URLs 301 to the Bodrum routes
 * (see next.config.ts).
 */

export type Band = { until: string; dbl: number; trp?: number; sng?: number; mst?: number };
export type Departure = { from: string; to: string; dbl: number; /** Master cabin, per person. */ mst?: number; trp?: number; sng: number; onRequest: boolean };

export type CabinCruise = {
  slug: string;
  title: string;
  short: string;
  region: "Turkey" | "Greece";
  area: string;
  nights: number;
  tier: "Premium" | "Classic" | "Mini";
  startPort: string;
  endPort: string;
  startDay: string;
  endDay: string;
  boarding: string;
  disembark: string;
  lateArrival?: string;
  board: string;
  boat: string;
  aircon: string;
  portCharge: number;
  portChargeWhen: string;
  /** Example boats, best photo first (public/cabin-charter). */
  photos: string[];
  intro: string;
  highlights: string[];
  days: { title: string; text: string }[];
  included: string[];
  excluded: string[];
  extras: { name: string; price: string; note?: string }[];
  menus?: string;
  rules: string[];
  departures: Departure[];
  /** Set when the cruise does not sail every week of its season. "On request" weeks stay in the list. */
  schedule?: string;
};

/** Price list for bookings made now, and the one for bookings from 1 January 2027. */
const priceList = <T,>(until2026: T, from2027: T): T => (process.env.CABIN_PRICE_LIST === "2027" ? from2027 : until2026);

const photo = (names: string[]) => names.map((n) => `/cabin-charter/${n}.webp`);
const premiumPhotos = photo(["premium-01-exterior", "premium-02-aerial", "premium-03-foredeck-dining", "premium-04-saloon", "premium-05-double-cabin", "premium-06-twin-cabin", "premium-07-triple-cabin", "premium-08-bathroom"]);
const guletPhotos = photo(["gulet-01-exterior", "gulet-02-sunset", "gulet-03-exterior", "gulet-04-exterior", "gulet-05-deck", "gulet-06-aft-deck", "gulet-07-aft-deck", "gulet-08-saloon", "gulet-09-cabin", "gulet-10-cabin", "gulet-11-bathroom"]);
/** Same photos, starting with another one, so cards next to each other differ. */
const startWith = (list: string[], i: number) => [list[i], ...list.filter((_, k) => k !== i)];

const YEAR = 2027;
const iso = (dm: string) => {
  const [d, m] = dm.split(".").map(Number);
  return new Date(Date.UTC(YEAR, m - 1, d));
};
const dm = (dt: Date) => `${String(dt.getUTCDate()).padStart(2, "0")}.${String(dt.getUTCMonth() + 1).padStart(2, "0")}`;
const addDays = (dt: Date, n: number) => new Date(dt.getTime() + n * 86400000);

function weekly(first: string, last: string, nights: number, bands: Band[], singleFactor: number, onRequest: string[] = []): Departure[] {
  const out: Departure[] = [];
  for (let d = iso(first); d <= iso(last); d = addDays(d, 7)) {
    const band = bands.find((b) => d <= iso(b.until)) ?? bands[bands.length - 1];
    out.push({
      from: dm(d),
      to: dm(addDays(d, nights)),
      dbl: band.dbl,
      trp: band.trp,
      mst: band.mst,
      sng: band.sng ?? Math.round(band.dbl * singleFactor),
      onRequest: onRequest.includes(dm(d)),
    });
  }
  return out;
}

const trDeposit = [
  "Your cabin is confirmed with a 30% deposit, paid within 7 days of booking. The balance is due 30 days before departure.",
  "Cancellation: 60 days or more before departure 30% of the tour price (the deposit), 59 to 31 days 50%, less than 30 days 100%.",
  "Children under 10 and pets are not accepted on this cruise.",
  "Every cabin has its own shower, WC and air conditioning. Twin beds cannot be guaranteed.",
  "Bar bills and optional excursions are paid in cash on board. Euro is preferred, other currencies are accepted.",
  "The gulet is assigned according to the number of cabins booked. Photos show example boats.",
  "The captain may change the route for weather, sea conditions or safety. If a departure is combined with another, transfers are arranged free of charge.",
];

const grDeposit = [
  "Your cabin is confirmed with a 30% deposit, paid within 7 days of booking. The balance is due 30 days before departure.",
  "Cancellation: 60 days or more before departure 30% of the tour price (the deposit), 59 to 31 days 50%, less than 30 days 100%.",
  "Every cabin has its own shower, WC and air conditioning. Twin beds cannot be guaranteed.",
  "Excursions and bar bills are paid in cash on board. Cards are not accepted on the yachts.",
  "Cruises run on air conditioned wooden gulets of 20 to 35 metres with 6 to 10 cabins. Photos show example boats.",
  "The captain may change the route for weather, sea conditions or safety.",
];

const trIncluded = (n: number) => [
  `Full board: ${n} breakfasts, ${n - 1} lunches, ${n} afternoon snacks and ${n} dinners`,
  "Unlimited drinking water, tea and coffee at breakfast and snack time",
  "Captain and crew service",
  "Fuel, mooring fees and yacht insurance",
  "Bed linen and bath towels",
  "Snorkel gear, fishing tackle and water toys on board",
  "Wi-Fi on board",
  "VAT",
];
const trExcluded = (port: number) => [
  "Soft drinks and alcohol (sold at the bar on board)",
  "Optional excursions and entrance fees",
  "Beach towels",
  `Port charges of €${port} per person, paid when you book`,
  "Flights, airport transfers and travel insurance",
  "Crew tip (customary 10%, at your discretion)",
];
const grIncluded = [
  "Ensuite cabin and crew (captain, engineer, steward, chef)",
  "Half board: buffet breakfast and lunch every day",
  "Welcome dinner and Captain's farewell dinner",
  "Fuel for about 4 hours of cruising a day",
  "Daily swim stops and snorkelling gear",
  "Basic bath amenities and VAT",
];
const grExcluded = [
  "Other dinners (on board €30 per person, or ashore in tavernas)",
  "Drinks and drink packages",
  "Port fees of €150 per person, paid on board",
  "Overnight air conditioning (€150 per cabin per week)",
  "Beach towels, SUP, kayak and e-foil (can be rented)",
  "Excursions, flights and hotel nights before or after the cruise",
];
const grExtras = [
  { name: "Dinner on board", price: "€30 per person per dinner" },
  { name: "Overnight air conditioning", price: "€150 per cabin, full cruise" },
  { name: "SUP or e-foil", price: "€150 for the week" },
  { name: "Kayak", price: "€90 single, €120 double, for the week" },
];
const trMenus = (price: number) => `Special menus for the whole cruise: gluten free, vegan or lactose free for €${price} per person, arranged before you travel. Vegetarian and pescatarian menus are free.`;

const premiumMay = priceList<Band>(
  { until: "22.05", mst: 1240, dbl: 1130, trp: 940, sng: 1470 },
  { until: "22.05", mst: 1360, dbl: 1240, trp: 1030, sng: 1610 },
);

const gokovaDays = [
  { title: "Bodrum to Kargıcak Bay", text: "Boarding from 15:00 in Bodrum harbour. Meet the crew, settle into your cabin and leave by 18:00 for a first swim and a quiet night in Kargıcak Bay." },
  { title: "Orak Island and Çökertme", text: "Breakfast on deck, then a long swim and snorkel at Orak Island, known for some of the clearest water in the Aegean. In the afternoon you sail to the fishing village of Çökertme for dinner and the night." },
  { title: "Tuzla Bay and Ayın Bay", text: "Deeper into the Gulf of Gökova. Swim and lunch in Tuzla Bay among green hills, then anchor for the evening in the sheltered natural harbour of Ayın." },
  { title: "Karacasöğüt and Cleopatra Island", text: "A short stop in Karacasöğüt for supplies and guest changes, then on to Sedir (Cleopatra) Island with its famous golden sand beach and the ruins of ancient Kedrai. Night at anchor off the island." },
  { title: "English Harbour and Longoz", text: "An early swim before the day boats arrive, then English Harbour, where British submarines hid in the Second World War. After a swim at Ballısu you anchor in Longoz, a fjord-like bay where the pine forest meets the sea." },
  { title: "Kisebükü and Black Island", text: "Swim among Byzantine ruins at Kisebükü, then cruise to Poyraz Bay on Black Island near Bodrum. Once the day boats leave, the bay is calm and quiet for the farewell dinner." },
  { title: "Back to Bodrum", text: "Breakfast and a last swim, then back to Bodrum harbour. Disembarkation by 12:00." },
];

const trBase = {
  region: "Turkey" as const,
  board: "Full board",
  boat: "Wooden gulet, 4 to 16 cabins",
  aircon: "Up to 6 hours a day, usually at midday and after dinner",
  menus: trMenus(70),
  rules: trDeposit,
};

export const cabinCruises: CabinCruise[] = [
  {
    ...trBase,
    slug: "bodrum-gokova-premium-6-nights",
    title: "Premium Gulf of Gökova Cabin Cruise",
    short: "Bodrum round trip on a 40 m+ premium gulet",
    area: "Bodrum and the Gulf of Gökova",
    nights: 6,
    tier: "Premium",
    startPort: "Bodrum",
    endPort: "Bodrum",
    startDay: "Saturday",
    endDay: "Friday",
    boarding: "Saturday from 15:00, Bodrum harbour",
    disembark: "Friday by 12:00, Bodrum harbour",
    lateArrival: "Arriving after 18:00? Take a taxi to Kargıcak Bay and the crew will collect you by tender at no cost.",
    board: "Full board",
    boat: "Premium gulet, 40 m+, 16 cabins",
    aircon: "Up to 12 hours a day",
    portCharge: 50,
    portChargeWhen: "paid when you book",
    photos: premiumPhotos,
    intro:
      "The classic Gökova blue cruise with more space and more comfort. You sail on a gulet of over 40 metres with generous decks and lounges, longer air conditioning hours, beach towels and a mid-week linen change, along the most beautiful bays south of Bodrum.",
    highlights: ["Gulets over 40 m with 16 cabins", "Air conditioning up to 12 hours a day", "Beach towels and mid-week linen change", "Triple cabins for families and friends, master cabins in May"],
    days: gokovaDays,
    included: [
      "Full board: 6 breakfasts, 5 lunches, 6 afternoon snacks and 6 dinners",
      "Unlimited drinking water, tea and coffee at breakfast and snack time, free tea all day",
      "Captain and crew service",
      "Fuel, mooring fees and yacht insurance",
      "Bed linen, bath and beach towels, changed mid-week",
      "Snorkel gear, fishing tackle and water toys on board",
      "Wi-Fi on board",
      "VAT",
    ],
    excluded: [
      "Soft drinks and alcohol (sold at the bar on board)",
      "Optional excursions and entrance fees",
      "Port charges of €50 per person, paid when you book",
      "Flights, airport transfers and travel insurance",
      "Crew tip (customary 10%, at your discretion)",
    ],
    extras: [
      { name: "Extra night on board (Friday)", price: "€50 per person double, €80 single", note: "Bed and breakfast, on request" },
      { name: "Bodrum city tour (day 1)", price: "from €90 per person", note: "Castle of St Peter, Mausoleum, windmills, guide" },
      { name: "Sunset massage on board", price: "€75 per half hour" },
      { name: "Etrim village tour (day 2)", price: "€20 per person" },
      { name: "Dalyan and Kaunos day trip (day 4)", price: "from €85 per person", note: "River boat, rock tombs, Turtle Beach, lunch" },
    ],
    departures: [
      ...weekly("15.05", "15.05", 6, [premiumMay], 1),
      ...weekly("19.06", "21.08", 6, priceList(
        [
          { until: "26.06", dbl: 1290, trp: 1080, sng: 1680 },
          { until: "24.07", dbl: 1390, trp: 1160, sng: 1810 },
          { until: "21.08", dbl: 1420, trp: 1230, sng: 1840 },
        ],
        [
          { until: "26.06", dbl: 1420, trp: 1180, sng: 1840 },
          { until: "24.07", dbl: 1530, trp: 1270, sng: 1990 },
          { until: "21.08", dbl: 1560, trp: 1300, sng: 2020 },
        ],
      ), 1, ["24.07"]).filter((d) => d.from !== "10.07"),
    ],
    schedule: "Saturdays: 15 May, 19 Jun to 3 Jul, 17 Jul to 21 Aug",
  },
  {
    ...trBase,
    slug: "bodrum-gokova-6-nights",
    title: "Gulf of Gökova Cabin Cruise",
    short: "Bodrum round trip, the classic Gökova week",
    area: "Bodrum and the Gulf of Gökova",
    nights: 6,
    tier: "Classic",
    startPort: "Bodrum",
    endPort: "Bodrum",
    startDay: "Saturday",
    endDay: "Friday",
    boarding: "Saturday from 15:00, Bodrum harbour",
    disembark: "Friday by 12:00, Bodrum harbour",
    lateArrival: "Arriving after 18:00? Take a taxi to Kargıcak Bay and the crew will collect you by tender at no cost.",
    portCharge: 50,
    portChargeWhen: "paid when you book",
    photos: guletPhotos,
    intro:
      "Six nights on a traditional wooden gulet from Bodrum into the Gulf of Gökova, one of the greenest and quietest corners of the Turkish coast. Swim at Orak Island, walk on Cleopatra's golden beach and spend the nights in pine-fringed bays, with all meals cooked on board.",
    highlights: ["Orak Island and its clear water", "Cleopatra Island and ancient Kedrai", "English Harbour and Longoz", "All meals on board"],
    days: gokovaDays,
    included: trIncluded(6),
    excluded: trExcluded(50),
    extras: [
      { name: "Extra night on board (Friday)", price: "€40 per person double, €60 single", note: "Bed and breakfast, on request" },
      { name: "Bodrum city tour (day 1)", price: "from €90 per person" },
      { name: "Sunset massage on board", price: "€75 per half hour" },
      { name: "Çökertme village tour (day 2)", price: "€20 per person" },
      { name: "Dalyan and Kaunos day trip (day 4)", price: "from €85 per person" },
    ],
    departures: weekly("15.05", "16.10", 6, priceList(
      [
        { until: "05.06", dbl: 940 },
        { until: "10.07", dbl: 1040 },
        { until: "11.09", dbl: 1190 },
        { until: "25.09", dbl: 1040 },
        { until: "09.10", dbl: 940 },
        { until: "16.10", dbl: 840 },
      ],
      [
        { until: "12.06", dbl: 970 },
        { until: "10.07", dbl: 1140 },
        { until: "11.09", dbl: 1310 },
        { until: "25.09", dbl: 1140 },
        { until: "16.10", dbl: 970 },
      ],
    ), 1.6),
  },
  {
    ...trBase,
    slug: "bodrum-karacasogut-3-nights",
    title: "Bodrum to Karacasöğüt Mini Cruise",
    short: "3 nights from Bodrum into the Gulf of Gökova",
    area: "Bodrum and the Gulf of Gökova",
    nights: 3,
    tier: "Mini",
    startPort: "Bodrum",
    endPort: "Karacasöğüt",
    startDay: "Saturday",
    endDay: "Tuesday",
    boarding: "Saturday from 15:00, Bodrum harbour",
    disembark: "Tuesday by 12:00, Karacasöğüt harbour",
    lateArrival: "Arriving after 18:00? Take a taxi to Kargıcak Bay and the crew will collect you by tender at no cost.",
    menus: trMenus(30),
    portCharge: 30,
    portChargeWhen: "paid when you book",
    photos: startWith(guletPhotos, 1),
    intro:
      "The first half of the Gökova week as a short break. Three nights from Bodrum to Karacasöğüt near Marmaris, with Orak Island, Çökertme and the quiet bays of Tuzla and Ayın. Combine it with the return cruise for a full week.",
    highlights: ["Three nights, Saturday to Tuesday", "Orak Island and Çökertme", "Ends near Marmaris and Dalaman airport", "All meals on board"],
    days: [
      gokovaDays[0],
      gokovaDays[1],
      gokovaDays[2],
      { title: "Karacasöğüt", text: "A last breakfast on board and a short cruise into Karacasöğüt Bay. Disembarkation by 12:00. Transfers to Marmaris or Dalaman airport can be arranged." },
    ],
    included: trIncluded(3),
    excluded: trExcluded(30),
    extras: [
      { name: "Bodrum city tour (day 1)", price: "from €90 per person" },
      { name: "Sunset massage on board", price: "€75 per half hour" },
      { name: "Çökertme village tour (day 2)", price: "€20 per person" },
      { name: "Private transfer to Marmaris or Dalaman airport", price: "on request" },
    ],
    departures: weekly("15.05", "16.10", 3, priceList(
      [
        { until: "05.06", dbl: 540 },
        { until: "10.07", dbl: 640 },
        { until: "11.09", dbl: 740 },
        { until: "25.09", dbl: 640 },
        { until: "16.10", dbl: 540 },
      ],
      [
        { until: "12.06", dbl: 570 },
        { until: "10.07", dbl: 650 },
        { until: "11.09", dbl: 750 },
        { until: "25.09", dbl: 650 },
        { until: "16.10", dbl: 570 },
      ],
    ), 1.6),
  },
  {
    ...trBase,
    slug: "karacasogut-bodrum-3-nights",
    title: "Karacasöğüt to Bodrum Mini Cruise",
    short: "3 nights via Cleopatra Island back to Bodrum",
    area: "Bodrum and the Gulf of Gökova",
    nights: 3,
    tier: "Mini",
    startPort: "Karacasöğüt",
    endPort: "Bodrum",
    startDay: "Tuesday",
    endDay: "Friday",
    boarding: "Tuesday from 15:00, Karacasöğüt harbour",
    disembark: "Friday by 12:00, Bodrum harbour",
    menus: trMenus(30),
    portCharge: 30,
    portChargeWhen: "paid when you book",
    photos: startWith(guletPhotos, 2),
    intro:
      "The second half of the Gökova week. Board near Marmaris on Tuesday and cruise back to Bodrum via Cleopatra Island, English Harbour, Longoz and Black Island, three of the most memorable nights on the coast.",
    highlights: ["Three nights, Tuesday to Friday", "Cleopatra Island's golden beach", "Longoz and English Harbour", "All meals on board"],
    days: [
      { title: "Karacasöğüt to Cleopatra Island", text: "Board in Karacasöğüt in the afternoon and cruise to Sedir (Cleopatra) Island, with its golden sand beach and the theatre of ancient Kedrai. Dinner and night at anchor." },
      gokovaDays[4],
      gokovaDays[5],
      gokovaDays[6],
    ],
    included: trIncluded(3),
    excluded: trExcluded(30),
    extras: [
      { name: "Extra night on board in Bodrum (Friday)", price: "€40 per person double, €60 single", note: "Bed and breakfast, on request" },
      { name: "Cleopatra Island entrance", price: "about €15 per person" },
    ],
    departures: weekly("18.05", "19.10", 3, priceList(
      [
        { until: "08.06", dbl: 540 },
        { until: "13.07", dbl: 640 },
        { until: "14.09", dbl: 740 },
        { until: "28.09", dbl: 640 },
        { until: "19.10", dbl: 540 },
      ],
      [
        { until: "15.06", dbl: 570 },
        { until: "13.07", dbl: 650 },
        { until: "14.09", dbl: 750 },
        { until: "28.09", dbl: 650 },
        { until: "19.10", dbl: 570 },
      ],
    ), 1.6),
  },
  {
    ...trBase,
    slug: "bodrum-fethiye-premium-6-nights",
    title: "Premium Bodrum to Fethiye Cabin Cruise",
    short: "One way along the coast on a 40 m+ premium gulet",
    area: "Bodrum, Datça, Göcek and Fethiye",
    nights: 6,
    tier: "Premium",
    startPort: "Bodrum",
    endPort: "Fethiye",
    startDay: "Saturday",
    endDay: "Friday",
    boarding: "Saturday from 15:00, Bodrum harbour",
    disembark: "Friday by 10:00, Fethiye harbour",
    lateArrival: "Arriving after 18:00? Make your own way to Bardakçı Bay or Gümbet harbour and the crew will collect you by tender. Dinner is not served to guests who board after 22:00.",
    board: "Full board, last dinner ashore",
    boat: "Premium gulet, 40 m+, 16 cabins, up to 36 guests",
    aircon: "Up to 12 hours a day",
    portCharge: 50,
    portChargeWhen: "paid when you book",
    photos: startWith(premiumPhotos, 1),
    intro:
      "One coast, end to end. This one-way week leaves Bodrum on 22 May or 5 June 2027 and finishes in Fethiye, so you never see the same bay twice: ancient Knidos, the old streets of Datça, the quiet inlets of the Bozburun peninsula, the river mouth at Ekincik and the islands of Göcek.",
    highlights: ["One way, with a new stretch of coast every day", "Ancient Knidos and Loryma from the water", "Göcek's islands and Cleopatra's Bath", "Master, double, twin and triple cabins"],
    days: [
      { title: "Bodrum to Haremtan or Aquarium Bay", text: "Boarding from 15:00 in Bodrum harbour. The gulet leaves at 18:00 for a first evening at anchor in Haremtan or Aquarium Bay, just outside town." },
      { title: "Knidos, Palamutbükü and Datça", text: "An early passage across to Knidos, where the ruins of a Greek port city stand right above two harbours. Swim at Palamutbükü in the afternoon and spend the night in Datça harbour, with time for a walk through town." },
      { title: "Selimiye, Bozburun and Bozukkale", text: "A day among the villages and inlets of the Bozburun peninsula. You anchor for the night at Bozukkale, below the long walls of ancient Loryma." },
      { title: "Ekincik and the Sunken Baths", text: "East to Ekincik, the starting point for river boats to Dalyan if you would like to see the rock tombs and Kaunos. Later the gulet continues to the bay of the Sunken Baths, also called Cleopatra's Bath, on the edge of the Gulf of Göcek." },
      { title: "The bays of Göcek", text: "A slow day between pine-covered islands, with short hops and long swims in some of the calmest water on the coast." },
      { title: "Kızılada and Fethiye", text: "Swim off Kızılada, the red island at the mouth of the bay, then tie up in Fethiye harbour. Dinner is not included tonight, which leaves the evening free for the fish market and the restaurants in town." },
      { title: "Fethiye", text: "Breakfast on board and disembarkation by 10:00. Dalaman airport is about an hour away by road." },
    ],
    included: [
      "Full board: 6 breakfasts, 5 lunches, 6 afternoon snacks and 5 dinners",
      "Unlimited drinking water, tea and coffee at breakfast and snack time, free tea all day",
      "Captain and crew service",
      "Fuel, mooring fees and yacht insurance",
      "Bed linen, bath and beach towels, changed mid-week",
      "Snorkel gear, fishing tackle and water toys on board",
      "Wi-Fi on board",
      "VAT",
    ],
    excluded: [
      "Dinner on the last evening in Fethiye",
      "Soft drinks and alcohol (sold at the bar on board)",
      "Optional excursions and entrance fees",
      "Port charges of €50 per person, paid when you book",
      "Flights, airport transfers and travel insurance",
      "Crew tip (customary 10%, at your discretion)",
    ],
    extras: [
      { name: "Bodrum city tour (day 1)", price: "from €90 per person", note: "Minimum 6 guests" },
      { name: "Dalyan and Kaunos by river boat (day 4)", price: "€40 per person", note: "Half day from Ekincik without a guide, minimum 8 guests" },
      { name: "Massage on board", price: "€75 per half hour, €120 per hour", note: "Minimum 2 guests" },
    ],
    departures: [
      ...weekly("22.05", "22.05", 6, [premiumMay], 1),
      ...weekly("05.06", "05.06", 6, [{ until: "05.06", mst: 1400, dbl: 1280, trp: 1070, sng: 1660 }], 1),
    ],
    schedule: "Two sailings: 22 May and 5 Jun",
  },
  {
    ...trBase,
    slug: "fethiye-bodrum-premium-6-nights",
    title: "Premium Fethiye to Bodrum Cabin Cruise",
    short: "One way back to Bodrum on a 40 m+ premium gulet",
    area: "Fethiye, Göcek, Datça and Bodrum",
    nights: 6,
    tier: "Premium",
    startPort: "Fethiye",
    endPort: "Bodrum",
    startDay: "Saturday",
    endDay: "Friday",
    boarding: "Saturday, Fethiye harbour (time confirmed with your booking)",
    disembark: "Friday, Bodrum harbour (time confirmed with your booking)",
    board: "Full board",
    boat: "Premium gulet, 40 m+, 16 cabins, up to 36 guests",
    aircon: "Up to 12 hours a day",
    portCharge: 50,
    portChargeWhen: "paid when you book",
    photos: startWith(premiumPhotos, 2),
    intro:
      "The same coast, sailed the other way. On 10 July 2027 the premium gulet leaves Fethiye for Bodrum, starting among the islands of Göcek and finishing with Datça and ancient Knidos before Bodrum comes into view.",
    highlights: ["The only cabin cruise that starts in Fethiye", "Göcek's islands on your first full day", "Datça and ancient Knidos", "Master, double, twin and triple cabins"],
    days: [
      { title: "Fethiye", text: "Board in Fethiye harbour, meet the crew and settle into your cabin. The first swim is off Kızılada, the red island at the mouth of the bay." },
      { title: "The bays of Göcek", text: "A slow start between pine-covered islands, with short hops and long swims in calm, sheltered water." },
      { title: "The Sunken Baths and Ekincik", text: "Swim over the ruins in the bay of the Sunken Baths, also called Cleopatra's Bath, then head west to Ekincik, where river boats leave for Dalyan and the rock tombs of Kaunos." },
      { title: "Bozukkale and Bozburun", text: "Around to the Bozburun peninsula. Bozukkale lies below the long walls of ancient Loryma, with the villages of Bozburun and Selimiye further in." },
      { title: "Datça and Palamutbükü", text: "Time for a walk through Datça, then a swim at Palamutbükü, a long pebble beach near the tip of the peninsula." },
      { title: "Knidos to Bodrum", text: "See the ruins of Knidos above its two harbours, then cross to the bays outside Bodrum for the last night on board." },
      { title: "Bodrum", text: "Breakfast on board and disembarkation in Bodrum harbour." },
    ],
    included: [
      "Full board: 6 breakfasts, 5 lunches, 6 afternoon snacks and 6 dinners",
      "Unlimited drinking water, tea and coffee at breakfast and snack time, free tea all day",
      "Captain and crew service",
      "Fuel, mooring fees and yacht insurance",
      "Bed linen, bath and beach towels, changed mid-week",
      "Snorkel gear, fishing tackle and water toys on board",
      "Wi-Fi on board",
      "VAT",
    ],
    excluded: [
      "Soft drinks and alcohol (sold at the bar on board)",
      "Optional excursions and entrance fees",
      "Port charges of €50 per person, paid when you book",
      "Flights, airport transfers and travel insurance",
      "Crew tip (customary 10%, at your discretion)",
    ],
    extras: [
      { name: "Dalyan and Kaunos by river boat (day 3)", price: "€40 per person", note: "Half day from Ekincik without a guide, minimum 8 guests" },
      { name: "Massage on board", price: "€75 per half hour, €120 per hour", note: "Minimum 2 guests" },
    ],
    departures: weekly("10.07", "10.07", 6, [{ until: "10.07", mst: 1680, dbl: 1530, trp: 1270, sng: 1990 }], 1),
    schedule: "One sailing: 10 to 16 July",
  },
  {
    slug: "kos-dodecanese-7-nights",
    title: "Kos and North Dodecanese Cabin Cruise",
    short: "Kos round trip: Kalymnos, Leros, Lipsi, Patmos",
    region: "Greece",
    area: "Kos and the North Dodecanese",
    nights: 7,
    tier: "Classic",
    startPort: "Kos",
    endPort: "Kos",
    startDay: "Saturday",
    endDay: "Saturday",
    boarding: "Saturday from 17:00, Kos Marina",
    disembark: "Saturday at 09:00, Kos Marina",
    board: "Half board plus welcome and farewell dinners",
    boat: "Wooden gulet, 6 to 8 cabins",
    aircon: "Up to 6 hours a day",
    portCharge: 150,
    portChargeWhen: "paid on board",
    photos: photo(["kos-01-aerial", "kos-02-aft-deck", "kos-03-exterior", "kos-04-cabin"]),
    intro:
      "Island hopping in the Greek Dodecanese, a short hop from Bodrum. From Kos you sail to the sponge-diving island of Kalymnos, Italian-styled Leros, sleepy Lipsi, holy Patmos and the remote islet of Levitha, with evenings in harbour towns and their tavernas.",
    highlights: ["Six Greek islands in one week", "Patmos, a UNESCO World Heritage site", "Evenings in harbour villages", "Easy to combine with a Bodrum holiday"],
    days: [
      { title: "Kos: embarkation", text: "Board from 17:00 in Kos Marina, meet the crew and enjoy the welcome dinner on board. Night in Kos Marina, with time to explore Kos Town." },
      { title: "Pserimos and Kalymnos", text: "Morning swim in the shallow clear water of Pserimos, lunch on board, then Kalymnos, the island of sponge divers and limestone cliffs. Night in harbour." },
      { title: "Leros", text: "Swim and lunch in a pine-fringed cove, then Leros harbour. Walk the promenade at Panteli or climb to the castle for the sunset view." },
      { title: "Lipsi", text: "A gentle sail to Lipsi and the turquoise water of Platis Gialos, then the main harbour with its white lanes and seafood tavernas." },
      { title: "Patmos", text: "Swim stop in Patmos Bay, then an afternoon in Chora, the Monastery of Saint John and the Cave of the Apocalypse. Night in Patmos." },
      { title: "Levitha", text: "A nearly uninhabited islet far from the ferry routes. Swim, walk the island and dine at its only family taverna. Night at anchor." },
      { title: "Kalymnos Bay and Kos", text: "Last swim off Kalymnos and lunch on board, then back to Kos for the Captain's farewell dinner." },
      { title: "Kos: disembarkation", text: "Breakfast on board and disembarkation at 09:00." },
    ],
    included: grIncluded,
    excluded: grExcluded,
    extras: grExtras,
    rules: grDeposit,
    departures: weekly("01.05", "16.10", 7, [
      { until: "08.05", dbl: 1200 },
      { until: "26.06", dbl: 1260 },
      { until: "28.08", dbl: 1380 },
      { until: "25.09", dbl: 1260 },
      { until: "16.10", dbl: 1200 },
    ], 1.5, ["29.05", "05.06", "12.06", "19.06", "26.06", "10.07", "17.07", "04.09", "11.09", "18.09"]),
  },
  {
    slug: "rhodes-dodecanese-7-nights",
    title: "Rhodes and South Dodecanese Cabin Cruise",
    short: "Rhodes round trip: Symi, Tilos, Chalki",
    region: "Greece",
    area: "Rhodes and the South Dodecanese",
    nights: 7,
    tier: "Classic",
    startPort: "Rhodes",
    endPort: "Rhodes",
    startDay: "Saturday",
    endDay: "Saturday",
    boarding: "Saturday from 16:00, Rhodes New Marina",
    disembark: "Saturday at 09:00, Rhodes New Marina",
    board: "Half board plus welcome and farewell dinners",
    boat: "Wooden gulet, 6 to 8 cabins",
    aircon: "Up to 6 hours a day",
    portCharge: 150,
    portChargeWhen: "paid on board",
    photos: photo(["rhodes-01-exterior", "rhodes-02-aerial", "rhodes-03-cabin", "rhodes-04-bathroom"]),
    intro:
      "A week around Rhodes and its small neighbours. Colourful Symi, the monastery of Panormitis, wild Tilos, tiny Chalki and Anthony Quinn Bay, with the medieval Old Town of Rhodes at the start and end of your cruise.",
    highlights: ["Rhodes Old Town, a UNESCO site", "Symi harbour and Panormitis monastery", "Tilos and Chalki", "Anthony Quinn Bay"],
    days: [
      { title: "Rhodes: embarkation", text: "Board from 16:00 at Rhodes New Marina, close to the medieval Old Town. Welcome dinner on board and night in the marina." },
      { title: "Nanou Bay and Symi", text: "Leave Rhodes around midday for Nanou Bay on Symi, then Symi harbour with its neoclassical houses. Night in Symi." },
      { title: "St George Bay and Panormitis", text: "Swim in St George Bay, then Panormitis in the south of Symi with its 18th century monastery, or Pedi Bay if the sea is rough." },
      { title: "Tilos", text: "A day at Akrogiali Bay, then Tilos harbour. Visit the abandoned hill village of Mikro Chorio by taxi or bus." },
      { title: "Chalki", text: "Swim stop at Trakhia Bay, then Nimporio, Chalki's only village, with its waterfront cafés and tavernas." },
      { title: "Anthony Quinn Bay and Kallithea", text: "Back to Rhodes island for a swim at Anthony Quinn Bay and a lazy afternoon at Kallithea." },
      { title: "Rhodes", text: "Return to Rhodes in the morning for a full free day in the Old Town, then the farewell evening on board." },
      { title: "Rhodes: disembarkation", text: "Breakfast on board and disembarkation at 09:00." },
    ],
    included: grIncluded,
    excluded: grExcluded,
    extras: grExtras,
    rules: grDeposit,
    departures: weekly("01.05", "16.10", 7, [
      { until: "08.05", dbl: 1200 },
      { until: "26.06", dbl: 1260 },
      { until: "28.08", dbl: 1380 },
      { until: "25.09", dbl: 1260 },
      { until: "16.10", dbl: 1200 },
    ], 1.5, ["12.06", "19.06", "26.06", "31.07", "28.08", "04.09", "11.09"]),
  },
  {
    slug: "corfu-ionian-7-nights",
    title: "Corfu and Ionian Islands Cabin Cruise",
    short: "Corfu round trip: Sivota, Parga, Paxos, Antipaxos",
    region: "Greece",
    area: "Corfu and the Ionian Sea",
    nights: 7,
    tier: "Classic",
    startPort: "Corfu",
    endPort: "Corfu",
    startDay: "Saturday",
    endDay: "Saturday",
    boarding: "Saturday from 16:00, Corfu Old Port",
    disembark: "Saturday at 09:00, Corfu Old Port",
    board: "Half board plus welcome and farewell dinners",
    boat: "Wooden gulet, 6 to 10 cabins",
    aircon: "Up to 6 hours a day",
    portCharge: 150,
    portChargeWhen: "paid on board",
    photos: photo(["corfu-01-harbour", "corfu-02-bow", "corfu-03-aft-deck", "corfu-04-exterior", "corfu-05-exterior", "corfu-06-cabin", "corfu-07-bathroom"]),
    intro:
      "Emerald water and green islands in the Ionian Sea. From Venetian Corfu you sail to the Blue Lagoon of Sivota, the castle town of Parga, the white beaches of Antipaxos and the olive groves of Paxos.",
    highlights: ["Blue Lagoon of Sivota", "Parga and its Venetian castle", "Voutoumi beach on Antipaxos", "Gaios and Lakka on Paxos"],
    days: [
      { title: "Corfu: embarkation", text: "Board in Corfu Old Port in the late afternoon, with time to walk the UNESCO listed Old Town. Welcome dinner and night on board." },
      { title: "Sivota and the Mourtos islands", text: "Sail south to Sivota for the Blue Lagoon and Papanikolis Cave, then an evening in the marina village." },
      { title: "Parga", text: "One of the prettiest towns in Greece, between two bays and below a Venetian castle. Swim, explore or try water sports." },
      { title: "Antipaxos", text: "Snorkel at Voutoumi and Vrika, two of the clearest bays in the Ionian, and spend the night nearby." },
      { title: "Gaios, Paxos", text: "The small capital of Paxos, known for its olive oil. Rent a bike or scooter and find a quiet cove." },
      { title: "Lakka, Paxos", text: "A calm bay with sea caves and shallow water in the north of Paxos. The gulet anchors in a nearby cove." },
      { title: "Corfu", text: "Back to Corfu in the afternoon for the Old Fortress and the shops, then the farewell evening." },
      { title: "Corfu: disembarkation", text: "Breakfast on board and disembarkation at 09:00." },
    ],
    included: grIncluded,
    excluded: grExcluded,
    extras: grExtras,
    rules: grDeposit,
    departures: weekly("01.05", "16.10", 7, [
      { until: "08.05", dbl: 1150 },
      { until: "26.06", dbl: 1210 },
      { until: "28.08", dbl: 1330 },
      { until: "25.09", dbl: 1210 },
      { until: "16.10", dbl: 1150 },
    ], 1.5, ["01.05", "15.05", "22.05", "29.05", "05.06", "12.06", "19.06", "26.06", "04.09", "11.09", "18.09", "02.10"]),
  },
];

/** Lowest 2027 per person price in a double cabin, for cruises of this length in this region. */
export const cabinFrom = (nights: number, region: CabinCruise["region"] = "Turkey") =>
  Math.min(...cabinCruises.filter((c) => c.region === region && c.nights === nights).flatMap((c) => c.departures.map((d) => d.dbl)));

export const getCabinCruise = (slug: string) => cabinCruises.find((c) => c.slug === slug);
export const cabinHref = (c: CabinCruise) => `/cabin-charter/${c.slug}`;
export const fromPrice = (c: CabinCruise) => Math.min(...c.departures.map((d) => d.trp ?? d.dbl), ...c.departures.map((d) => d.dbl));
/** When the cruise sails, for cards and page facts: "Every Saturday, 15 May to 16 Oct". */
export const sailingDates = (c: CabinCruise) => c.schedule ?? `Every ${c.startDay}, ${prettyDate(c.departures[0].from)} to ${prettyDate(c.departures.at(-1)!.from)}`;
export const eur = (n: number) => `€${n.toLocaleString("en-US")}`;
export const cabinYear = YEAR;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const prettyDate = (d: string) => {
  const [day, m] = d.split(".").map(Number);
  return `${day} ${MONTHS[m - 1]}`;
};
