import routesData from "@/content/routes.json";
import placesData from "@/content/places.json";
import countryIntros from "@/content/itinerary-countries.json";

export type RouteDay = { day: number; title: string; text: string };
export type Route = {
  slug: string;
  country: string;
  port: string;
  startPort: string;
  endPort: string;
  via: string | null;
  nights: number;
  roundTrip: boolean;
  name: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  days: RouteDay[];
  /** Search questions answered on the route page as H2s, with FAQPage schema. */
  questions?: { q: string; a: string }[];
};
export type Place = {
  slug: string;
  country: string;
  isCountry: boolean;
  name: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  body: string;
  /** `more` is extra markdown shown under the answer (clipped with "Show more"); `schema: false` keeps an item out of the FAQPage; `body: true` shows it as an H3 inside the matching body section instead of the FAQ list. */
  faq: { q: string; a: string; more?: string; schema?: boolean; body?: boolean }[];
};

export const routes = routesData as Route[];
export const places = placesData as Place[];

export const countries = [
  { slug: "turkey", name: "Turkey" },
  { slug: "greece", name: "Greece" },
  { slug: "croatia", name: "Croatia" },
] as const;

const PORT_NAMES: Record<string, string> = { gocek: "Göcek" };
export const portName = (p: string) => PORT_NAMES[p] ?? p.charAt(0).toUpperCase() + p.slice(1);
export const countryName = (c: string) => countries.find((x) => x.slug === c)?.name ?? c;

export const countryIntro = (c: string) => (countryIntros as Record<string, string>)[c] ?? "";

export const routesIn = (country: string, port?: string) =>
  routes.filter((r) => r.country === country && (!port || r.port === port));

export const portsIn = (country: string) => [...new Set(routesIn(country).map((r) => r.port))];

export const routeHref = (r: Route) => `/itineraries/${r.country}/${r.port}/${r.slug}`;

export const getRoute = (country: string, port: string, slug: string) =>
  routes.find((r) => r.country === country && r.port === port && r.slug === slug);

export const placeHref = (p: Place) => (p.isCountry ? `/places-to-visit/${p.country}` : `/places-to-visit/${p.country}/${p.slug}`);
export const placesIn = (country: string) => places.filter((p) => p.country === country && !p.isCountry);
export const getCountryPlace = (country: string) => places.find((p) => p.isCountry && p.country === country);
export const getPlace = (country: string, slug: string) =>
  places.find((p) => !p.isCountry && p.country === country && p.slug === slug);

import yachtsData from "@/content/yachts.json";
import { isFocusBoat } from "@/lib/boat-focus";
import { typeRank } from "@/lib/categories";
import { turkeyOnlySeason, visitsGreece } from "@/lib/turkey-only";

export type Yacht = {
  slug: string;
  name: string;
  country: string;
  port: string;
  cabins: number | null;
  cabinsLabel: string;
  lengthM: number | null;
  guests: number | null;
  type: string;
  /** Word used instead of `type` in the page title and H1 only (e.g. "Yacht" where people search "{name} yacht"). Type stays in specs and schema. */
  headingType?: string;
  /** Hand-written title and meta description for the boat page, used instead of the generated ones. */
  seoTitle?: string;
  seoDescription?: string;
  source: string | null;
  images: string[];
  category: string;
  summary?: string;
  miryaUrl?: string;
};
// Boats with real photos first, so lists look alive.
// Most luxurious first: boats with photos, then longest, then most cabins.
const yachtSize = (y: Yacht) => y.lengthM ?? (y.cabins ?? (parseInt(y.cabinsLabel, 10) || 0)) * 4;
// Name-search priority boats (src/content/boat-focus.json) come first among boats with photos.
// Boat type order comes before everything else: gulets first, bareboats last.
export const byLuxury = (a: Yacht, b: Yacht) =>
  typeRank(a.category) - typeRank(b.category) ||
  Number(b.images.length > 0) - Number(a.images.length > 0) ||
  Number(isFocusBoat(b.slug)) - Number(isFocusBoat(a.slug)) ||
  yachtSize(b) - yachtSize(a) ||
  (b.cabins ?? 0) - (a.cabins ?? 0);
export const yachts = (yachtsData as Yacht[]).toSorted(byLuxury);
export const getYacht = (slug: string) => yachts.find((y) => y.slug === slug);
export const yachtHref = (y: Yacht) => `/all-boats/${y.slug}`;

/** Yachts for a place or route: same port first, then same country. */
export function yachtsNear(country: string, port?: string, limit = 6) {
  const inCountry = yachts.filter((y) => y.country === country);
  const atPort = port ? inCountry.filter((y) => y.port === port) : [];
  const rest = inCountry.filter((y) => !atPort.includes(y));
  // Same port first, luxury order inside (yachts is pre-sorted); boats with photos before those without.
  // Then prefer a spread of sizes so the visitor sees options.
  const hasPhoto = (y: Yacht) => Number(y.images.length > 0);
  const pick = [...atPort, ...rest].toSorted((a, b) => typeRank(a.category) - typeRank(b.category) || hasPhoto(b) - hasPhoto(a));
  const out: Yacht[] = [];
  for (const y of pick) if (out.length < limit && !out.some((o) => o.cabinsLabel === y.cabinsLabel && out.length < 3)) out.push(y);
  for (const y of pick) if (out.length < limit && !out.includes(y)) out.push(y);
  return out;
}

/** Ports without their own fleet borrow boats from the nearest base. */
const nearestBase: Record<string, string> = { bozburun: "marmaris", gocek: "fethiye" };
const crewed = (y: Yacht) => y.category !== "bareboat" && y.category !== "catamaran";
const routeBoatCache = new Map<string, Map<string, Yacht[]>>();

/**
 * Boats to feature on a route page. Every route in a country gets its own boats, so pages do not repeat
 * each other: boats from the route's home port are dealt out in turn (keeping a mix of sizes on each page),
 * and routes whose port runs short are topped up with boats no other route uses yet.
 */
export function boatsForRoute(r: Route, perRoute = 3): Yacht[] {
  let byRoute = routeBoatCache.get(r.country);
  if (!byRoute) {
    byRoute = new Map();
    const fleet = yachts.filter((y) => y.country === r.country && crewed(y) && y.images.length > 0);
    const base = (port: string) => nearestBase[port] ?? port;
    const used = new Set<string>();
    const countryRoutes = routesIn(r.country);
    // Boats that stay in Turkish waters this season are never offered on a Greek islands route.
    const fits = (y: Yacht, x: Route) => !(turkeyOnlySeason(y.slug) && visitsGreece(x));
    const ports = [...new Set(countryRoutes.map((x) => base(x.port)))];
    for (const port of ports) {
      const rs = countryRoutes.filter((x) => base(x.port) === port);
      const local = fleet.filter((y) => base(y.port) === port);
      rs.forEach((x, i) => {
        const picks = local.filter((y, k) => k % rs.length === i && fits(y, x)).slice(0, perRoute);
        picks.forEach((y) => used.add(y.slug));
        byRoute!.set(x.slug, picks);
      });
    }
    for (const x of countryRoutes) {
      const picks = byRoute.get(x.slug)!;
      for (const y of fleet) {
        if (picks.length >= perRoute) break;
        if (!used.has(y.slug) && fits(y, x)) {
          picks.push(y);
          used.add(y.slug);
        }
      }
      // Fleet exhausted: fall back to the usual nearby boats.
      for (const y of yachtsNear(x.country, x.port, perRoute * 3)) if (picks.length < perRoute && !picks.includes(y) && fits(y, x)) picks.push(y);
    }
    routeBoatCache.set(r.country, byRoute);
  }
  return byRoute.get(r.slug) ?? yachtsNear(r.country, r.port, perRoute);
}
