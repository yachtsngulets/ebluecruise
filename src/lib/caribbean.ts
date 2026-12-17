/**
 * Caribbean "Winter Hot Spot" (Barış, 2026-12-17): Oguz Khan charters in the Caribbean from November to 15 April
 * and returns to Bodrum for the Mediterranean summer.
 * Rates are Barış's own (2026-12-17): euros per week for the whole yacht, + VAT + APA; discounts possible.
 * Base port: only filled in once Barış confirms it.
 */
export const CARIBBEAN_HREF = "/caribbean-yacht-charter";
export const caribbean = {
  boat: "oguz-khan",
  season: "November to 15 April",
  seasonShort: "Nov – 15 Apr",
  /** Winter base port, e.g. "Antigua". null = not confirmed yet. */
  base: null as string | null,
  rates: [
    { label: "November – 19 December", price: 139000 },
    { label: "20 December – 3 January (Christmas & New Year)", price: 179000 },
    { label: "4 January – 15 April", price: 159000 },
  ],
};
export const caribbeanFrom = Math.min(...caribbean.rates.map((r) => r.price));
/** Boats that spend the winter in the Caribbean, so their own pages can link to the Caribbean page. */
export const caribbeanWinterBoats = new Set([caribbean.boat]);
