/**
 * Boats Mirya Yachting operates itself (Barış, 2026-12-21). The "Best rate guarantee" applies ONLY to these:
 * we are the operator, so guests book at the direct owner's price. Don't show the guarantee on any other boat.
 */
export const OWN_FLEET = ["kaptan-mehmet-bugra", "prenses-esila", "prenses-bugce"];

export const isOwnFleet = (slug: string) => OWN_FLEET.includes(slug);
