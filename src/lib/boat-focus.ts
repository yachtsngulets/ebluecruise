import focus from "@/content/boat-focus.json";

/**
 * Boats we push to rank for their own name (Barış's list, Dec 2026). Each gets extra original copy,
 * alternate spellings in schema, a sitewide footer link and a nudge up in boat lists.
 * To add a boat: add its slug with `alt` (other spellings people search) and `sections` (original text, never Mirya copy).
 */
export type FocusSection = { h: string; p: string[] };
export type BoatFocus = {
  alt: string[];
  sections: FocusSection[];
  /** Extra copy on the boat page only: no footer link and no nudge up in boat lists (footer boats need Barış's approval). */
  pageOnly?: boolean;
};

const all = focus as Record<string, BoatFocus>;

export const focusSlugs = Object.keys(all).filter((slug) => !all[slug].pageOnly);
export const isFocusBoat = (slug: string) => focusSlugs.includes(slug);
export const getFocus = (slug: string): BoatFocus | undefined => all[slug];
