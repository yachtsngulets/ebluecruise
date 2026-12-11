import overrides from "@/content/charter-terms.json";
import type { Yacht } from "@/lib/content";

/** What the charter fee covers for one yacht. Defaults follow Barış's rules; charter-terms.json holds per-yacht exceptions. */
export type CharterTerms = {
  fuel: boolean; // cruising fuel included in the charter fee
  port: boolean; // port fees included in the charter fee
  apa: boolean; // running costs paid from an APA on top of the fee
  apaPercent?: number; // APA as % of the charter fee, when known
  apaAmount?: number; // fixed APA in euros, when the yacht asks a set amount instead of a percentage
  apaOnly?: boolean; // show extra costs simply as "+APA" (Barış, 2026-12-11)
  fuelNote?: string; // replaces "cruising fuel" in the Included line, e.g. "cruising fuel up to €1,500"
};

type Override = Partial<CharterTerms>;

export const defaultTerms = (y: Pick<Yacht, "country" | "category">): CharterTerms => {
    if (y.country !== "turkey" || ["motor-yacht", "bareboat", "catamaran"].includes(y.category)) return { fuel: false, port: false, apa: true };
  return { fuel: true, port: true, apa: false };
};

export const getTerms = (y: Yacht): CharterTerms => ({
  ...defaultTerms(y),
  ...((overrides as Record<string, Override>)[y.slug] ?? {}),
});
