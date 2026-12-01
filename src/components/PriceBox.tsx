import Link from "next/link";
import { CalendarDays, Tag } from "lucide-react";
import { euro, type YachtPrice } from "@/lib/prices";

export function PriceBox({ price, quote, name, className = "" }: { price?: YachtPrice; quote: string; name: string; className?: string }) {
  if (!price || (!price.from && !price.rows.length)) {
    return (
      <div className={`rounded-2xl border border-sea-100 bg-white p-5 shadow-sm ${className}`}>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral-500"><Tag size={14} /> Charter price</p>
        <p className="mt-1 font-display text-2xl font-bold text-sea-900">Price on request</p>
        <p className="mt-2 text-sm text-slate-600">Rates for {name} depend on the week. Send your dates and we reply with the exact price within 24 hours.</p>
        <Link href={quote} className="mt-4 block rounded-full bg-sun-400 py-2.5 text-center font-bold uppercase text-sea-950 hover:bg-sun-500">Get the price</Link>
      </div>
    );
  }
  const daily = price.unit === "day";
  return (
    <div id="prices" className={`scroll-mt-24 rounded-2xl border border-sea-100 bg-white p-5 shadow-sm ${className}`}>
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral-500"><Tag size={14} /> Charter price</p>
      {price.from && (
        <p className="mt-1 font-display text-3xl font-bold text-sea-900">
          {euro(price.from)} <span className="text-base font-semibold text-slate-500">/ {price.unit}</span>
        </p>
      )}
      {price.rows.length > 0 && (
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="border-b border-sea-100 text-left text-xs uppercase tracking-wider text-slate-500">
              <th className="pb-2 font-semibold"><CalendarDays size={13} className="mr-1 inline" />{daily ? "Month" : "Season"}</th>
              <th className="pb-2 text-right font-semibold">Per {price.unit}</th>
              {daily && <th className="pb-2 text-right font-semibold">7 nights</th>}
            </tr>
          </thead>
          <tbody>
            {price.rows.map((r) => (
              <tr key={r.label} className="border-b border-sea-100/70 last:border-0">
                <td className="py-1.5 pr-2 text-slate-700">{r.label}</td>
                <td className="py-1.5 text-right font-bold text-sea-900">{r.price ? euro(r.price) : <span className="font-semibold text-slate-500">On request</span>}</td>
                {daily && <td className="py-1.5 text-right text-slate-600">{r.price ? euro(r.price * 7) : "–"}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="mt-3 text-xs text-slate-500">
        Price for the whole yacht with crew, in euros.{price.note ? ` ${price.note}` : ""} Final rate depends on your dates, so we confirm it in your offer.
      </p>
      <Link href={quote} className="mt-4 block rounded-full bg-sun-400 py-2.5 text-center font-bold uppercase text-sea-950 hover:bg-sun-500">Check availability</Link>
    </div>
  );
}
