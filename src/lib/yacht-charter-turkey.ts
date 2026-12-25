import { yachts, type Yacht } from "@/lib/content";
import { getPrice } from "@/lib/prices";
import { median } from "@/lib/price-index";
import { getTerms } from "@/lib/charter-terms";

/**
 * Data for /yacht-charter-turkey (the "yacht charter turkey" / "luxury yacht charter turkey" money page, Barış 2026-12-17).
 * Nothing is typed by hand: counts and prices come from yachts.json and prices.json, so the page follows every boat update.
 */
export const YACHT_TURKEY_HREF = "/yacht-charter-turkey";
export const YACHT_TURKEY_YEAR = 2027;

/** Ports with their own fleet, in the order the page shows them. */
export const TURKEY_PORTS = ["bodrum", "marmaris", "fethiye", "gocek"] as const;

/** Weekly price range of one boat (lowest and highest period), or null when it has no price list. */
export function weekRange(slug: string) {
  const p = getPrice(slug);
  const all = p?.rows.map((r) => r.price).filter((x): x is number => !!x) ?? [];
  return all.length ? { low: Math.min(...all), high: Math.max(...all) } : null;
}

export const turkeyFleet = yachts.filter((y) => y.country === "turkey");
const priced = (ys: Yacht[]) =>
  ys.flatMap((y) => {
    const r = weekRange(y.slug);
    return r ? [{ y, ...r }] : [];
  });

export type TypeStat = { category: string; count: number; priced: number; from: number | null; medLow: number | null; medHigh: number | null; top: number | null; maxGuests: number | null };

/** One line per boat type in Turkey: boat count, lowest weekly price, median low / high season week, top price. */
export function typeStats(): TypeStat[] {
  const cats = [...new Set(turkeyFleet.map((y) => y.category))];
  return cats.map((category) => {
    const ys = turkeyFleet.filter((y) => y.category === category);
    const p = priced(ys);
    const guests = ys.map((y) => y.guests ?? 0).filter(Boolean);
    return {
      category,
      count: ys.length,
      priced: p.length,
      from: p.length ? Math.min(...p.map((x) => x.low)) : null,
      medLow: p.length ? median(p.map((x) => x.low)) : null,
      medHigh: p.length ? median(p.map((x) => x.high)) : null,
      top: p.length ? Math.max(...p.map((x) => x.high)) : null,
      maxGuests: guests.length ? Math.max(...guests) : null,
    };
  });
}

/** Boats of one port: counts by type, lowest weekly price per type, and the boats to show as cards. */
export function portStats(port: string, cards = 3) {
  const ys = turkeyFleet.filter((y) => y.port === port);
  const cats = [...new Set(ys.map((y) => y.category))];
  const types = cats.map((category) => {
    const p = priced(ys.filter((y) => y.category === category));
    return { category, count: ys.filter((y) => y.category === category).length, from: p.length ? Math.min(...p.map((x) => x.low)) : null };
  });
  // Cards: one boat of each crewed type first (yachts is already in luxury order), so every port shows its range.
  const withPhoto = ys.filter((y) => y.images.length > 0 && weekRange(y.slug) && y.category !== "bareboat" && y.category !== "catamaran");
  const show: Yacht[] = [];
  for (const c of cats) {
    const first = withPhoto.find((y) => y.category === c);
    if (first && show.length < cards) show.push(first);
  }
  for (const y of withPhoto) if (show.length < cards && !show.includes(y)) show.push(y);
  return { count: ys.length, types, show };
}

/** Luxury yachts: crewed boats in Turkey whose top week is at least €40,000, most expensive first. */
export function luxuryYachts(limit = 9) {
  return priced(turkeyFleet.filter((y) => y.images.length > 0 && y.category !== "bareboat" && y.category !== "catamaran"))
    .filter((x) => x.high >= 40000)
    .toSorted((a, b) => b.high - a.high)
    .map((x) => ({ ...x, apa: getTerms(x.y).apa }))
    .slice(0, limit);
}

/** Turkish gulets with 6 to 8 cabins: how many we list and how many guests they sleep, for the 10–14 guest question. */
export function groupGulets() {
  const cab = (y: Yacht) => y.cabins ?? (parseInt(y.cabinsLabel, 10) || 0);
  const ys = turkeyFleet.filter((y) => y.category === "gulet" && cab(y) >= 6 && cab(y) <= 8 && (y.guests ?? 0) > 0);
  const g = ys.map((y) => y.guests as number);
  return { count: ys.length, low: Math.min(...g), high: Math.max(...g) };
}

/** Headline numbers for the hero and the first answer. */
export function fleetSummary() {
  const crewed = turkeyFleet.filter((y) => y.category !== "bareboat" && y.category !== "catamaran");
  const p = priced(crewed);
  return {
    total: turkeyFleet.length,
    crewed: crewed.length,
    from: Math.min(...p.map((x) => x.low)),
    top: Math.max(...p.map((x) => x.high)),
    medLow: median(p.map((x) => x.low)),
    medHigh: median(p.map((x) => x.high)),
    luxuryCount: p.filter((x) => x.high >= 40000).length,
    maxGuests: Math.max(...crewed.map((y) => y.guests ?? 0)),
  };
}

/** One photo per boat type for the type cards: the best-priced Turkish boat of that type that has photos. */
export function typePhoto(category: string) {
  const ys = turkeyFleet.filter((y) => y.category === category && y.images.length > 0);
  return ys.toSorted((a, b) => (weekRange(b.slug)?.high ?? 0) - (weekRange(a.slug)?.high ?? 0))[0];
}
