"use client";

import { useActionState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { requestQuote, type QuoteState } from "@/app/actions/quote";
import { site } from "@/lib/site";
import { PhoneField } from "@/components/PhoneField";
import { ConsentField } from "@/components/ConsentField";
import { TrailField, useLeadEvent } from "@/components/VisitTrail";
import { useLang } from "@/i18n/LangProvider";
import { BOAT_TYPES as boatTypes, BUDGETS as budgets, DESTINATIONS as destinations, FORMS } from "@/i18n/forms";

const field = "w-full rounded-xl border border-sea-100 bg-white px-4 py-3 text-sea-950 outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-100";
const label = "mb-1 block text-sm font-semibold text-sea-900";

export function QuoteForm({ interest = "", sourcePage = "" }: { interest?: string; sourcePage?: string }) {
  const [state, action, pending] = useActionState<QuoteState, FormData>(requestQuote, null);
  useLeadEvent(state?.status === "sent", "quote");
  const lang = useLang();
  const t = FORMS[lang];

  if (state?.status === "sent") {
    return (
      <div className="rounded-2xl border border-sea-100 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-sea-500" size={48} />
        <h2 className="mt-3 font-display text-3xl font-bold text-sea-900">{t.thanks(state.name.split(" ")[0])}</h2>
        <p className="mt-2 text-slate-600">
          {t.thanksText(site.broker.firstName)}
        </p>
        <a href={`https://wa.me/${site.whatsapp}`} rel="nofollow noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white">
          <MessageCircle size={18} /> WhatsApp {site.phone}
        </a>
      </div>
    );
  }

  if (state?.status === "manual") {
    const text = `${t.waIntro(site.broker.firstName)}\n\n${state.summary}`;
    return (
      <div className="rounded-2xl border border-sea-100 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-sea-500" size={48} />
        <h2 className="mt-3 font-display text-3xl font-bold text-sea-900">{t.almost}</h2>
        <p className="mt-2 text-slate-600">{t.almostText(site.broker.firstName, site.email)}</p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`} rel="nofollow noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white">
            <MessageCircle size={18} /> {t.sendWhatsapp}
          </a>
        </div>
      </div>
    );
  }

  const v = state?.status === "error" ? state.values : {};
  return (
    <form key={JSON.stringify(v)} action={action} className="space-y-5 rounded-2xl border border-sea-100 bg-white p-6 shadow-sm sm:p-8">
      <input type="hidden" name="sourcePage" value={sourcePage} />
      <input type="hidden" name="lang" value={lang} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <TrailField />

      {interest && (
        <div>
          <label className={label} htmlFor="interest">{t.askingAbout}</label>
          <input id="interest" name="interest" defaultValue={v.interest ?? interest} className={`${field} bg-cream-50 font-semibold`} />
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="destination">{t.where}</label>
          <select id="destination" name="destination" defaultValue={v.destination ?? ""} className={field}>
            <option value="">{t.chooseDest}</option>
            {destinations.map((d) => <option key={d} value={d}>{t.destinations[d] ?? d}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="boatType">{t.boatType}</label>
          <select id="boatType" name="boatType" defaultValue={v.boatType ?? ""} className={field}>
            <option value="">{t.anyType}</option>
            {boatTypes.map((d) => <option key={d} value={d}>{t.boatTypes[d] ?? d}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="dateFrom">{t.from}</label>
          <input id="dateFrom" name="dateFrom" type="date" defaultValue={v.dateFrom} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="dateTo">{t.to}</label>
          <input id="dateTo" name="dateTo" type="date" defaultValue={v.dateTo} className={field} />
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-700 sm:col-span-2">
          <input type="checkbox" name="flexible" defaultChecked={Boolean(v.flexible)} className="h-4 w-4 accent-sea-700" /> {t.flexible}
        </label>
        <div>
          <label className={label} htmlFor="guests">{t.guests}</label>
          <input id="guests" name="guests" type="number" min={1} max={60} defaultValue={v.guests} placeholder={t.guestsPh} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="budget">{t.budget}</label>
          <select id="budget" name="budget" defaultValue={v.budget ?? ""} className={field}>
            <option value="">{t.chooseRange}</option>
            {budgets.map((d) => <option key={d} value={d}>{t.budgets[d] ?? d}</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-5 border-t border-sea-100 pt-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">{t.name}</label>
          <input id="name" name="name" required autoComplete="name" defaultValue={v.name} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="email">{t.email}</label>
          <input id="email" name="email" type="email" required autoComplete="email" defaultValue={v.email} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="phone">{t.phone}</label>
          <PhoneField required defaultNumber={(v.phone ?? "").replace(/^\+\d+\s*/, "")} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="message">{t.message}</label>
          <textarea id="message" name="message" rows={4} defaultValue={v.message} placeholder={t.messagePh} className={field} />
        </div>
      </div>

      <ConsentField />

      {state?.status === "error" && <p className="rounded-lg bg-coral-500/10 p-3 text-sm font-semibold text-coral-500">{state.message}</p>}

      <button disabled={pending} className="w-full rounded-full bg-sun-400 py-4 text-lg font-bold uppercase text-sea-950 transition hover:bg-sun-500 disabled:opacity-60">
        {pending ? t.sending : t.submit}
      </button>
      <p className="text-center text-xs text-slate-500">{t.small}</p>
      {t.replyNote && <p className="text-center text-xs text-slate-500">{t.replyNote}</p>}
    </form>
  );
}
