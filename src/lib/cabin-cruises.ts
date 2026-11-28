/**
 * 2027 cabin charter (shared gulet) programmes.
 * Prices are per person in EUR and already include VAT. Port charges are extra.
 */

export type Band = { until: string; dbl: number; trp?: number; sng?: number };
export type Departure = { from: string; to: string; dbl: number; trp?: number; sng: number; onRequest: boolean };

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
  heroYacht: string;
  intro: string;
  highlights: string[];
  days: { title: string; text: string }[];
  included: string[];
  excluded: string[];
  extras: { name: string; price: string; note?: string }[];
  menus?: string;
  rules: string[];
  departures: Departure[];
};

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
  "Wi-Fi on board and VAT",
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
  "Basic bath amenities, mobile Wi-Fi (limited) and VAT",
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
const trMenus = "Special menus for the whole cruise: gluten free, vegan or lactose free on request for a small surcharge. Vegetarian and pescatarian menus are free.";

const gokovaDays = [
  { title: "Bodrum to Kargıcak Bay", text: "Boarding from 15:00 in Bodrum harbour. Meet the crew, settle into your cabin and leave by 18:00 for a first swim and a quiet night in Kargıcak Bay." },
  { title: "Orak Island and Çökertme", text: "Breakfast on deck, then a long swim and snorkel at Orak Island, known for some of the clearest water in the Aegean. In the afternoon you sail to the fishing village of Çökertme for dinner and the night." },
  { title: "Tuzla Bay and Ayın Bay", text: "Deeper into the Gulf of Gökova. Swim and lunch in Tuzla Bay among green hills, then anchor for the evening in the sheltered natural harbour of Ayın." },
  { title: "Karacasöğüt and Cleopatra Island", text: "A short stop in Karacasöğüt for supplies and guest changes, then on to Sedir (Cleopatra) Island with its famous golden sand beach and the ruins of ancient Kedrai. Night at anchor off the island." },
  { title: "English Harbour and Longoz", text: "An early swim before the day boats arrive, then English Harbour, where British submarines hid in the Second World War. After a swim at Ballısu you anchor in Longoz, a fjord-like bay where the pine forest meets the sea." },
  { title: "Kisebükü and Black Island", text: "Swim among Byzantine ruins at Kisebükü, then cruise to Poyraz Bay on Black Island near Bodrum. Once the day boats leave, the bay is calm and quiet for the farewell dinner." },
  { title: "Back to Bodrum", text: "Breakfast and a last swim, then back to Bodrum harbour. Disembarkation by 12:00." },
];

const fethiyeDays = [
  { title: "Marmaris to Paradise Island", text: "Boarding from 15:00 in Marmaris harbour. After a short briefing the gulet leaves by 18:00 for Cennet (Paradise) Island, a swim and the first night at anchor." },
  { title: "Ekincik Bay", text: "Cruise along the coast to Ekincik, a pine-framed bay with clear water. Swim, snorkel and relax, or join the optional afternoon trip up the Dalyan river to the rock tombs of Kaunos and Turtle Beach." },
  { title: "Ağa Limanı and Cleopatra's Bath", text: "A morning swim at Ağa Limanı, then into the Gulf of Göcek to Cleopatra's Bath, where you can snorkel over sunken Roman ruins or walk the pine forest trail above the bay." },
  { title: "Red Island and Fethiye", text: "Swim off Kızılada with its red pebbles, then Fethiye harbour, where guests change and the famous Tuesday market is open. In the late afternoon the gulet leaves for the quiet waters of Çığlık Bay." },
  { title: "Devil's Island, Pig Island and Göbün", text: "Swim stops at Şeytan and Domuz islands, then the sheltered, steep-sided bay of Dış Göbün for the evening." },
  { title: "Aşı Bay and Semizce", text: "The return west begins. Snorkel in the deep clear water of Aşı Bay, then spend the last night at Semizce Bay after the day boats have gone." },
  { title: "Kumlubük and back to Marmaris", text: "Breakfast and a final swim at Kumlubük, below the ancient Carian city of Amos, then back to Marmaris. Disembarkation by 12:00." },
];

const trBase = {
  region: "Turkey" as const,
  board: "Full board",
  boat: "Wooden gulet, 4 to 16 cabins",
  aircon: "Up to 6 hours a day, usually at midday and after dinner",
  menus: trMenus,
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
    heroYacht: "boreas",
    intro:
      "The classic Gökova blue cruise with more space and more comfort. You sail on a gulet of over 40 metres with generous decks and lounges, longer air conditioning hours, beach towels and a mid-week linen change, along the most beautiful bays south of Bodrum.",
    highlights: ["Gulets over 40 m with 16 cabins", "Air conditioning up to 12 hours a day", "Beach towels and mid-week linen change", "Triple cabins for families and friends"],
    days: gokovaDays,
    included: [
      "Full board: 6 breakfasts, 5 lunches, 6 afternoon snacks and 6 dinners",
      "Unlimited drinking water, tea and coffee at breakfast and snack time, free tea all day",
      "Captain and crew service",
      "Fuel, mooring fees and yacht insurance",
      "Bed linen, bath and beach towels, changed mid-week",
      "Snorkel gear, fishing tackle and water toys on board",
      "Wi-Fi on board and VAT",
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
    departures: weekly("19.06", "21.08", 6, [
      { until: "26.06", dbl: 1290, trp: 1080, sng: 1680 },
      { until: "24.07", dbl: 1390, trp: 1160, sng: 1810 },
      { until: "21.08", dbl: 1420, trp: 1230, sng: 1840 },
    ], 1),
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
    heroYacht: "gazella",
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
    departures: weekly("15.05", "16.10", 6, [
      { until: "05.06", dbl: 940 },
      { until: "10.07", dbl: 1040 },
      { until: "11.09", dbl: 1190 },
      { until: "25.09", dbl: 1040 },
      { until: "09.10", dbl: 940 },
      { until: "16.10", dbl: 840 },
    ], 1.6),
  },
  {
    ...trBase,
    slug: "marmaris-fethiye-6-nights",
    title: "Marmaris and Gulf of Fethiye Cabin Cruise",
    short: "Marmaris round trip via Ekincik, Göcek and Fethiye",
    area: "Marmaris, Göcek and the Gulf of Fethiye",
    nights: 6,
    tier: "Classic",
    startPort: "Marmaris",
    endPort: "Marmaris",
    startDay: "Saturday",
    endDay: "Friday",
    boarding: "Saturday from 15:00, Marmaris harbour",
    disembark: "Friday by 12:00, Marmaris harbour",
    lateArrival: "Arriving after 18:00? Take a taxi to Adaköy Marina and the crew will collect you by tender at no cost.",
    portCharge: 50,
    portChargeWhen: "paid when you book",
    heroYacht: "blu-dream",
    intro:
      "A week along the Turkish Riviera from Marmaris to the Gulf of Fethiye and back. Ekincik and the Dalyan river, Cleopatra's Bath in Göcek, Red Island and the islands of the Fethiye gulf, on a traditional gulet with full board.",
    highlights: ["Ekincik and the Dalyan river trip", "Cleopatra's Bath and the Göcek bays", "Fethiye Tuesday market", "All meals on board"],
    days: fethiyeDays,
    included: trIncluded(6),
    excluded: trExcluded(50),
    extras: [
      { name: "Extra night on board (Friday)", price: "€40 per person double, €60 single", note: "Bed and breakfast, on request" },
      { name: "Dalyan, Kaunos and Turtle Beach (day 2)", price: "from €50 per person", note: "Half day, self guided" },
      { name: "Quad bike in the Kayaköy forest (day 4)", price: "€50 single, €65 double" },
      { name: "Tandem paragliding from Babadağ (day 4)", price: "€200 per person", note: "Photos and video included" },
    ],
    departures: weekly("08.05", "16.10", 6, [
      { until: "12.06", dbl: 940 },
      { until: "16.07", dbl: 1040 },
      { until: "11.09", dbl: 1190 },
      { until: "25.09", dbl: 1040 },
      { until: "16.10", dbl: 940 },
    ], 1.6),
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
    portCharge: 30,
    portChargeWhen: "paid when you book",
    heroYacht: "golden-joy",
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
    departures: weekly("15.05", "16.10", 3, [
      { until: "05.06", dbl: 540 },
      { until: "10.07", dbl: 640 },
      { until: "11.09", dbl: 740 },
      { until: "25.09", dbl: 640 },
      { until: "16.10", dbl: 540 },
    ], 1.6),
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
    portCharge: 30,
    portChargeWhen: "paid when you book",
    heroYacht: "optimist",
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
      { name: "Extra night on board in Bodrum (Friday)", price: "on request" },
      { name: "Cleopatra Island entrance", price: "about €15 per person" },
    ],
    departures: weekly("18.05", "19.10", 3, [
      { until: "08.06", dbl: 540 },
      { until: "13.07", dbl: 640 },
      { until: "14.09", dbl: 740 },
      { until: "28.09", dbl: 640 },
      { until: "19.10", dbl: 540 },
    ], 1.6),
  },
  {
    ...trBase,
    slug: "marmaris-fethiye-3-nights",
    title: "Marmaris to Fethiye Mini Cruise",
    short: "3 nights from Marmaris to Fethiye",
    area: "Marmaris, Göcek and Fethiye",
    nights: 3,
    tier: "Mini",
    startPort: "Marmaris",
    endPort: "Fethiye",
    startDay: "Saturday",
    endDay: "Tuesday",
    boarding: "Saturday from 15:00, Marmaris harbour",
    disembark: "Tuesday by 12:00, Fethiye harbour",
    lateArrival: "Arriving after 18:00? Take a taxi to Adaköy Marina and the crew will collect you by tender at no cost.",
    portCharge: 30,
    portChargeWhen: "paid when you book",
    heroYacht: "prenses-esila",
    intro:
      "A one way short cruise from Marmaris to Fethiye. Paradise Island, Ekincik and the Dalyan river, Cleopatra's Bath and Red Island in three relaxed nights, ending in Fethiye on market day.",
    highlights: ["Three nights, Saturday to Tuesday", "Dalyan river and Turtle Beach option", "Cleopatra's Bath in Göcek", "Ends near Dalaman airport"],
    days: [
      fethiyeDays[0],
      fethiyeDays[1],
      fethiyeDays[2],
      { title: "Red Island and Fethiye", text: "Breakfast and a swim at Kızılada, then into Fethiye harbour. Disembarkation by 12:00. Transfers onward or to Dalaman airport can be arranged." },
    ],
    included: trIncluded(3),
    excluded: trExcluded(30),
    extras: [
      { name: "Dalyan, Kaunos and Turtle Beach (day 2)", price: "from €50 per person" },
      { name: "Quad bike in the Kayaköy forest (day 4)", price: "€50 single, €65 double" },
      { name: "Tandem paragliding from Babadağ (day 4)", price: "€200 per person" },
    ],
    departures: weekly("08.05", "16.10", 3, [
      { until: "12.06", dbl: 540 },
      { until: "10.07", dbl: 640 },
      { until: "11.09", dbl: 740 },
      { until: "25.09", dbl: 640 },
      { until: "16.10", dbl: 540 },
    ], 1.6),
  },
  {
    ...trBase,
    slug: "fethiye-marmaris-3-nights",
    title: "Fethiye to Marmaris Mini Cruise",
    short: "3 nights from Fethiye back to Marmaris",
    area: "Fethiye, Göcek and Marmaris",
    nights: 3,
    tier: "Mini",
    startPort: "Fethiye",
    endPort: "Marmaris",
    startDay: "Tuesday",
    endDay: "Friday",
    boarding: "Tuesday from 15:00, Fethiye harbour",
    disembark: "Friday by 12:00, Marmaris harbour",
    portCharge: 30,
    portChargeWhen: "paid when you book",
    heroYacht: "luce-del-mare",
    intro:
      "The return half of the Fethiye week. Board in Fethiye on Tuesday and cruise the islands of the gulf, Göbün, Aşı Bay and Semizce back to Marmaris. The best value cabin cruise of the season.",
    highlights: ["Three nights, Tuesday to Friday", "Islands of the Fethiye gulf", "Quiet bays of Semizce and Kumlubük", "All meals on board"],
    days: [
      { title: "Fethiye to Çığlık Bay", text: "Board in Fethiye harbour in the afternoon (Tuesday is market day) and cruise to the secluded Çığlık Bay for dinner and the night." },
      fethiyeDays[4],
      fethiyeDays[5],
      fethiyeDays[6],
    ],
    included: trIncluded(3),
    excluded: trExcluded(30),
    extras: [{ name: "Extra night on board in Marmaris (Friday)", price: "on request" }],
    departures: weekly("11.05", "19.10", 3, [
      { until: "15.06", dbl: 520 },
      { until: "13.07", dbl: 620 },
      { until: "14.09", dbl: 720 },
      { until: "28.09", dbl: 620 },
      { until: "19.10", dbl: 520 },
    ], 1.6),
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
    heroYacht: "aegean-schatz",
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
    ], 1.5, ["29.05", "05.06", "12.06", "19.06", "26.06", "17.07", "11.09", "18.09"]),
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
    heroYacht: "athena",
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
    ], 1.5, ["19.06", "26.06", "31.07", "04.09", "11.09"]),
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
    heroYacht: "green-ray",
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
    ], 1.5, ["29.05", "05.06", "12.06", "19.06"]),
  },
];

export const getCabinCruise = (slug: string) => cabinCruises.find((c) => c.slug === slug);
export const cabinHref = (c: CabinCruise) => `/cabin-charter/${c.slug}`;
export const fromPrice = (c: CabinCruise) => Math.min(...c.departures.map((d) => d.trp ?? d.dbl), ...c.departures.map((d) => d.dbl));
export const eur = (n: number) => `€${n.toLocaleString("en-US")}`;
export const cabinYear = YEAR;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const prettyDate = (d: string) => {
  const [day, m] = d.split(".").map(Number);
  return `${day} ${MONTHS[m - 1]}`;
};
