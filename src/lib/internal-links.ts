import { getCategory } from "@/lib/categories";
import { collectionHref, collections } from "@/lib/collections";
import { cabinCruises, cabinHref, type CabinCruise } from "@/lib/cabin-cruises";
import { countryName, getPlace, places, placeHref, portName, portsIn, type Place, type Yacht } from "@/lib/content";
import { posts, postHref, type Post } from "@/lib/blog";

export type ExploreLink = { pre?: string; text: string; href: string; post?: string };
type Anchor = Omit<ExploreLink, "href">;

// Pick a stable variant per page so anchors differ across pages instead of repeating one exact phrase sitewide.
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const pick = <T,>(seed: string, list: T[]) => list[hash(seed) % list.length];

const ascii = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
const placeFor = (country: string, slugOrName: string): Place | undefined => getPlace(country, ascii(slugOrName));
const hasPortPage = (country: string, port: string) => portsIn(country).includes(port);

/** Home page targets "blue cruise"; inner pages point to it with natural variations. */
const homeLink = (seed: string): ExploreLink => ({
  href: "/",
  ...pick<Anchor>(seed, [
    { pre: "New to sailing holidays? Start with our guide to a ", text: "private blue cruise", post: "." },
    { pre: "See how a ", text: "blue cruise holiday", post: " works, from first question to the last swim stop." },
    { pre: "Browse every boat and route on our ", text: "blue cruise", post: " home page." },
    { pre: "Plan the whole trip on our ", text: "blue cruise charter", post: " overview." },
  ]),
});

const countryHub = (country: string, seed: string): Anchor => {
  const c = countryName(country);
  const variants: Record<string, Anchor[]> = {
    turkey: [
      { pre: "Compare all ", text: "7-night gulet itineraries in Turkey", post: "." },
      { pre: "See every ", text: "Turkey blue cruise itinerary", post: ", from Bodrum to Fethiye." },
      { pre: "Read the day-by-day plans on our ", text: "Turkish blue cruise routes", post: " page." },
    ],
    greece: [
      { pre: "Compare the ", text: "Greek island gulet routes", post: " in the Dodecanese." },
      { pre: "See every plan for a ", text: "blue cruise in Greece", post: "." },
    ],
    croatia: [
      { pre: "Compare the ", text: "gulet cruise routes in Croatia", post: " from Split and Dubrovnik." },
      { pre: "See every ", text: "Croatia gulet itinerary", post: " we offer." },
    ],
  };
  return pick(seed, variants[country] ?? [{ pre: "See all routes in ", text: c, post: "." }]);
};

const categoryHub = (category: string, country: string, seed: string): ExploreLink | undefined => {
  const cat = getCategory(category);
  if (!cat) return undefined;
  const c = countryName(country);
  const byCat: Record<string, Anchor[]> = {
    gulet: [
      { pre: "Compare more boats for a ", text: "gulet charter", post: " in Turkey, Greece and Croatia." },
      { pre: "Prefer a classic wooden boat? See our ", text: "gulets for private charter", post: "." },
      { pre: "See every ", text: `gulet charter in ${c}`, post: " and beyond." },
    ],
    motorsailer: [
      { pre: "See more ", text: "motorsailer charters", post: ", gulets with modern comfort." },
      { pre: "Compare every ", text: "luxury motorsailer", post: " in our fleet." },
    ],
    "motor-yacht": [
      { pre: "Want more speed? Compare our ", text: "motor yacht charter", post: " fleet." },
      { pre: "See every ", text: "luxury motor yacht for charter", post: "." },
    ],
    trawler: [
      { pre: "See more ", text: "trawler yachts for charter", post: ", stable and easy going." },
      { pre: "Compare all ", text: "trawler charters", post: " in Fethiye, Göcek and Bodrum." },
    ],
    catamaran: [
      { pre: "Compare every ", text: "catamaran charter", post: ", crewed or bareboat." },
      { pre: "See more ", text: "sailing catamarans", post: " for families." },
    ],
    bareboat: [
      { pre: "Have a licence? See every ", text: "bareboat charter", post: " yacht." },
      { pre: "Compare more ", text: "bareboat sailing yachts", post: " in Marmaris." },
    ],
  };
  const list = byCat[category];
  return list ? { ...pick(seed, list), href: cat.path } : { text: cat.label, href: cat.path };
};

/** Cabin counts that have their own comparison page at /collections/{n}-cabin-gulets. */
const CABIN_SIZES = [
  { n: 4, cabins: "four", guests: "eight" },
  { n: 6, cabins: "six", guests: "twelve" },
  { n: 8, cabins: "eight", guests: "sixteen" },
];

export function boatLinks(y: Yacht): ExploreLink[] {
  const out: ExploreLink[] = [];
  const port = portName(y.port);
  const cat = categoryHub(y.category, y.country, y.slug);
  if (cat) out.push(cat);
  const place = placeFor(y.country, y.port);
  if (place) out.push(pick(y.slug + "p", [
    { pre: "Find out what to see and where to swim around ", text: port, post: ".", href: placeHref(place) },
    TRAVEL_PORTS.includes(place.slug)
      ? { ...guideAnchor(port, hash(y.slug)), href: placeHref(place) }
      : { pre: "Read our ", text: `${port} travel guide`, post: " before you sail.", href: placeHref(place) },
    { pre: "Discover the best bays near ", text: port, post: ".", href: placeHref(place) },
  ]));
  if (hasPortPage(y.country, y.port)) out.push(pick(y.slug + "r", [
    { pre: "Pick a route: see the ", text: `blue cruise routes from ${port}`, post: ".", href: `/itineraries/${y.country}/${y.port}` },
    { pre: "See where you can sail on a week ", text: `from ${port}`, post: ".", href: `/itineraries/${y.country}/${y.port}` },
  ]));
  else out.push({ ...countryHub(y.country, y.slug), href: `/itineraries/${y.country}` });
  const col = collections.find((c) => c.boats.includes(y.slug));
  if (col?.slug === "large-capacity") out.push(pick(y.slug + "l", [
    { pre: "Travelling with a big party? Compare all ", text: "yachts for large groups", post: ".", href: collectionHref(col) },
    { pre: "See her next to our other ", text: "large group gulets", post: ", with weekly prices.", href: collectionHref(col) },
    { pre: "Not sure about the size? Read our guide to ", text: "large group yacht charter", post: ".", href: collectionHref(col) },
    { pre: "Compare more ", text: "gulets with 7 or more cabins", post: ".", href: collectionHref(col) },
  ]));
  else if (col) out.push({ pre: `${y.name} is part of our `, text: col.title, post: " collection.", href: collectionHref(col) });
  // Every crewed boat with four, six or eight cabins points to the comparison page for its size, with rotating anchors.
  const size = CABIN_SIZES.find((k) => collections.some((c) => c.slug === `${k.n}-cabin-gulets` && c.boats.includes(y.slug)));
  if (size && col?.slug !== `${size.n}-cabin-gulets`) {
    const href = `/collections/${size.n}-cabin-gulets`;
    out.push(pick(y.slug + size.n, [
      { pre: "Compare her with other ", text: `${size.n} cabin gulets`, post: ".", href },
      { pre: "See more ", text: `boats with ${size.cabins} cabins in Turkey`, post: ", with weekly prices.", href },
      { pre: `Travelling as ${size.guests}? Compare every `, text: `${size.n} cabin boat`, post: " side by side.", href },
    ]));
  }
  if (y.country === "turkey" && ["gulet", "motorsailer", "trawler"].includes(y.category))
    out.push(pick(y.slug + "s", [
      { pre: "Short on time? Ask about a ", text: "3 night gulet charter", post: ".", href: "/3-nights-charter" },
      { pre: "Only have a long weekend? See our ", text: "short blue cruise breaks", post: ".", href: "/3-nights-charter" },
      { pre: "Many boats also sail ", text: "3 or 4 night cruises", post: " in spring and autumn.", href: "/3-nights-charter" },
    ]));
  // Only Boreas sails cabin cruises (on set dates), so no other boat page mentions them.
  if (y.slug === "boreas")
    out.push({ pre: "On set dates Boreas also sails ", text: "weekly cabin cruises", post: ", where you book a single cabin.", href: "/cabin-charter" });
  return out.slice(0, 6);
}

export function placeLinks(p: Place): ExploreLink[] {
  const out: ExploreLink[] = [];
  const port = ({ gokova: "bodrum", kas: "fethiye", bozburun: "marmaris" } as Record<string, string>)[p.slug] ?? p.slug;
  out.push({ ...countryHub(p.country, p.slug), href: `/itineraries/${p.country}` });
  if (p.country === "turkey")
    out.push({ pre: "Planning the whole trip? Start with our ", text: "blue cruise in Turkey guide", post: ".", href: "/places-to-visit/turkey" });
  if (hasPortPage(p.country, p.slug))
    out.push({ pre: "Read day-by-day plans for ", text: `gulet routes from ${p.name}`, post: ".", href: `/itineraries/${p.country}/${p.slug}` });
  out.push(pick(p.slug, [
    { pre: "Compare boats for a ", text: `${p.name} gulet charter`, post: ".", href: "/gulet-charter" },
    { pre: "Most guests explore ", text: `${p.name} by gulet`, post: ", a classic wooden boat with crew.", href: "/gulet-charter" },
  ]));
  // No cabin cruise from this port (e.g. Marmaris and Fethiye in 2027): point Turkish places to the Bodrum one.
  const cabin =
    cabinCruises.find((c) => ascii(c.startPort) === port || ascii(c.startPort) === p.slug) ??
    (p.country === "turkey" ? cabinCruises.find((c) => c.slug === "bodrum-gokova-6-nights") : undefined);
  if (cabin) out.push({ pre: "Travelling as two? Join a ", text: `cabin cruise from ${cabin.startPort}`, post: ".", href: cabinHref(cabin) });
  // Link the next place in the same country, so the places form a loop and none is left out.
  const inCountry = places.filter((x) => x.country === p.country && !x.isCountry);
  const s = inCountry[(inCountry.findIndex((x) => x.slug === p.slug) + 1) % inCountry.length];
  if (s && s.slug !== p.slug) out.push({ pre: "Many routes also stop at ", text: s.name, post: ", worth a look while you plan.", href: placeHref(s) });
  const post = posts[hash(p.slug) % posts.length];
  out.push({ pre: "Before you book, read ", text: post.title.replace(/[.:]$/, ""), post: " on our blog.", href: postHref(post) });
  out.push(homeLink(p.slug));
  return out.slice(0, 6);
}

export function cabinLinks(c: CabinCruise): ExploreLink[] {
  const out: ExploreLink[] = [];
  out.push(pick(c.slug, [
    { pre: "See all dates and prices for every ", text: "cabin charter", post: " this season.", href: "/cabin-charter" },
    { pre: "Compare the other ", text: "cabin cruises in Turkey and Greece", post: ".", href: "/cabin-charter" },
  ]));
  const country = c.region === "Greece" ? "greece" : "turkey";
  const place = placeFor(country, c.startPort);
  if (place) out.push({ pre: "Arriving early? Read our guide to ", text: c.startPort, post: ".", href: placeHref(place) });
  if (country === "turkey") out.push({ pre: "Prefer the whole boat for your group? See the ", text: "private 3 night gulet charter", post: ".", href: "/3-nights-charter" });
  out.push(pick(c.slug + "g", [
    { pre: "Or charter a whole boat: compare our ", text: "private gulets", post: ".", href: "/gulet-charter" },
    { pre: "For a private group, a ", text: "gulet charter", post: " can follow a similar route.", href: "/gulet-charter" },
  ]));
  out.push({ ...countryHub(country, c.slug), href: `/itineraries/${country}` });
  return out.slice(0, 5);
}

export function postLinks(p: Post): ExploreLink[] {
  const i = posts.indexOf(p);
  const lists: ExploreLink[][] = [
    [homeLink(p.slug), { ...countryHub("turkey", p.slug), href: "/itineraries/turkey" }, { ...categoryHub("gulet", "turkey", p.slug)!, href: "/gulet-charter" }],
    [{ pre: "Ready to compare boats? Browse ", text: "all yachts for charter", post: ".", href: "/all-boats" }, { pre: "On a shorter trip? See the ", text: "3 night blue cruise", post: " options.", href: "/3-nights-charter" }, homeLink(p.slug + "h")],
    [{ pre: "Sharing a boat with others? A ", text: "cabin charter blue cruise", post: " is the easy way in.", href: "/cabin-charter" }, { ...countryHub("greece", p.slug), href: "/itineraries/greece" }, { ...categoryHub("gulet", "turkey", p.slug)!, href: "/gulet-charter" }],
  ];
  return [...lists[i % lists.length], { pre: "Still deciding? Read ", text: "what a blue cruise is", post: " and what it includes.", href: "/what-is-a-blue-cruise" }];
}

/** Ports whose travel guide owns the "{Port} travel" phrase. */
export const TRAVEL_PORTS = ["bodrum", "marmaris", "gocek", "fethiye"];

/**
 * One body link to a port's travel guide. Anchors rotate by the page's position among the pages of that port,
 * so the exact "{Port} travel" anchor is at most one in four.
 */
export function guideAnchor(name: string, i: number): Anchor {
  const list: Anchor[] = [
    { pre: "Before you board, read our ", text: `${name} travel guide`, post: " for food, markets and sights." },
    { pre: "Arriving a day early? See our ", text: `travel tips for ${name}`, post: "." },
    { pre: "Have time before you sail? Here are the best ", text: `things to do in ${name}`, post: "." },
    { pre: "Planning your ", text: `${name} travel`, post: "? Our guide covers getting there, what to see and where gulets board." },
  ];
  return list[((i % list.length) + list.length) % list.length];
}
