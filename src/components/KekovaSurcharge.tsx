import { Info } from "lucide-react";
import { Money } from "@/components/Money";
import type { YachtPrice } from "@/lib/prices";
import type { AnyLang } from "@/i18n/config";

const text: Record<AnyLang, { title: string; before: string; after: string }> = {
  en: {
    title: "Kekova route fuel supplement:",
    before: "for cruises to Kekova, a mandatory extra fuel charge of",
    after: "is added to the charter price. It applies to the Kekova route only.",
  },
  de: {
    title: "Treibstoffzuschlag Kekova-Route:",
    before: "Für Törns nach Kekova kommt ein verpflichtender Treibstoffzuschlag von",
    after: "zum Charterpreis hinzu. Er gilt nur für die Kekova-Route.",
  },
  it: {
    title: "Supplemento carburante rotta Kekova:",
    before: "per le crociere a Kekova si aggiunge al prezzo del noleggio un supplemento carburante obbligatorio di",
    after: "Vale solo per la rotta di Kekova.",
  },
  es: {
    title: "Suplemento de combustible ruta Kekova:",
    before: "en los cruceros a Kekova se suma al precio del alquiler un suplemento de combustible obligatorio de",
    after: "Se aplica solo a la ruta de Kekova.",
  },
};

/** Mandatory extra fuel charge some boats ask on the Kekova route (prices.json "kekovaFuelSurcharge"). */
export function KekovaSurcharge({ price, lang = "en", className = "" }: { price?: YachtPrice; lang?: AnyLang; className?: string }) {
  if (!price?.kekovaFuelSurcharge) return null;
  const t = text[lang];
  return (
    <p className={`flex gap-2 rounded-xl border border-sea-500 bg-sea-100 text-slate-700 ${className}`}>
      <Info size={16} className="mt-0.5 shrink-0 text-sea-500" aria-hidden="true" />
      <span>
        <b className="text-sea-900">{t.title}</b> {t.before}{" "}
        <b className="whitespace-nowrap text-sea-900">+<Money eur={price.kekovaFuelSurcharge} /></b>
        {lang === "it" || lang === "es" ? ". " : " "}{t.after}
      </span>
    </p>
  );
}
