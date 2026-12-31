"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, MessageCircle, Minus, Plus } from "lucide-react";
import { requestCabin, type CabinState } from "@/app/actions/cabin";
import { cabinCruises, cabinYear, getCabinCruise, prettyDate } from "@/lib/cabin-cruises";
import { site } from "@/lib/site";
import { PhoneField } from "@/components/PhoneField";
import { ConsentField } from "@/components/ConsentField";
import { TrailField, useLeadEvent } from "@/components/VisitTrail";
import { FxNote, Money, useMoneyText } from "@/components/Money";
import type { ReactNode } from "react";

const field = "w-full rounded-xl border border-sea-100 bg-white px-4 py-3 text-sea-950 outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-100";
const label = "mb-1 block text-sm font-semibold text-sea-900";

function Stepper({ name, value, onChange, title, note, price }: { name: string; value: number; onChange: (n: number) => void; title: string; note: string; price?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-sea-100 p-4">
      <div>
        <p className="font-semibold text-sea-900">{title}</p>
        <p className="text-xs text-slate-500">{note}{price && <> · <span className="font-semibold text-sea-700">{price}</span></>}</p>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => onChange(Math.max(0, value - 1))} className="rounded-full border border-sea-100 p-2 hover:bg-sea-50" aria-label={`Fewer ${title}`}><Minus size={16} /></button>
        <input name={name} value={value} readOnly className="w-8 text-center font-bold text-sea-900" aria-label={title} />
        <button type="button" onClick={() => onChange(Math.min(20, value + 1))} className="rounded-full border border-sea-100 p-2 hover:bg-sea-50" aria-label={`More ${title}`}><Plus size={16} /></button>
      </div>
    </div>
  );
}

export function CabinBookingForm({ cruise: initialCruise = "", date: initialDate = "" }: { cruise?: string; date?: string }) {
  const [state, action, pending] = useActionState<CabinState, FormData>(requestCabin, null);
  useLeadEvent(state?.status === "sent", "cabin");
  const v = state?.status === "error" ? state.values : {};
  const money = useMoneyText();
  const [slug, setSlug] = useState(v.cruise ?? (getCabinCruise(initialCruise) ? initialCruise : ""));
  const c = getCabinCruise(slug);
  const [date, setDate] = useState(v.date ?? initialDate);
  const dep = c?.departures.find((d) => d.from === date);
  const [mst, setMst] = useState(Number(v.mst ?? 0));
  const [dbl, setDbl] = useState(Number(v.dbl ?? 1));
  const [trp, setTrp] = useState(Number(v.trp ?? 0));
  const [sng, setSng] = useState(Number(v.sng ?? 0));
  const mstN = dep?.mst ? mst : 0;
  const trpN = dep?.trp ? trp : 0;
  const guests = mstN * 2 + dbl * 2 + trpN * 3 + sng;
  const total = dep ? mstN * 2 * (dep.mst ?? 0) + dbl * 2 * dep.dbl + trpN * 3 * (dep.trp ?? 0) + sng * dep.sng : 0;

  if (state?.status === "sent") {
    return (
      <div className="rounded-2xl border border-sea-100 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-sea-500" size={48} />
        <h2 className="mt-3 font-display text-3xl font-bold text-sea-900">Thank you, {state.name.split(" ")[0]}!</h2>
        <p className="mt-2 text-slate-600">We are checking your cabins with the boat. {site.broker.firstName} will confirm availability and send your booking details within 24 hours.</p>
        <a href={`https://wa.me/${site.whatsapp}`} rel="nofollow noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white"><MessageCircle size={18} /> WhatsApp {site.phone}</a>
      </div>
    );
  }

  if (state?.status === "manual") {
    const text = `Hello ${site.broker.firstName}, I would like to book a cabin.\n\n${state.summary}`;
    return (
      <div className="rounded-2xl border border-sea-100 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-sea-500" size={48} />
        <h2 className="mt-3 font-display text-3xl font-bold text-sea-900">Almost there: one tap to send</h2>
        <p className="mt-2 text-slate-600">Tap the button below to send your cabin request on WhatsApp. Your details are already filled in, and {site.broker.firstName} usually replies within the hour. You can also write to <strong>{site.email}</strong>.</p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`} rel="nofollow noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white"><MessageCircle size={18} /> Send via WhatsApp</a>
        </div>
      </div>
    );
  }

  return (
    <form key={JSON.stringify(v)} action={action} className="space-y-6 rounded-2xl border border-sea-100 bg-white p-6 shadow-sm sm:p-8">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <TrailField />

      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-coral-500">Step 1</p>
        <h2 className="font-display text-2xl font-bold text-sea-900">Your cruise</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={label} htmlFor="cruise">Route *</label>
            <select id="cruise" name="cruise" value={slug} onChange={(e) => { setSlug(e.target.value); setDate(""); }} className={field} required>
              <option value="">Choose a cabin cruise</option>
              {(["Turkey", "Greece"] as const).map((r) => (
                <optgroup key={r} label={r === "Turkey" ? "Turkey" : "Greek islands"}>
                  {cabinCruises.filter((x) => x.region === r).map((x) => <option key={x.slug} value={x.slug}>{x.title} ({x.nights} nights)</option>)}
                </optgroup>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={label} htmlFor="date">Departure date *</label>
            <select id="date" name="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} disabled={!c} required>
              <option value="">{c ? "Choose a date" : "Choose a route first"}</option>
              {c?.departures.map((d) => (
                <option key={d.from} value={d.from}>
                  {c.startDay} {prettyDate(d.from)} to {c.endDay} {prettyDate(d.to)} {cabinYear} · from {money(d.trp ?? d.dbl)} pp{d.onRequest ? " · on request" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="border-t border-sea-100 pt-6">
        <p className="text-xs font-bold uppercase tracking-wider text-coral-500">Step 2</p>
        <h2 className="font-display text-2xl font-bold text-sea-900">Your cabins</h2>
        <div className="mt-4 space-y-3">
          {dep?.mst && <Stepper name="mst" value={mst} onChange={setMst} title="Master cabins" note="2 guests sharing" price={<><Money eur={dep.mst} /> pp</>} />}
          <Stepper name="dbl" value={dbl} onChange={setDbl} title="Double cabins" note="2 guests sharing" price={dep && <><Money eur={dep.dbl} /> pp</>} />
          {dep?.trp && <Stepper name="trp" value={trp} onChange={setTrp} title="Triple cabins" note="3 guests sharing" price={<><Money eur={dep.trp} /> pp</>} />}
          <Stepper name="sng" value={sng} onChange={setSng} title="Single cabins" note="1 guest" price={dep && <Money eur={dep.sng} />} />
        </div>
        <div className="mt-4 rounded-xl bg-cream-100 p-4">
          {c && dep ? (
            <>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-slate-700">{guests} {guests === 1 ? "guest" : "guests"}, cruise price</span>
                <span className="font-display text-2xl font-bold text-sea-900"><Money eur={total} /></span>
              </div>
              <p className="mt-1 text-sm text-slate-600">Plus port charges of <Money eur={c.portCharge} /> per person (<Money eur={c.portCharge * guests} />), {c.portChargeWhen}. VAT included.<FxNote /></p>
              {dep.onRequest && <p className="mt-1 text-sm font-semibold text-coral-500">This week is on request: we check the cabins with the boat for you.</p>}
            </>
          ) : (
            <p className="text-sm text-slate-600">Choose a route and a date to see your price.</p>
          )}
        </div>
      </div>

      <div className="border-t border-sea-100 pt-6">
        <p className="text-xs font-bold uppercase tracking-wider text-coral-500">Step 3</p>
        <h2 className="font-display text-2xl font-bold text-sea-900">Your details</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="name">Full name *</label>
            <input id="name" name="name" required autoComplete="name" defaultValue={v.name} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="email">Email *</label>
            <input id="email" name="email" type="email" required autoComplete="email" defaultValue={v.email} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="phone">WhatsApp phone number *</label>
            <PhoneField required defaultNumber={(v.phone ?? "").replace(/^\+\d+\s*/, "")} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="country">Country of residence</label>
            <input id="country" name="country" autoComplete="country-name" defaultValue={v.country} className={field} />
          </div>
          <div className="sm:col-span-2">
            <label className={label} htmlFor="message">Anything we should know? (optional)</label>
            <textarea id="message" name="message" rows={3} defaultValue={v.message} placeholder="Special menu, celebrations, extra night on board, transfers…" className={field} />
          </div>
        </div>
      </div>

      <ConsentField />

      {state?.status === "error" && <p className="rounded-lg bg-coral-500/10 p-3 text-sm font-semibold text-coral-500">{state.message}</p>}

      <button disabled={pending} className="w-full rounded-full bg-sun-400 py-4 text-lg font-bold uppercase text-sea-950 transition hover:bg-sun-500 disabled:opacity-60">
        {pending ? "Sending…" : "Request My Cabin"}
      </button>
      <p className="text-center text-xs text-slate-500">No payment now. We confirm availability first, then you pay a 30% deposit to secure your cabin.</p>
    </form>
  );
}
