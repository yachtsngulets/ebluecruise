import Link from "next/link";
import { CalendarDays, Check, Plus, Tag } from "lucide-react";
import type { CharterTerms } from "@/lib/charter-terms";
import type { YachtPrice } from "@/lib/prices";
import { FxNote, Money } from "@/components/Money";

function TermsList({ terms }: { terms: CharterTerms }) {
  const inc = [terms.fuel && (terms.fuelNote ?? "cruising fuel"), terms.port && "port fees in Turkey"].filter(Boolean) as string[];
  const extra = [terms.fuel ? terms.fuelNote && "fuel above that" : "cruising fuel", !terms.port && "port and marina fees", "food and drinks"].filter(Boolean) as string[];
  return (
    <div className="mt-4 space-y-1.5 rounded-xl bg-cream-50 p-3 text-xs text-slate-700">
      {inc.length > 0 && (
        <p className="flex gap-1.5"><Check size={14} className="mt-px shrink-0 text-green-600" /><span><b className="text-sea-900">Included:</b> crew, {inc.join(", ")}</span></p>
      )}
      <p className="flex gap-1.5">
        <Plus size={14} className="mt-px shrink-0 text-coral-500" />
        <span>
          <b className="text-sea-900">Extra:</b>{" "}
          {terms.apaOnly ? (
            <>
              +<Link href="/what-is-apa" className="font-semibold text-sea-700 underline hover:text-coral-500">APA</Link>
            </>
          ) : extra.join(", ")}
          {terms.apa && !terms.apaOnly && (
            <>
              {", paid from an "}
              <Link href="/what-is-apa" className="font-semibold text-sea-700 underline hover:text-coral-500">APA</Link>
              {terms.apaPercent
                ? ` of +${terms.apaPercent}% of the charter fee`
                : terms.apaAmount
                  ? <> of <Money eur={terms.apaAmount} /></>
                  : " on top of the charter fee"}
            </>
          )}
        </span>
      </p>
    </div>
  );
}

export function PriceBox({ price, quote, name, terms, className = "", id }: { price?: YachtPrice; quote: string; name: string; terms?: CharterTerms; className?: string; id?: string }) {
  if (!price || (!price.from && !price.rows.length)) {
    return (
      <div id={id} data-price-box className={`scroll-mt-24 rounded-2xl border border-sea-100 bg-white p-5 shadow-sm ${className}`}>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral-500"><Tag size={14} /> Charter price</p>
        <p className="mt-1 font-display text-2xl font-bold text-sea-900">Price on request</p>
        <p className="mt-2 text-sm text-slate-600">Rates for {name} depend on the week. Send your dates and we reply with the exact price within 24 hours.</p>
        {terms && <TermsList terms={terms} />}
        <Link href={quote} className="mt-4 block rounded-full bg-sun-400 py-2.5 text-center font-bold uppercase text-sea-950 hover:bg-sun-500">Get the price</Link>
      </div>
    );
  }
  const daily = price.unit === "day";
  return (
    <div id={id} data-price-box className={`scroll-mt-24 rounded-2xl border border-sea-100 bg-white p-5 shadow-sm ${className}`}>
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral-500"><Tag size={14} /> Charter price</p>
      {price.from && (
        <p className="mt-1 font-display text-3xl font-bold text-sea-900">
          <Money eur={price.from} /> <span className="text-base font-semibold text-slate-500">/ {price.unit}</span>
        </p>
      )}
      {price.rows.length > 0 && (
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="border-b border-sea-100 text-left text-xs uppercase tracking-wider text-slate-500">
              <th className="pb-2 font-semibold"><CalendarDays size={13} className="mr-1 inline" />{price.rows.some((r) => /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i.test(r.label)) ? "Month" : "Season"}</th>
              <th className="pb-2 text-right font-semibold">Per {price.unit}</th>
              {daily && <th className="pb-2 text-right font-semibold">7 nights</th>}
            </tr>
          </thead>
          <tbody>
            {price.rows.map((r) => (
              <tr key={r.label} className="border-b border-sea-100/70 last:border-0">
                <td className="py-1.5 pr-2 text-slate-700">{r.label}</td>
                <td className="py-1.5 text-right font-bold text-sea-900">{r.price ? <Money eur={r.price} /> : <span className="font-semibold text-slate-500">On request</span>}</td>
                {daily && <td className="py-1.5 text-right text-slate-600">{r.price ? <Money eur={r.price * 7} /> : "–"}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {terms && <TermsList terms={terms} />}
      <p className="mt-3 text-xs text-slate-500">
        Price for the whole yacht with crew, in euros.{price.note ? ` ${price.note}` : ""} Final rate depends on your dates, so we confirm it in your offer.<FxNote />
      </p>
      <Link href={quote} className="mt-4 block rounded-full bg-sun-400 py-2.5 text-center font-bold uppercase text-sea-950 hover:bg-sun-500">Check availability</Link>
    </div>
  );
}
