/**
 * "Our 2027 picks": the boats Barış would book himself for 2027 (chosen 2026-12-21), in his order.
 * Shown as a homepage section and as a small badge on each boat's page. Change only with his approval.
 */
export const PICKS_YEAR = 2027;

export const PICKS = [
  "bella-mare",
  "prenses-esila",
  "kaptan-mehmet-bugra",
  "calm-down",
  "oguz-khan",
  "de-love",
  "elara-1",
  "love-boat",
];

export const isPick = (slug: string) => PICKS.includes(slug);
