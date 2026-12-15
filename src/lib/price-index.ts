import { yachts, type Yacht } from "@/lib/content";
import { getPrice } from "@/lib/prices";

/** Season covered by the Gulet Price Index. Only boats with a price list confirmed for this year count. */
export const INDEX_YEAR = 2027;

export const median = (a: number[]) => {
  const s = a.toSorted((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
};

export type IndexRow = { y: Yacht; low: number; high: number };

/** Gulets in Turkey with a confirmed price list for INDEX_YEAR, as weekly prices (lowest and highest period). */
export function indexRows(): IndexRow[] {
  return yachts
    .filter((y) => y.country === "turkey" && y.type === "Gulet")
    .map((y) => {
      const p = getPrice(y.slug);
      if (p?.year !== INDEX_YEAR) return null;
      const all = p.rows.map((r) => r.price).filter((x): x is number => !!x);
      return all.length ? { y, low: Math.min(...all), high: Math.max(...all) } : null;
    })
    .filter((r) => r !== null);
}

/** Medians of a set of index rows: weekly low and high season, and per person on a full boat. */
export function indexSummary(r: IndexRow[]) {
  const withGuests = r.filter((x) => x.y.guests);
  return {
    count: r.length,
    low: median(r.map((x) => x.low)),
    high: median(r.map((x) => x.high)),
    ppLow: Math.round(median(withGuests.map((x) => x.low / x.y.guests!))),
    ppHigh: Math.round(median(withGuests.map((x) => x.high / x.y.guests!))),
  };
}

/** Typical guest capacity of the gulets we list in Turkey: 10th to 90th percentile of the guests field. */
export function guletGuestRange() {
  const g = yachts
    .filter((y) => y.country === "turkey" && y.type === "Gulet" && y.guests)
    .map((y) => y.guests!)
    .toSorted((a, b) => a - b);
  return { count: g.length, low: g[Math.floor(g.length * 0.1)], high: g[Math.floor(g.length * 0.9)] };
}
