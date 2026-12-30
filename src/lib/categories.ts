export type BoatCategory = {
  slug: string; // matches Yacht.category
  path: string;
  label: string; // plural, for menus
  h1: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  points: string[];
};

export const boatCategories: BoatCategory[] = [
  {
    slug: "gulet",
    path: "/gulet-charter",
    label: "Gulets",
    h1: "Gulet Charter: Classic Wooden Boats for a Blue Cruise",
    seoTitle: "Gulet Charter & Gulet Cruises in Turkey, Greece & Croatia",
    seoDescription:
      "Charter a traditional wooden gulet with captain, cook and crew. Compare inspected gulets in Bodrum, Marmaris, Fethiye, Göcek, the Greek islands and Croatia's Dalmatian coast, then ask for this week's price.",
    intro:
      "The gulet is the boat the blue cruise was born on: a hand-built wooden yacht with a wide aft deck for long lunches, big sunbeds at the bow and a crew who cook for you every day. Whether you book a private gulet cruise or charter the boat for your own route, it is the most relaxed way to explore the Turkish coast, the nearby Greek islands and Croatia's Dalmatian coast.",
    points: ["Hand-built wooden hull and teak decks", "Captain, cook and deckhands included", "Wide shaded aft deck for meals", "Best value per guest for families and groups"],
  },
  {
    slug: "motorsailer",
    path: "/motorsailer-charter",
    label: "Motorsailers",
    h1: "Motorsailer Charter: Modern Comfort with Sails",
    seoTitle: "Motorsailer Charter in Turkey, Croatia & Greece | Luxury Blue Cruise",
    seoDescription:
      "Modern motorsailers with large en-suite cabins, jacuzzis and water toys. Charter a crewed motorsailer for your blue cruise in Turkey, Croatia or Greece.",
    intro:
      "A motorsailer keeps the spirit of the gulet but adds a modern design: larger cabins, more glass, smart interiors and often a jacuzzi on the flybridge. It is the choice for guests who want the blue cruise feeling with superyacht comfort. In Turkey, a motor sailer charter usually starts from Bodrum or Marmaris.",
    points: ["Modern design and interiors", "Larger en-suite cabins", "Often a flybridge jacuzzi and water toys", "Professional crew and chef"],
  },
  {
    slug: "motor-yacht",
    path: "/motor-yacht-charter",
    label: "Motor Yachts",
    h1: "Motor Yacht Charter: Speed, Space and Luxury",
    seoTitle: "Luxury Motor Yacht Charter in Turkey, Greece & Croatia",
    seoDescription:
      "Charter a crewed luxury motor yacht and cover more coastline in less time. Large fibreglass yachts with water toys in Bodrum, Marmaris, Rhodes and Split.",
    intro:
      "Motor yachts are the fast, spacious option. They move quickly between bays and islands, so you can see more in one week, and they come with the space, stabilisers and toys you expect from a luxury yacht.",
    points: ["Faster cruising between islands", "Large fibreglass yachts with modern tech", "Jet-skis, seabobs and more", "Ideal for shorter, busier itineraries"],
  },
  {
    slug: "trawler",
    path: "/trawler-charter",
    label: "Trawlers",
    h1: "Trawler Yacht Charter: Cosy, Stable and Easy Going",
    seoTitle: "Trawler Yacht Charter in Fethiye, Göcek & Bodrum | Blue Cruise",
    seoDescription:
      "Trawler yachts for a calm, comfortable blue cruise. Stable, economical boats with flybridge living areas, ideal for couples and small families in Fethiye, Göcek and Bodrum.",
    intro:
      "A trawler is a solid, economical motor boat with a homely feel. It cruises calmly, offers a flybridge for sunset drinks and suits couples and small families who want privacy without the size of a big yacht.",
    points: ["Very stable and comfortable at sea", "Economical cruising", "Flybridge living area", "Perfect for 2 to 10 guests"],
  },
  {
    slug: "catamaran",
    path: "/catamaran-charter",
    label: "Catamarans",
    h1: "Catamaran Charter for Your Blue Cruise",
    seoTitle: "Catamaran Charter in Turkey, Greece & Croatia | Crewed or Bareboat",
    seoDescription:
      "Charter a sailing or power catamaran for your blue cruise. Lots of deck space, stable sailing and shallow anchorages. Ask us for available catamarans.",
    intro:
      "Catamarans give you lots of deck space, very stable sailing and easy access to shallow, quiet bays. They work well for families and friends who like to sail. Tell us your dates and we will send you the catamarans that are free.",
    points: ["Two hulls for stable sailing", "Big deck and trampoline space", "Reaches shallow, quiet bays", "Crewed or bareboat options"],
  },
  {
    slug: "bareboat",
    path: "/bareboat-charter",
    label: "Bareboats",
    h1: "Bareboat Charter: Sail the Coast Yourself",
    seoTitle: "Bareboat Yacht Charter in Turkey, Greece & Croatia",
    seoDescription:
      "Hold a skipper licence? Charter a bareboat sailing yacht or catamaran and plan your own route. Ask us for available bareboats and skipper options.",
    intro:
      "With a bareboat charter you are the skipper. You plan the route and sail the boat yourself, with no crew on board. You need a valid skipper licence, or you can add a professional skipper. Tell us your dates and experience and we will match you with the right boat.",
    points: ["You are the captain", "Plan your own route", "Skipper licence needed, or add a skipper", "Great value for experienced sailors"],
  },
];

export const getCategory = (slug: string) => boatCategories.find((c) => c.slug === slug);

/** Order of boat types in every boat list (Barış, 2026-12-16): crewed gulets first, bareboats last. */
const TYPE_ORDER = ["gulet", "motorsailer", "trawler", "motor-yacht", "catamaran", "bareboat"];
export const typeRank = (category: string) => {
  const i = TYPE_ORDER.indexOf(category);
  return i < 0 ? TYPE_ORDER.length : i;
};
