"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, PartyPopper } from "lucide-react";
import { requestQuote, type QuoteState } from "@/app/actions/quote";
import { site } from "@/lib/site";
import { PhoneField } from "@/components/PhoneField";
import { ConsentField } from "@/components/ConsentField";
import { TrailField, useLeadEvent } from "@/components/VisitTrail";
// Kept here (not imported from lib/birthday) so the boat data stays out of the browser bundle.
const BIRTHDAY_HREF = "/birthday-boat-trips";
const birthdayYear = 2027;

const field = "w-full rounded-xl border border-sea-100 bg-white px-4 py-3 text-sea-950 outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-100";

const OCCASIONS = ["30th birthday", "40th birthday", "50th birthday", "60th birthday", "Other birthday", "Anniversary", "Other celebration"];
const MONTHS = ["May", "June", "July", "August", "September", "October"].map((m) => `${m} ${birthdayYear}`);
const EXTRAS = ["Birthday cake", "Decorations", "DJ party", "Live music"];

/**
 * Quote form used only on the birthday page. It posts to the normal quote action with sourcePage = BIRTHDAY_HREF
 * and an "occasion" field, so the office email is marked as a birthday request.
 */
export function BirthdayQuoteForm({ layout = "card", idPrefix = "b" }: { layout?: "card" | "band"; idPrefix?: string }) {
  const [state, action, pending] = useActionState<QuoteState, FormData>(requestQuote, null);
  useLeadEvent(state?.status === "sent", "birthday");
  const boat = (useSearchParams().get("boat") ?? "").slice(0, 80);

  if (state?.status === "sent") {
    return (
      <div className="rounded-2xl border border-sea-100 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-sea-500" size={48} />
        <p className="mt-3 font-display text-3xl font-bold text-sea-900">Thank you, {state.name.split(" ")[0]}!</p>
        <p className="mt-2 text-slate-600">
          {site.broker.firstName} will check the boats for your celebration and reply within 24 hours. For a faster answer, message us on WhatsApp.
        </p>
        <a href={`https://wa.me/${site.whatsapp}`} rel="nofollow noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white">
          <MessageCircle size={18} /> WhatsApp {site.phone}
        </a>
      </div>
    );
  }

  if (state?.status === "manual") {
    const text = `Hi ${site.broker.firstName}, I'd like a quote for a birthday boat trip:\n\n${state.summary}`;
    return (
      <div className="rounded-2xl border border-sea-100 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-sea-500" size={48} />
        <p className="mt-3 font-display text-3xl font-bold text-sea-900">Almost there</p>
        <p className="mt-2 text-slate-600">Send your request on WhatsApp or by email to {site.email} and we reply within 24 hours.</p>
        <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`} rel="nofollow noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white">
          <MessageCircle size={18} /> Send on WhatsApp
        </a>
      </div>
    );
  }

  const v = state?.status === "error" ? state.values : {};
  const band = layout === "band";
  const f = `${field} py-2.5`;
  const lab = "mb-1 block text-xs font-semibold uppercase tracking-wide text-sea-900";
  return (
    <form
      key={JSON.stringify(v)}
      action={action}
      className={band ? "rounded-2xl bg-white p-5 shadow-xl ring-1 ring-sea-100 sm:p-6" : "rounded-2xl bg-white/95 p-5 text-left shadow-2xl ring-1 ring-white/40 backdrop-blur sm:p-6"}
    >
      <input type="hidden" name="sourcePage" value={BIRTHDAY_HREF} />
      <input type="hidden" name="lang" value="en" />
      <input type="hidden" name="destination" value="Turkey" />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <TrailField />

      <div className={band ? "mb-4 flex flex-wrap items-end justify-between gap-2" : "mb-4"}>
        <p className="flex items-center gap-2 font-display text-2xl font-bold text-sea-900">
          <PartyPopper className="text-coral-500" size={24} /> Plan your birthday trip
        </p>
        <p className="text-sm text-slate-600">Free quote within 24 hours. No obligation.</p>
      </div>

      {boat && <input type="hidden" name="interest" value={boat} />}
      {boat && <p className="mb-3 rounded-lg bg-cream-50 px-3 py-2 text-sm text-sea-900">Boat: <strong>{boat}</strong></p>}

      <div className={band ? "grid grid-cols-2 gap-3 lg:grid-cols-4" : "grid grid-cols-2 gap-3"}>
        <div className={band ? "" : "col-span-2"}>
          <label className={lab} htmlFor={`${idPrefix}-occasion`}>Celebrating</label>
          <select id={`${idPrefix}-occasion`} name="occasion" defaultValue={v.occasion ?? ""} className={f}>
            <option value="">Choose…</option>
            {OCCASIONS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className={lab} htmlFor={`${idPrefix}-month`}>Month</label>
          <select id={`${idPrefix}-month`} name="month" defaultValue={v.month ?? ""} className={f}>
            <option value="">Not sure yet</option>
            {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <label className={lab} htmlFor={`${idPrefix}-guests`}>Guests</label>
          <input id={`${idPrefix}-guests`} name="guests" type="number" min={1} max={80} defaultValue={v.guests} placeholder="e.g. 12" className={f} />
        </div>
        {band && (
          <div>
            <label className={lab} htmlFor={`${idPrefix}-date`}>Birthday date</label>
            <input id={`${idPrefix}-date`} name="celebrationDate" type="date" defaultValue={v.celebrationDate} className={f} />
          </div>
        )}
        <div>
          <label className={lab} htmlFor={`${idPrefix}-name`}>Full name</label>
          <input id={`${idPrefix}-name`} name="name" required autoComplete="name" defaultValue={v.name} className={f} />
        </div>
        <div>
          <label className={lab} htmlFor={`${idPrefix}-email`}>Email</label>
          <input id={`${idPrefix}-email`} name="email" type="email" required autoComplete="email" defaultValue={v.email} className={f} />
        </div>
        <div className="col-span-2">
          <label className={lab} htmlFor={`${idPrefix}-phone`}>Phone / WhatsApp</label>
          <PhoneField id={`${idPrefix}-phone`} required defaultNumber={(v.phone ?? "").replace(/^\+\d+\s*/, "")} className={f} />
        </div>
      </div>

      <details className="group mt-3 text-sm" open={Boolean(v.extras || v.message || v.celebrationDate)}>
        <summary className="cursor-pointer list-none font-semibold text-sea-700 hover:text-coral-500">
          <span className="group-open:hidden">{band ? "+ Add extras or a note" : "+ Add the birthday date, extras or a note"}</span>
          <span className="hidden group-open:inline">{band ? "− Extras and note" : "− Birthday date, extras and note"}</span>
        </summary>
        <div className="mt-3 space-y-3">
          {!band && (
            <div>
              <label className={lab} htmlFor={`${idPrefix}-date`}>Date of the birthday</label>
              <input id={`${idPrefix}-date`} name="celebrationDate" type="date" defaultValue={v.celebrationDate} className={f} />
            </div>
          )}
          <fieldset>
            <legend className={lab}>Extras</legend>
            <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
              {EXTRAS.map((x) => (
                <label key={x} className="flex items-center gap-1.5 text-sm text-slate-700">
                  <input type="checkbox" name="extras" value={x} defaultChecked={(v.extras ?? "").includes(x)} className="h-4 w-4 accent-sea-700" /> {x}
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label className={lab} htmlFor={`${idPrefix}-message`}>Note</label>
            <textarea id={`${idPrefix}-message`} name="message" rows={2} defaultValue={v.message} placeholder="Ages, children, a surprise, special diets, budget…" className={f} />
          </div>
        </div>
      </details>

      <div className={band ? "mt-4 grid items-center gap-3 lg:grid-cols-[1fr_280px]" : "mt-4 space-y-3"}>
        <ConsentField compact />
        <button disabled={pending} className="w-full rounded-full bg-sun-400 py-3 font-bold uppercase text-sea-950 transition hover:bg-sun-500 disabled:opacity-60">
          {pending ? "Sending…" : "Check Boats for My Date"}
        </button>
      </div>
      {state?.status === "error" && <p className="mt-3 rounded-lg bg-coral-500/10 p-3 text-sm font-semibold text-coral-500">{state.message}</p>}
    </form>
  );
}
