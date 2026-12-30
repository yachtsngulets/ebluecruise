import type { AnyLang } from "@/i18n/config";

/**
 * Boats that stay in Turkish waters for a whole season and do not cross to the Greek islands (slug → season).
 * Prenses Esila: Barış, 2026-12-28. The boat page says so, and she is never shown on or linked to a Greek islands route.
 * Ruzanna 1: cruises in Turkish waters only (her Mirya page, 2026-12-30).
 * Remove the entry when the boat sails to Greece again.
 */
const TURKEY_ONLY: Record<string, number> = { "prenses-esila": 2027, "ruzanna-1": 2027 };

export const turkeyOnlySeason = (slug: string): number | undefined => TURKEY_ONLY[slug];

/** Turkish routes that cross to the Greek islands. */
export const visitsGreece = (r: { country: string; slug: string }) => r.country === "greece" || r.slug.includes("dodecanese");

type Text = { label: string; value: string; note: (name: string, year: number) => string; q: (name: string) => string; a: (name: string, year: number) => string };

export const turkeyOnlyText: Record<AnyLang, Text> = {
  en: {
    label: "Cruising area",
    value: "Turkish waters only",
    note: (name, year) => `In ${year}, ${name} cruises along the Turkish coast and does not sail to the Greek islands.`,
    q: (name) => `Does ${name} sail to the Greek islands?`,
    a: (name, year) => `No. In ${year}, ${name} sails in Turkish waters only. If you want Greek islands on your route, tell us your dates and group size and we will suggest another boat.`,
  },
  de: {
    label: "Fahrtgebiet",
    value: "Nur türkische Gewässer",
    note: (name, year) => `${year} fährt die ${name} nur entlang der türkischen Küste und nicht zu den griechischen Inseln.`,
    q: (name) => `Fährt die ${name} zu den griechischen Inseln?`,
    a: (name, year) => `Nein. ${year} fährt die ${name} nur in türkischen Gewässern. Wenn Sie griechische Inseln besuchen möchten, nennen Sie uns Reisedaten und Gruppengröße, und wir schlagen Ihnen ein anderes Boot vor.`,
  },
  it: {
    label: "Area di navigazione",
    value: "Solo acque turche",
    note: (name, year) => `Nel ${year} ${name} naviga lungo la costa turca e non raggiunge le isole greche.`,
    q: (name) => `${name} naviga verso le isole greche?`,
    a: (name, year) => `No. Nel ${year} ${name} naviga solo in acque turche. Se vuoi includere le isole greche, scrivici le date e il numero di ospiti e ti proponiamo un'altra barca.`,
  },
  es: {
    label: "Zona de navegación",
    value: "Solo aguas turcas",
    note: (name, year) => `En ${year}, ${name} navega por la costa turca y no viaja a las islas griegas.`,
    q: (name) => `¿${name} navega a las islas griegas?`,
    a: (name, year) => `No. En ${year}, ${name} navega solo en aguas turcas. Si quieres incluir islas griegas en la ruta, dinos tus fechas y cuántos sois y te proponemos otro barco.`,
  },
};
