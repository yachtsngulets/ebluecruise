import data from "@/content/prices.json";

export type PriceRow = { label: string; price: number | null };
export type YachtPrice = { unit: "day" | "week"; rows: PriceRow[]; from: number | null; source: string; note?: string };

const prices = data as Record<string, YachtPrice>;

export const getPrice = (slug: string): YachtPrice | undefined => prices[slug];
export const euro = (n: number) => `€${n.toLocaleString("en-US")}`;
export const fromLabel = (p: YachtPrice) => (p.from ? `From ${euro(p.from)} / ${p.unit}` : null);
