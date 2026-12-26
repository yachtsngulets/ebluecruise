import data from "@/content/prices.json";

export type PriceRow = { label: string; price: number | null };
export type YachtPrice = { unit: "day" | "week"; rows: PriceRow[]; from: number | null; source: string; note?: string;
  /** Season the prices are confirmed for (set only for boats updated from the supplier charts). */
  year?: number;
  /** Mandatory extra in euros on top of the charter price, only for Greek islands cruises in these months (labels as in rows). */
  greekSurcharge?: { amount: number; months: string[] };
  /** Mandatory extra fuel charge in euros on top of the charter price, only for cruises on the Kekova route. */
  kekovaFuelSurcharge?: number };

const prices = data as Record<string, YachtPrice>;

// Barış: show every private charter price per week. Day rates are stored as the supplier gives them and shown × 7.
const weekly = (p: YachtPrice): YachtPrice =>
  p.unit === "week"
    ? p
    : { ...p, unit: "week", from: p.from && p.from * 7, rows: p.rows.map((r) => ({ ...r, price: r.price && r.price * 7 })) };

export const getPrice = (slug: string): YachtPrice | undefined => (prices[slug] ? weekly(prices[slug]) : undefined);
export const euro = (n: number) => `€${n.toLocaleString("en-US")}`;
export const fromLabel = (p: YachtPrice) => (p.from ? `From ${euro(p.from)} / ${p.unit}` : null);
