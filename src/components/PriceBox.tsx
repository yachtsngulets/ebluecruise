import Link from "next/link";
import type { ReactNode } from "react";
import { CalendarDays, Check, Plus, Tag } from "lucide-react";
import type { CharterTerms } from "@/lib/charter-terms";
import type { YachtPrice } from "@/lib/prices";
import { GreekSurcharge } from "@/components/GreekSurcharge";
import { KekovaSurcharge } from "@/components/KekovaSurcharge";
import { FxNote, Money } from "@/components/Money";
import type { AnyLang } from "@/i18n/config";
import { monthLabel, ui, type Ui } from "@/i18n/ui";

function TermsList({ terms, t, apaHref }: { terms: CharterTerms; t: Ui; apaHref: string }) {
  // A per-boat fuelNote is English text; translated pages fall back to the generic wording.
  const fuelNote = t === ui("en") ? terms.fuelNote : undefined;
  const inc = [terms.fuel && (fuelNote ?? t.cruisingFuel), terms.port && t.portFeesTurkey].filter(Boolean) as string[];
  const extra = [terms.fuel ? terms.fuelNote && t.fuelAboveThat : t.cruisingFuel, !terms.port && t.portMarinaFees, t.foodDrinks].filter(Boolean) as string[];
  return (
    <div className="mt-4 space-y-1.5 rounded-xl bg-cream-50 p-3 text-xs text-slate-700">
      {inc.length > 0 && (
        <p className="flex gap-1.5"><Check size={14} className="mt-px shrink-0 text-green-600" /><span><b className="text-sea-900">{t.included}</b> {t.crew}, {inc.join(", ")}</span></p>
      )}
      <p className="flex gap-1.5">
        <Plus size={14} className="mt-px shrink-0 text-coral-500" />
        <span>
          <b className="text-sea-900">{t.extra}</b>{" "}
          {terms.apaOnly ? (
            <>
              +<Link href={apaHref} className="font-semibold text-sea-700 underline hover:text-coral-500">APA</Link>
            </>
          ) : extra.join(", ")}
          {terms.apa && !terms.apaOnly && (
            <>
              {t.paidFromApa}
              <Link href={apaHref} className="font-semibold text-sea-700 underline hover:text-coral-500">APA</Link>
              {terms.apaPercent
                ? t.apaPercent(terms.apaPercent)
                : terms.apaAmount
                  ? <>{t.apaOf}<Money eur={terms.apaAmount} /></>
                  : t.apaOnTop}
            </>
          )}
        </span>
      </p>
    </div>
  );
}

export function PriceBox({ price, quote, name, terms, className = "", id, lang = "en", apaHref = "/what-is-apa", footer }: { footer?: ReactNode; price?: YachtPrice; quote: string; name: string; terms?: CharterTerms; className?: string; id?: string; lang?: AnyLang; apaHref?: string }) {
  const t = ui(lang);
  if (!price || (!price.from && !price.rows.length)) {
    return (
      <div id={id} data-price-box className={`scroll-mt-24 rounded-2xl border border-sea-100 bg-white p-5 shadow-sm ${className}`}>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral-500"><Tag size={14} /> {t.charterPrice}</p>
        <p className="mt-1 font-display text-2xl font-bold text-sea-900">{t.priceOnRequest}</p>
        <p className="mt-2 text-sm text-slate-600">{t.ratesDepend(name)}</p>
        {terms && <TermsList terms={terms} t={t} apaHref={apaHref} />}
        <Link href={quote} className="mt-4 block rounded-full bg-sun-400 py-2.5 text-center font-bold uppercase text-sea-950 hover:bg-sun-500">{t.getThePrice}</Link>
        {footer}
      </div>
    );
  }
  const daily = price.unit === "day";
  return (
    <div id={id} data-price-box className={`scroll-mt-24 rounded-2xl border border-sea-100 bg-white p-5 shadow-sm ${className}`}>
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral-500"><Tag size={14} /> {t.charterPrice}</p>
      {price.from && (
        <p className="mt-1 font-display text-3xl font-bold text-sea-900">
          <Money eur={price.from} /> <span className="text-base font-semibold text-slate-500">{t.perWeek}</span>
        </p>
      )}
      {price.rows.length > 0 && (
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="border-b border-sea-100 text-left text-xs uppercase tracking-wider text-slate-500">
              <th className="pb-2 font-semibold"><CalendarDays size={13} className="mr-1 inline" />{price.rows.some((r) => /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i.test(r.label)) ? t.month : t.season}</th>
              <th className="pb-2 text-right font-semibold">{t.per(t.week)}</th>
              {daily && <th className="pb-2 text-right font-semibold">{t.nights7}</th>}
            </tr>
          </thead>
          <tbody>
            {price.rows.map((r) => (
              <tr key={r.label} className="border-b border-sea-100/70 last:border-0">
                <td className="py-1.5 pr-2 text-slate-700">{monthLabel(r.label, lang)}</td>
                <td className="py-1.5 text-right font-bold text-sea-900">{r.price ? <Money eur={r.price} /> : <span className="font-semibold text-slate-500">{t.onRequest}</span>}</td>
                {daily && <td className="py-1.5 text-right text-slate-600">{r.price ? <Money eur={r.price * 7} /> : "–"}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <GreekSurcharge price={price} lang={lang} className="mt-4 p-3 text-xs" />
      <KekovaSurcharge price={price} lang={lang} className="mt-4 p-3 text-xs" />
      {terms && <TermsList terms={terms} t={t} apaHref={apaHref} />}
      <p className="mt-3 text-xs text-slate-500">
        {lang === "en" ? <>Price for the whole yacht with crew, in euros.{price.note ? ` ${price.note}` : ""} Final rate depends on your dates, so we confirm it in your offer.</> : t.priceNote}<FxNote />
      </p>
      <Link href={quote} className="mt-4 block rounded-full bg-sun-400 py-2.5 text-center font-bold uppercase text-sea-950 hover:bg-sun-500">{t.checkAvailability}</Link>
      {footer}
    </div>
  );
}
