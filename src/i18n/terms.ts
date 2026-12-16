import type { AnyLang } from "@/i18n/config";

/**
 * Boat types as each market searches for them. Italians call a gulet "caicco" and Spaniards "goleta";
 * German keeps "Gulet". Names of boats are never translated.
 */
const TYPES: Record<string, Partial<Record<AnyLang, string>>> = {
  Gulet: { de: "Gulet", it: "Caicco", es: "Goleta" },
  Motorsailer: { de: "Motorsegler", it: "Motorsailer", es: "Motovelero" },
  Trawler: { de: "Trawler-Yacht", it: "Trawler", es: "Trawler" },
  "Motor Yacht": { de: "Motoryacht", it: "Yacht a motore", es: "Yate a motor" },
  Yacht: { de: "Yacht", it: "Yacht", es: "Yate" },
  Catamaran: { de: "Katamaran", it: "Catamarano", es: "Catamarán" },
};

export const typeIn = (type: string, lang: AnyLang) => (lang === "en" ? type : TYPES[type]?.[lang] ?? type);
