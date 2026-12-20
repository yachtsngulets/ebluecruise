/** Barış, 2026-12-20: what Turkish-flagged charter boats need before visiting the Greek islands. Original wording for eBlueCruise. */
export const GREEK_ISLANDS_RULE =
  "Turkish-flagged charter boats need two sets of approval before they can visit the Greek islands: an inspection by the Turkish authorities and another by the Greek side, both renewed every season. Groups of more than 12 guests also need a boat that meets Lloyd's classification standards and carries the matching Lloyd's certificate.";

/** Short version for Turkish routes that visit the Greek islands. */
export const GREEK_ISLANDS_SHORT =
  "This route visits the Greek islands, so the boat needs two sets of approval, an inspection by the Turkish authorities and another by the Greek side, both renewed every season; groups of more than 12 guests also need a boat with a matching Lloyd's certificate.";

/**
 * Barış, 2026-12-20: examples (not a full list) of gulets cleared to take more than 12 guests to the Greek islands,
 * surveyed by both sides every year. Never write this about a boat that is not listed here.
 */
export const GREEK_CLEARED = ["queen-of-salmakis", "kaptan-mehmet-bugra", "love-boat", "elara-1", "boreas", "nevra-queen", "lycian-queen", "parss"];

/** One sentence for a cleared boat's page; three wordings rotate so the pages do not repeat each other. */
export function greekClearedLine(slug: string, name: string): string | null {
  const i = GREEK_CLEARED.indexOf(slug);
  if (i < 0) return null;
  return [
    `Cleared for Greek island cruising: ${name} passes its Turkish and Greek surveys every year and holds the papers needed to take groups of more than 12 guests to the Dodecanese.`,
    `${name} can sail to the Greek islands with more than 12 guests on board: she is surveyed by both the Turkish and the Greek side every season and carries the required papers, so a Dodecanese island tour can be part of your week.`,
    `Thinking of adding Greek islands to your cruise? ${name} is inspected by the Turkish and Greek authorities each year and holds the certification for groups of over 12 guests, so routes to the Dodecanese are possible.`,
  ][i % 3];
}
