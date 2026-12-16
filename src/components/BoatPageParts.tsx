import Image from "next/image";
import { Check, MessageCircle, Phone } from "lucide-react";
import type { Yacht } from "@/lib/content";
import { bestFor } from "@/lib/best-for";
import { site } from "@/lib/site";
import type { AnyLang } from "@/i18n/config";
import { boatPageText } from "@/i18n/boat-page";

/** Crew count from the specs line, e.g. "4 crew, including captain and chef". */
export const crewCount = (crew?: string) => {
  const n = crew?.match(/^(\d+)\s*crew/i)?.[1];
  return n ? Number(n) : null;
};

/** Size, cabins, guests, crew and home port as small chips under the boat name. */
export function BoatChips({ y, crew, where, lang = "en" }: { y: Yacht; crew: number | null; where: string; lang?: AnyLang }) {
  const t = boatPageText(lang);
  const chips = [y.lengthM && `${y.lengthM} m`, y.cabinsLabel && t.cabins(y.cabinsLabel), y.guests && t.guests(y.guests), crew && t.crew(crew), where].filter(Boolean) as string[];
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {chips.map((c) => (
        <li key={c} className="rounded-full border border-white/25 px-3 py-1 text-sm font-semibold text-white/90">{c}</li>
      ))}
    </ul>
  );
}

/** "Who she is best for": short points from the boat's size, type, deck features and home port. */
export function BestForSection({ y, lang = "en" }: { y: Yacht; lang?: AnyLang }) {
  const t = boatPageText(lang);
  const points = bestFor(y).map(t.bestFor).filter(Boolean);
  if (points.length < 2) return null;
  return (
    <section id="best-for" className="scroll-mt-32">
      <h2 className="font-display text-3xl font-bold text-sea-900">{t.bestForH(y.name)}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {points.map((p) => (
          <li key={p} className="flex gap-3 rounded-xl border border-sea-100 bg-white p-4 text-slate-700">
            <Check size={18} className="mt-0.5 shrink-0 text-sea-500" /> {p}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Broker photo, name and direct contact at the foot of the price card. */
export function BrokerRow({ wa, lang = "en" }: { wa: string; lang?: AnyLang }) {
  const t = boatPageText(lang);
  const b = site.broker;
  return (
    <div className="mt-4 border-t border-sea-100 pt-4">
      <div className="flex items-center gap-3">
        <Image src={b.photo} alt={b.name} width={48} height={48} className="h-12 w-12 shrink-0 rounded-full object-cover" />
        <div className="leading-tight">
          <p className="font-bold text-sea-900">{t.brokerLine(b.firstName)}</p>
          <p className="text-xs text-slate-500">{b.name} · {t.brokerSub}</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <a href={wa} className="flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] py-2 font-bold text-white"><MessageCircle size={16} /> WhatsApp</a>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center justify-center gap-1.5 rounded-full border border-sea-100 py-2 font-semibold text-sea-700 hover:bg-sea-100"><Phone size={15} /> {t.call}</a>
      </div>
      <p className="mt-2 text-center text-xs text-slate-500">{site.phone}</p>
    </div>
  );
}
