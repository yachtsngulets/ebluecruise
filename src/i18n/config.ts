/**
 * Language pilot (Barış, 2026-12-15): German, Italian and Spanish versions of a small set of pages.
 *
 * Every translated page has a key; PATHS gives its URL in each language. That one table drives the hreflang
 * alternates (HTML and sitemaps), the language switcher and the internal links between translated pages, so a
 * page is either translated in all three languages or in none. English stays at the root without a prefix.
 * URLs are localized slugs chosen from each market's own search terms (see /channel memory "language-pilot").
 */

export const LOCALES = ["de", "it", "es"] as const;
export type Lang = (typeof LOCALES)[number];
export type AnyLang = Lang | "en";
export const ALL_LANGS: AnyLang[] = ["en", ...LOCALES];

export const isLang = (v: unknown): v is Lang => typeof v === "string" && (LOCALES as readonly string[]).includes(v);

export const LANG_META: Record<AnyLang, { label: string; short: string; og: string; intl: string }> = {
  en: { label: "English", short: "EN", og: "en_GB", intl: "en-GB" },
  de: { label: "Deutsch", short: "DE", og: "de_DE", intl: "de-DE" },
  it: { label: "Italiano", short: "IT", og: "it_IT", intl: "it-IT" },
  es: { label: "Español", short: "ES", og: "es_ES", intl: "es-ES" },
};

/** Boats translated in the pilot: two per main port, different budgets. Prices come from the shared prices.json. */
export const PILOT_BOATS = ["calm-down", "bella-mare", "kaptan-mehmet-bugra", "prenses-esila", "prenses-bugce", "luce-del-mare", "queen-of-rtt", "ada-deniz", "queen-of-makri"] as const;
export type PilotBoat = (typeof PILOT_BOATS)[number];
export const isPilotBoat = (s: string): s is PilotBoat => (PILOT_BOATS as readonly string[]).includes(s);

/** Port hubs translated in the pilot. */
export const PILOT_PORTS = ["bodrum", "marmaris", "fethiye", "gocek"] as const;
export type PilotPort = (typeof PILOT_PORTS)[number];

export type PageKey = "home" | "turkey" | "gulet" | "low" | "whatis" | "quote" | "sitemap" | `hub:${PilotPort}` | `boat:${PilotBoat}`;

const BOAT_DIR: Record<AnyLang, string> = { en: "/all-boats", de: "/de/yachten", it: "/it/barche", es: "/es/barcos" };

const HUB: Record<PilotPort, Record<AnyLang, string>> = {
  bodrum: { en: "/itineraries/turkey/bodrum", de: "/de/blaue-reise-bodrum", it: "/it/caicco-bodrum", es: "/es/goleta-bodrum" },
  marmaris: { en: "/itineraries/turkey/marmaris", de: "/de/blaue-reise-marmaris", it: "/it/caicco-marmaris", es: "/es/goleta-marmaris" },
  fethiye: { en: "/itineraries/turkey/fethiye", de: "/de/blaue-reise-fethiye", it: "/it/caicco-fethiye", es: "/es/goleta-fethiye" },
  gocek: { en: "/itineraries/turkey/gocek", de: "/de/blaue-reise-goecek", it: "/it/caicco-gocek", es: "/es/goleta-gocek" },
};

const FIXED: Record<"home" | "turkey" | "gulet" | "low" | "whatis" | "quote" | "sitemap", Record<AnyLang, string>> = {
  home: { en: "/", de: "/de", it: "/it", es: "/es" },
  turkey: { en: "/places-to-visit/turkey", de: "/de/blaue-reise-tuerkei", it: "/it/crociera-in-caicco-turchia", es: "/es/crucero-en-goleta-turquia" },
  gulet: { en: "/gulet-charter", de: "/de/gulet-mieten-tuerkei", it: "/it/noleggio-caicco-turchia", es: "/es/alquiler-goleta-turquia" },
  low: { en: "/low-season-gulet-cruises", de: "/de/gulet-nebensaison", it: "/it/caicco-bassa-stagione", es: "/es/goleta-temporada-baja" },
  whatis: { en: "/what-is-a-blue-cruise", de: "/de/was-ist-eine-blaue-reise", it: "/it/cos-e-la-crociera-blu", es: "/es/que-es-un-crucero-azul" },
  quote: { en: "/get-a-quote", de: "/de/angebot-anfordern", it: "/it/richiedi-preventivo", es: "/es/solicitar-presupuesto" },
  sitemap: { en: "/sitemap", de: "/de/sitemap", it: "/it/sitemap", es: "/es/sitemap" },
};

export const PAGE_KEYS: PageKey[] = [
  ...(Object.keys(FIXED) as PageKey[]),
  ...PILOT_PORTS.map((p) => `hub:${p}` as const),
  ...PILOT_BOATS.map((b) => `boat:${b}` as const),
];

export function pathFor(key: PageKey, lang: AnyLang): string {
  if (key.startsWith("hub:")) return HUB[key.slice(4) as PilotPort][lang];
  if (key.startsWith("boat:")) return `${BOAT_DIR[lang]}/${key.slice(5)}`;
  return FIXED[key as keyof typeof FIXED][lang];
}

/** Last path segment of a translated page, used for the static folder names. */
export const slugFor = (key: PageKey, lang: Lang) => pathFor(key, lang).split("/").pop()!;

/** hreflang map for one page: every language plus x-default (English). */
export function languagesFor(key: PageKey): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of ALL_LANGS) out[l] = pathFor(key, l);
  out["x-default"] = pathFor(key, "en");
  return out;
}

/** Metadata alternates for a page in one language: self-canonical plus the hreflang set. */
export const alternatesFor = (key: PageKey, lang: AnyLang) => ({ canonical: pathFor(key, lang), languages: languagesFor(key) });

const strip = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

/** Which page (and language) a URL path is, if it is part of the pilot. */
export function pageForPath(path: string): { key: PageKey; lang: AnyLang } | null {
  const p = strip(path.split(/[?#]/)[0] || "/");
  for (const key of PAGE_KEYS) for (const lang of ALL_LANGS) if (pathFor(key, lang) === p) return { key, lang };
  return null;
}

/** Language of any URL path: /de/…, /it/…, /es/… or English. */
export function langOfPath(path: string): AnyLang {
  const first = path.split("/")[1];
  return isLang(first) ? first : "en";
}

/** Where the switcher sends a visitor: the same page in the other language, or that language's home page. */
export function switchTarget(path: string, to: AnyLang): string {
  const hit = pageForPath(path);
  return hit ? pathFor(hit.key, to) : pathFor("home", to);
}
