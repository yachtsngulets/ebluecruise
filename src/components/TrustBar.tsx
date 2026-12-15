import { ShieldCheck, CalendarCheck, Clock, BadgePercent } from "lucide-react";
import type { AnyLang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const icons = [CalendarCheck, ShieldCheck, Clock, BadgePercent];

export function TrustBar({ dark = false, lang = "en" }: { dark?: boolean; lang?: AnyLang }) {
  const trustPoints = ui(lang).trust;
  return (
    <div className={dark ? "bg-sea-950 text-white" : "border-y border-sea-100 bg-white"}>
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-5 lg:grid-cols-4">
        {trustPoints.map((t, i) => {
          const Icon = icons[i];
          return (
            <li key={t.title} className="flex items-center gap-3">
              <Icon className={dark ? "text-sun-400" : "text-coral-500"} size={28} />
              <div>
                <p className={`text-sm font-bold ${dark ? "text-white" : "text-sea-900"}`}>{t.title}</p>
                <p className={`text-xs ${dark ? "text-white/70" : "text-slate-500"}`}>{t.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
