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
  perBoat?: boolean; // Croatia: running costs extra, each boat with its own list of charges
  ownTerms?: boolean; // Turkey: use this boat's own confirmed terms instead of the two standard rules below
  fuelNote?: string; // replaces "cruising fuel" in the Included line, e.g. "cruising fuel up to €1,500"
};

type Override = Partial<CharterTerms>;

export const defaultTerms = (y: Pick<Yacht, "country" | "category">): CharterTerms => {
    if (y.country !== "turkey" || ["motor-yacht", "bareboat", "catamaran"].includes(y.category)) return { fuel: false, port: false, apa: true };
  return { fuel: true, port: true, apa: false };
};

/**
 * Boats whose every running cost, cruising fuel and port fees included, is paid from the APA (Barış's list, 2026-12-16).
 * All bareboats and catamarans follow the same rule. Every other boat in Turkey has cruising fuel and port fees included.
 */
export const APA_YACHTS = [
  "carpe-diem-v", "dragon-fly", "good-life", "virtuosso", "aegean-schatz", "mar-mar", "coral", "oguz-khan", "meira",
  "all-about-you-2", "queen-of-makri", "boa-kingdom", "canariam", "calm-down", "archsea", "deep-water", "tanway",
  "ariela", "sanref-falcon-115", "go", "rem", "tersane-8", "puravida", "grand-admiral", "de-love",
];

const allApa = { fuel: false, port: false, apa: true, fuelNote: undefined };

export const getTerms = (y: Yacht): CharterTerms => {
  const t = { ...defaultTerms(y), ...((overrides as Record<string, Override>)[y.slug] ?? {}) };
  if (["bareboat", "catamaran"].includes(y.category) || APA_YACHTS.includes(y.slug)) return { ...t, ...allApa };
  // Croatia (Barış, 2026-12-16): every running cost is extra and each boat has its own list of charges.
  if (y.country === "croatia") return { ...t, fuel: false, port: false, fuelNote: undefined, perBoat: true };
  if (y.country === "turkey" && !t.ownTerms) return { ...t, fuel: true, port: true, apa: false, fuelNote: undefined };
  return t;
};
