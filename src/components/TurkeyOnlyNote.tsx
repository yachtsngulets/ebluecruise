import { Info } from "lucide-react";
import type { AnyLang } from "@/i18n/config";
import { turkeyOnlySeason, turkeyOnlyText } from "@/lib/turkey-only";

/** "Turkish waters only" notice for boats that do not cross to the Greek islands this season (src/lib/turkey-only.ts). */
export function TurkeyOnlyNote({ slug, name, lang = "en", className = "" }: { slug: string; name: string; lang?: AnyLang; className?: string }) {
  const year = turkeyOnlySeason(slug);
  if (!year) return null;
  const t = turkeyOnlyText[lang];
  return (
    <p className={`flex gap-2 rounded-xl border border-sea-500 bg-sea-100 text-slate-700 ${className}`}>
      <Info size={16} className="mt-0.5 shrink-0 text-sea-500" aria-hidden="true" />
      <span>
        <b className="text-sea-900">{t.value}.</b> {t.note(name, year)}
      </span>
    </p>
  );
}
