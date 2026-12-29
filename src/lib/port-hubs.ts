// Regional route hubs: Turkish departure ports that get a full sales page on /itineraries/turkey/{port}.
// Every fact here comes from content already on the site (place guides, cabin cruises, 3-nights page, boat data).

export type PortHub = {
  port: string;
  name: string;
  /** Opening paragraph. Uses "blue cruise from {City}" and "{City} gulet charter". */
  intro: string;
  /** Second paragraph on what the coast around the port offers. */
  coast: string;
  /** Port whose fleet is shown when no boats are based at this port. */
  fleetFrom?: string;
  /** Cabin cruise slugs that board in this port. */
  cabins: string[];
  /** Shown when no cabin cruise boards here: where the nearest ones start. */
  cabinsNear?: string;
  /** Cabin cruises from nearby ports, shown as cards when none board in this port. */
  nearCabins?: string[];
  /** Whether the 3-nights charter page has a programme from this port. */
  threeNights: boolean;
  /** Search questions answered as H2s after "Getting there"; added to the hub FAQPage schema. */
  questions?: { q: string; a: string }[];
  /** Short arrival summary, taken from the place guide. */
  arrival: string;
  /** Local summer weather, from the place guide. */
  weather: string;
  /** Slug of the place guide. */
  guide: string;
  /** Routes from a nearby port that sail this port's waters, shown under the hub's own routes ("port/slug"). */
  nearRoutes?: string[];
  /** H1 and title lead with "Blue Cruise {Name}" (Barış 2026-12-20, Marmaris and Göcek). */
  leadTitle?: boolean;
};

export const portHubs: PortHub[] = [
  {
    port: "bodrum",
    name: "Bodrum",
    intro:
      "Bodrum is the best-known place to start a blue cruise from Turkey's Aegean coast. White houses climb around two bays below the Castle of St Peter, the harbour is lined with classic wooden gulets, and within a few hours you are anchored in a quiet pine bay. A blue cruise from Bodrum can stay in the sheltered Gulf of Gökova, cross to the Greek islands of the North Dodecanese, or sail one way along the coast to Bozburun, Marmaris, Göcek or Fethiye. A Bodrum gulet charter gives your group the whole boat with its captain and crew, and the route is shaped around you.",
    coast:
      "To the east lies the Gulf of Gökova, with Orak Island, the fishing village of Çökertme, the Seven Islands, Longoz and Tuzla bays, Sedir (Cleopatra) Island and English Harbour. To the west, Kos and the islands of the North Dodecanese are a short sail away. Bodrum also has the largest fleet on this site, so there is a wide choice of boat sizes and budgets, up to the [luxury yachts of Turkey](/yacht-charter-turkey) with big crews and water toys.",
    cabins: ["bodrum-gokova-premium-6-nights", "bodrum-gokova-6-nights", "bodrum-karacasogut-3-nights", "bodrum-fethiye-premium-6-nights"],
    threeNights: true,
    arrival:
      "The nearest airport is Milas–Bodrum (BJV), approximately 40 minutes by road from Bodrum town by taxi, private transfer or the Havaş airport shuttle. Gulets board at Bodrum harbour below the castle or at Milta Bodrum Marina, both in the town centre. Your captain confirms the exact berth a few days before departure.",
    weather: "Bodrum has hot, dry summers with daytime temperatures of 30 to 34°C (86–93°F) and a pleasant afternoon breeze.",
    guide: "bodrum",
    questions: [
      {
        q: "Can you charter gulets for a company group or event from Bodrum?",
        a: "Yes. A small company group can charter a single gulet from Bodrum, and larger corporate or event groups can book a tandem charter, where two or more gulets sail the same 7-night Aegean route together. The largest single boats here, [Boreas](/all-boats/boreas) and [Love Boat](/all-boats/love-boat), sleep 36 guests; compare them with others on our page about [large group charters](/collections/large-capacity). For a company retreat or any group quote, give your number of guests and your dates in your [quote request](/get-a-quote).",
      },
      {
        q: "Which Bodrum gulets are right for a group of 12?",
        a: "Look for six cabins. [Bella Mare](/all-boats/bella-mare) is 38 m long with two master and four double cabins and a crew of six, and there are smaller gulets for lower budgets. Compare layouts and weekly prices on our list of [6 cabin gulets](/collections/6-cabin-gulets); for 16 or more guests, see the [8 cabin gulets](/collections/8-cabin-gulets), and for a group of up to 24 there is [Elara 1](/all-boats/elara-1), 42 m with twelve cabins.",
      },
    ],
  },
  {
    port: "marmaris",
    name: "Marmaris",
    intro:
      "Marmaris sits in a deep natural harbour ringed by pine-covered mountains, where the Aegean meets the Mediterranean. Its marinas are a major base for gulets and yachts, which makes it one of the most flexible places to start a blue cruise from Turkey. A blue cruise from Marmaris can head east to Ekincik, Dalyan and Göcek, south into the quiet gulfs of the Bozburun peninsula, or across to the Greek islands of Symi and Rhodes. A Marmaris gulet charter gives your group the whole boat with its crew, on a route you plan with your captain. A Marmaris blue cruise usually boards at Netsel Marina or Marmaris Yacht Marina, about 1.5 hours by road from Dalaman Airport.",
    leadTitle: true,
    coast:
      "The Hisarönü and Yeşilova gulfs around Bozburun and Selimiye are among the most sheltered waters on the coast. Heading east, you reach ancient Loryma at Bozukkale, Serçe Harbour, Ekincik and the Dalyan river, then the Göcek islands. Marmaris also has bareboat sailing yachts and catamarans for experienced sailors.",
    cabins: [],
    cabinsNear: "Karacasöğüt, near Marmaris, and in Bodrum",
    nearCabins: ["karacasogut-bodrum-3-nights", "bodrum-gokova-6-nights"],
    threeNights: true,
    arrival:
      "The nearest airport is Dalaman (DLM), approximately 1.5 hours by road from Marmaris. Milas–Bodrum Airport is approximately 2.5 to 3 hours away. Gulets board at Marmaris harbour, Netsel Marina or Marmaris Yacht Marina. Netsel and the harbour are in the town centre, and Yacht Marina is about 10 minutes by taxi.",
    weather: "Marmaris is one of the warmest places on the coast, with summer temperatures of 32 to 36°C (90–97°F), and the bay is sheltered from strong winds.",
    guide: "marmaris",
    questions: [
      {
        q: "Which gulets in Marmaris have 4 cabins?",
        a: "Two of our Marmaris gulets have four cabins for eight guests: [Mio Vento](/all-boats/mio-vento), 26 m and refitted in 2025, and [Blu Dream](/all-boats/blu-dream), 25 m. For the same size from other ports, compare all [4 cabin gulets in Turkey](/collections/4-cabin-gulets).",
      },
      {
        q: "Which Marmaris gulets are right for a group of 12 to 18?",
        a: "For 12 guests, [Prenses Esila](/all-boats/prenses-esila) has six en-suite cabins, two of them triples. For 16 to 18, [Kaptan Mehmet Bugra](/all-boats/kaptan-mehmet-bugra) and [Gumus 1](/all-boats/gumus-1) each have eight cabins. To see boats from other ports as well, compare all [gulets with 6 cabins](/collections/6-cabin-gulets) or [with 8 cabins](/collections/8-cabin-gulets).",
      },
    ],
  },
  {
    port: "fethiye",
    name: "Fethiye",
    intro:
      "Fethiye is a lively harbour town on the Lycian coast, set in a wide bay full of islands, with ancient rock tombs above the town and the Blue Lagoon of Ölüdeniz a short drive away. A blue cruise from Fethiye can sail west through the Göcek islands, east to Kalkan, Kaş and the Sunken City of Kekova, or one way along the coast to Marmaris, Bozburun or Bodrum. A Fethiye gulet charter gives your group the whole boat with its captain and crew, and it is close to Dalaman airport.",
    coast:
      "West of Fethiye are the Yassıca islands, Tersane Island and Cleopatra's Bath in the Gulf of Göcek. To the east are Gemiler (St. Nicholas) Island, Butterfly Valley, Kalkan and Kaş, then the Kekova region with Simena castle and the ruins under the sea. The town's fish market and Tuesday market are close to the harbour.",
    cabins: [],
    cabinsNear: "Bodrum",
    nearCabins: ["bodrum-fethiye-premium-6-nights", "bodrum-gokova-6-nights"],
    threeNights: true,
    questions: [
      {
        q: "Can you do a one-way gulet cruise from Fethiye to Kaş?",
        a: "A one-way gulet cruise from Fethiye to Kaş is possible only if we find a boat willing to sail one way, so it cannot be guaranteed for every date. Most boats return to Fethiye, which is why our set week is a round trip that still reaches Kaş, Kalkan and Kekova. See the [Fethiye, Kaş and Kekova route](/itineraries/turkey/fethiye/from-fethiye-to-kas-kalkan-kekova-and-return-to-fethiye).",
      },
      {
        q: "How long does it take to sail from Fethiye to Göcek?",
        a: "On our gulet route, sailing one way from Fethiye to Göcek takes seven nights, with a swim stop and a night in a different bay each day. On the way you pass Ölüdeniz, [Gemiler Island](/places-to-visit/turkey/gemiler-island), Cold Water Bay and the bays of the Göcek gulf before you disembark in Göcek harbour. See the [Fethiye to Göcek route](/itineraries/turkey/fethiye/from-fethiye-to-gocek).",
      },
      {
        q: "Can we visit the 12 Islands on a gulet from Fethiye?",
        a: "Yes. Our Fethiye to Göcek Islands round trip spends most of the week among the 12 Islands, with stops at the Yassıca Islands, Tersane Island, Cleopatra's Bath, Sarsala and Bedri Rahmi. It starts with Ölüdeniz and [Gemiler Island (St Nicholas Island)](/places-to-visit/turkey/gemiler-island) and returns to Fethiye. See the [12 Islands route from Fethiye](/itineraries/turkey/fethiye/from-fethiye-to-gocek-islands-and-return-to-fethiye).",
      },
      {
        q: "What is the nearest airport to Fethiye?",
        a: "The nearest airport to Fethiye is Dalaman Airport (DLM), approximately 50 minutes away by road. Taxis and private transfers run between the airport and the town. Gulets board at Fethiye harbour or Ece Marina on the seafront promenade, within walking distance of the centre, and your captain confirms the exact berth before departure.",
      },
    ],
    arrival:
      "The nearest airport is Dalaman (DLM), approximately 50 minutes by road from Fethiye. Gulets board at Fethiye harbour or Ece Marina on the seafront promenade, within walking distance of the centre and the fish market.",
    weather: "Fethiye has hot summers with 32 to 36°C (90–97°F), and the sea is warm from late May to October.",
    guide: "fethiye",
  },
  {
    port: "bozburun",
    name: "Bozburun",
    intro:
      "Bozburun is a small fishing village at the tip of a rugged peninsula south-west of Marmaris, famous for its master gulet builders. Its quiet harbour, the nearby village of Selimiye and the remote bays of the Hisarönü Gulf make it one of the most authentic and peaceful places to start. A blue cruise from Bozburun can circle the sheltered gulfs, cross to the South Dodecanese, or sail one way to Marmaris, Göcek, Fethiye or Bodrum. A Bozburun gulet charter suits groups who want calm water and village life rather than a busy marina.",
    coast:
      "The Hisarönü and Yeşilova gulfs are well sheltered, with pine-clad hills and small villages such as Selimiye and Orhaniye. To the south, Symi and Rhodes are within reach on a cross-border route.",
    fleetFrom: "marmaris",
    cabins: [],
    cabinsNear: "Karacasöğüt, near Marmaris, and in Bodrum",
    nearCabins: ["karacasogut-bodrum-3-nights", "bodrum-gokova-6-nights"],
    threeNights: false,
    arrival:
      "The nearest airport is Dalaman (DLM), approximately 2 hours by road from Bozburun. From Milas–Bodrum Airport the drive takes approximately 2.5 hours. The last stretch from Marmaris winds along the peninsula. Gulets board in Bozburun's small village harbour, where the boats moor right in front of the cafés.",
    weather: "Summers in Bozburun are hot and dry with 30 to 34°C (86–93°F) and a fresh breeze from the sea, and the bays of the Hisarönü Gulf are well sheltered.",
    guide: "bozburun",
  },
  {
    port: "gocek",
    name: "Göcek",
    intro:
      "Göcek is a small, stylish yachting village at the head of the Gulf of Fethiye, about 25 minutes from Dalaman Airport. Six marinas, calm water and the 12 Islands on its doorstep make it one of the easiest and most sheltered places to start, especially for families. A blue cruise from Göcek can stay among the islands and bays of the gulf, or sail east along the Lycian coast to Kaş and Kekova. A Göcek gulet charter gives your group the whole boat with its captain and crew, with the shortest airport transfer of any major port in Turkey. A Göcek blue cruise boards at one of the village marinas, such as D-Marin Göcek or Skopea Marina.",
    leadTitle: true,
    nearRoutes: ["fethiye/from-fethiye-to-gocek-islands-and-return-to-fethiye", "fethiye/from-fethiye-to-gocek"],
    coast:
      "The 12 Islands include the Yassıca Islands with their shallow turquoise water, Tersane Island with its old ruins, Cleopatra's Bath with its sunken Roman remains, and the sheltered bays of Göbün, Sarsala and Bedri Rahmi. To the west, the Dalyan river and its rock tombs are an easy trip from Ekincik.",
    cabins: [],
    cabinsNear: "Bodrum",
    nearCabins: ["bodrum-gokova-6-nights", "bodrum-karacasogut-3-nights"],
    threeNights: true,
    questions: [
      {
        q: "What boat trips can you take from Göcek?",
        a: "From Göcek you can take a day boat trip around the 12 Islands, a private 3 night charter, easiest in spring or autumn, or a full week by gulet. The calm, sheltered islands also suit a shorter family charter of 4 or 5 nights, on boats that accept one. A week usually combines the Yassıca Islands, Tersane Island and Cleopatra's Bath with Fethiye, or sails east towards Kaş and Kekova. See the [Göcek to Kaş and Kekova route](/itineraries/turkey/gocek/from-gocek-to-kas-and-kekova).",
      },
      {
        q: "Why do so many gulet cruises start in Göcek?",
        a: "Mainly because Göcek is close to Dalaman Airport, about 25 minutes by road, and opens straight onto the sheltered bays of the 12 Islands, where the sea stays calm. Six marinas make boarding easy. Marina entry in Göcek is extra on many boats, and your offer shows whether it applies. Compare the [routes from Göcek](/itineraries/turkey/gocek/from-gocek-to-gocek).",
      },
      {
        q: "Which Göcek route suits a relaxed week with short sailing days?",
        a: "The round trip from Göcek suits a relaxed week best. The 12 Islands lie close together, so on most days you are only about an hour under way between the Yassıca Islands, Tersane Island, Cleopatra's Bath, Göbün and Sarsala, with calm, sheltered water for swimming in between. For ideas ashore, read our [Göcek travel tips](/places-to-visit/turkey/gocek).",
      },
      {
        q: "Which bays near Göcek are worth a stop?",
        a: "The best-loved stops near Göcek are the [Yassıca Islands](/places-to-visit/turkey/yassica-islands) for shallow turquoise water, [Tersane Island](/places-to-visit/turkey/tersane-island) for its ruins, [Cleopatra's Bath](/places-to-visit/turkey/cleopatras-bath), and the quiet [Sarsala](/places-to-visit/turkey/sarsala-bay) and [Bedri Rahmi](/places-to-visit/turkey/bedri-rahmi-bay) bays. All of them are within a short sail of each other, so a week from Göcek can include most of them. From Ekincik you can also visit [Dalyan](/places-to-visit/turkey/dalyan).",
      },
    ],
    arrival:
      "The nearest airport is Dalaman (DLM), approximately 25 minutes by road from Göcek, the shortest airport transfer of any major gulet port in Turkey. Gulets board at one of Göcek's marinas, such as D-Marin Göcek, Skopea Marina or the municipal quay, all within walking distance of the village centre.",
    weather: "Göcek has hot summers of 32 to 36°C (90–97°F) and very calm seas, as the gulf is protected from strong winds. The water stays warm well into October.",
    guide: "gocek",
  },
];

export const getPortHub = (country: string, port: string) =>
  country === "turkey" ? portHubs.find((h) => h.port === port) : undefined;
