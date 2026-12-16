import { ShieldCheck, CalendarCheck, Clock, BadgePercent, BadgeCheck } from "lucide-react";
import type { AnyLang } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { site } from "@/lib/site";

const icons = [CalendarCheck, ShieldCheck, Clock, BadgePercent];

/** Licence line for the optional first item (same licence as the footer: the site is run by a TÜRSAB travel agency). */
const LICENCE: Record<AnyLang, { title: string; text: string }> = {
  en: { title: "TÜRSAB licensed", text: `Travel agency licence No. ${site.legal.licence}` },
  de: { title: "TÜRSAB-lizenziert", text: `Reisebürolizenz Nr. ${site.legal.licence}` },
  it: { title: "Licenza TÜRSAB", text: `Agenzia di viaggi, licenza n. ${site.legal.licence}` },
  es: { title: "Licencia TÜRSAB", text: `Agencia de viajes, licencia n.º ${site.legal.licence}` },
};

export function TrustBar({ dark = false, lang = "en", licence = false }: { dark?: boolean; lang?: AnyLang; licence?: boolean }) {
  const points = ui(lang).trust.map((t, i) => ({ ...t, Icon: icons[i] }));
  const items = licence ? [{ ...LICENCE[lang], Icon: BadgeCheck }, ...points] : points;
  return (
    <div className={dark ? "bg-sea-950 text-white" : "border-y border-sea-100 bg-white"}>
      <ul className={`mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-5 ${licence ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
        {items.map(({ Icon, ...t }, i) => (
          <li key={t.title} className={`flex items-center gap-3 ${licence && i === 0 ? "col-span-2 lg:col-span-1" : ""}`}>
            <Icon className={dark ? "text-sun-400" : "text-coral-500"} size={28} />
            <div>
              <p className={`text-sm font-bold ${dark ? "text-white" : "text-sea-900"}`}>{t.title}</p>
              <p className={`text-xs ${dark ? "text-white/70" : "text-slate-500"}`}>{t.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
