"use client";

import { useActionState } from "react";
import { CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { requestQuote, type QuoteState } from "@/app/actions/quote";
import { site } from "@/lib/site";

const destinations = ["Turkey (Bodrum)", "Turkey (Marmaris)", "Turkey (Fethiye / Göcek)", "Greek Islands", "Croatia", "Not sure yet"];
const boatTypes = ["Gulet", "Motorsailer", "Motor Yacht", "Trawler", "Catamaran", "Bareboat", "Cabin Charter", "Not sure yet"];
const budgets = ["Up to €10,000 / week", "€10,000 – €25,000 / week", "€25,000 – €50,000 / week", "€50,000+ / week", "Prefer not to say"];

const field = "w-full rounded-xl border border-sea-100 bg-white px-4 py-3 text-sea-950 outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-100";
const label = "mb-1 block text-sm font-semibold text-sea-900";

export function QuoteForm({ interest = "", sourcePage = "" }: { interest?: string; sourcePage?: string }) {
  const [state, action, pending] = useActionState<QuoteState, FormData>(requestQuote, null);

  if (state?.status === "sent") {
    return (
      <div className="rounded-2xl border border-sea-100 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-sea-500" size={48} />
        <h2 className="mt-3 font-display text-3xl font-bold text-sea-900">Thank you, {state.name.split(" ")[0]}!</h2>
        <p className="mt-2 text-slate-600">
          {site.broker.firstName} will reply within 24 hours with hand-picked yacht options and prices. For a faster answer, message us on WhatsApp.
        </p>
        <a href={`https://wa.me/${site.whatsapp}`} className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white">
          <MessageCircle size={18} /> WhatsApp {site.phone}
        </a>
      </div>
    );
  }

  if (state?.status === "manual") {
    const text = `Hello ${site.broker.firstName}, I would like a quote for a blue cruise.\n\n${state.summary}`;
    return (
      <div className="rounded-2xl border border-sea-100 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-sea-500" size={48} />
        <h2 className="mt-3 font-display text-3xl font-bold text-sea-900">Almost done: one tap to send</h2>
        <p className="mt-2 text-slate-600">Your details are ready. Choose how to send them and {site.broker.firstName} will reply within 24 hours.</p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white">
            <MessageCircle size={18} /> Send via WhatsApp
          </a>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent("Blue cruise quote request")}&body=${encodeURIComponent(text)}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-sea-700 px-6 py-3 font-bold text-white">
            <Mail size={18} /> Send via Email
          </a>
        </div>
      </div>
    );
  }

  const v = state?.status === "error" ? state.values : {};
  return (
    <form key={JSON.stringify(v)} action={action} className="space-y-5 rounded-2xl border border-sea-100 bg-white p-6 shadow-sm sm:p-8">
      <input type="hidden" name="sourcePage" value={sourcePage} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {interest && (
        <div>
          <label className={label} htmlFor="interest">You are asking about</label>
          <input id="interest" name="interest" defaultValue={v.interest ?? interest} className={`${field} bg-cream-50 font-semibold`} />
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="destination">Where would you like to sail?</label>
          <select id="destination" name="destination" defaultValue={v.destination ?? ""} className={field}>
            <option value="">Choose a destination</option>
            {destinations.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="boatType">Boat type</label>
          <select id="boatType" name="boatType" defaultValue={v.boatType ?? ""} className={field}>
            <option value="">Any boat type</option>
            {boatTypes.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="dateFrom">From</label>
          <input id="dateFrom" name="dateFrom" type="date" defaultValue={v.dateFrom} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="dateTo">To</label>
          <input id="dateTo" name="dateTo" type="date" defaultValue={v.dateTo} className={field} />
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-700 sm:col-span-2">
          <input type="checkbox" name="flexible" defaultChecked={Boolean(v.flexible)} className="h-4 w-4 accent-sea-700" /> My dates are flexible
        </label>
        <div>
          <label className={label} htmlFor="guests">Number of guests</label>
          <input id="guests" name="guests" type="number" min={1} max={60} defaultValue={v.guests} placeholder="e.g. 8" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="budget">Budget (optional)</label>
          <select id="budget" name="budget" defaultValue={v.budget ?? ""} className={field}>
            <option value="">Choose a range</option>
            {budgets.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-5 border-t border-sea-100 pt-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">Your name *</label>
          <input id="name" name="name" required autoComplete="name" defaultValue={v.name} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" required autoComplete="email" defaultValue={v.email} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="phone">Phone / WhatsApp (optional)</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} placeholder="+44 …" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="message">Anything else? (optional)</label>
          <textarea id="message" name="message" rows={4} defaultValue={v.message} placeholder="Occasion, children on board, food wishes, route ideas…" className={field} />
        </div>
      </div>

      {state?.status === "error" && <p className="rounded-lg bg-coral-500/10 p-3 text-sm font-semibold text-coral-500">{state.message}</p>}

      <button disabled={pending} className="w-full rounded-full bg-sun-400 py-4 text-lg font-bold uppercase text-sea-950 transition hover:bg-sun-500 disabled:opacity-60">
        {pending ? "Sending…" : "Get My Free Quote"}
      </button>
      <p className="text-center text-xs text-slate-500">Free and without obligation. We never share your details.</p>
    </form>
  );
}
