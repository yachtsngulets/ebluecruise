import { Info } from "lucide-react";
import { Money } from "@/components/Money";
import type { YachtPrice } from "@/lib/prices";
import type { AnyLang } from "@/i18n/config";
import { monthLabel } from "@/i18n/ui";

const text: Record<AnyLang, { title: string; before: (months: string) => string; after: string }> = {
  en: {
    title: "Greek islands supplement:",
    before: (m) => `for cruises to the Greek islands in ${m}, a mandatory supplement of`,
    after: "is added to the charter price. It applies to Greek islands cruises only.",
  },
  de: {
    title: "Zuschlag griechische Inseln:",
    before: (m) => `Für Törns zu den griechischen Inseln im ${m} kommt ein verpflichtender Zuschlag von`,
    after: "zum Charterpreis hinzu. Er gilt nur für Törns zu den griechischen Inseln.",
  },
  it: {
    title: "Supplemento isole greche:",
    before: (m) => `per le crociere alle isole greche nei mesi di ${m} si aggiunge al prezzo del noleggio un supplemento obbligatorio di`,
    after: "Vale solo per le crociere alle isole greche.",
  },
  es: {
    title: "Suplemento islas griegas:",
    before: (m) => `en los cruceros a las islas griegas en ${m} se suma al precio del alquiler un suplemento obligatorio de`,
    after: "Se aplica solo a los cruceros a las islas griegas.",
  },
};

/** Mandatory extra some boats charge on Greek islands cruises in set months (prices.json "greekSurcharge"). */
export function GreekSurcharge({ price, lang = "en", className = "" }: { price?: YachtPrice; lang?: AnyLang; className?: string }) {
  const s = price?.greekSurcharge;
  if (!s) return null;
  const t = text[lang];
  // Months are written in lower case inside Italian and Spanish sentences.
  const month = (m: string) => (lang === "it" || lang === "es" ? monthLabel(m, lang).toLowerCase() : monthLabel(m, lang));
  const months = new Intl.ListFormat(lang === "en" ? "en-GB" : lang, { type: "conjunction" }).format(s.months.map(month));
  return (
    <p className={`flex gap-2 rounded-xl border border-sea-500 bg-sea-100 text-slate-700 ${className}`}>
      <Info size={16} className="mt-0.5 shrink-0 text-sea-500" aria-hidden="true" />
      <span>
        <b className="text-sea-900">{t.title}</b> {t.before(months)}{" "}
        <b className="whitespace-nowrap text-sea-900">+<Money eur={s.amount} /></b>
        {lang === "it" || lang === "es" ? ". " : " "}{t.after}
      </span>
    </p>
  );
}
