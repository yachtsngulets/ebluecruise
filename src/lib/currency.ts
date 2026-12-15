/**
 * Display currencies. Every price on the site is stored, rendered in HTML and schema, and contracted in EUR.
 * USD, GBP and AUD are only an approximate conversion done in the visitor's browser (see components/Money.tsx),
 * so Google always sees one price in euros and there are no separate currency URLs.
 */
export const CURRENCIES = ["EUR", "USD", "GBP", "AUD"] as const;
export type Currency = (typeof CURRENCIES)[number];
export type FxRates = { date: string; rates: Record<Exclude<Currency, "EUR">, number> };

export const SYMBOL: Record<Currency, string> = { EUR: "€", USD: "$", GBP: "£", AUD: "A$" };

export const isCurrency = (v: unknown): v is Currency => typeof v === "string" && (CURRENCIES as readonly string[]).includes(v);

/** EUR to the display currency. Large amounts are rounded to 10 so a converted price never looks exact. */
export function convert(eur: number, cur: Currency, fx: FxRates | null): number {
  if (cur === "EUR" || !fx) return eur;
  const v = eur * fx.rates[cur];
  return v >= 1000 ? Math.round(v / 10) * 10 : Math.round(v);
}

/** English pages write €12,500; the German, Italian and Spanish pages write 12.500 €. */
export const formatMoney = (n: number, cur: Currency, lang = "en") =>
  lang === "en" ? `${SYMBOL[cur]}${n.toLocaleString("en-US")}` : `${n.toLocaleString("de-DE")} ${SYMBOL[cur]}`;

/** Reads the ECB daily reference rates XML (EUR base). Returns null if any currency is missing. */
export function parseEcb(xml: string): FxRates | null {
  const date = xml.match(/time=['"](\d{4}-\d{2}-\d{2})['"]/)?.[1];
  const rate = (c: string) => Number(xml.match(new RegExp(`currency=['"]${c}['"]\\s+rate=['"]([\\d.]+)['"]`))?.[1]);
  const rates = { USD: rate("USD"), GBP: rate("GBP"), AUD: rate("AUD") };
  if (!date || !Object.values(rates).every((r) => r > 0)) return null;
  return { date, rates };
}
