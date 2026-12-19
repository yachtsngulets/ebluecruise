"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, PartyPopper } from "lucide-react";
import { requestQuote, type QuoteState } from "@/app/actions/quote";
import { site } from "@/lib/site";
import { PhoneField } from "@/components/PhoneField";
import { ConsentField } from "@/components/ConsentField";
// Kept here (not imported from lib/birthday) so the boat data stays out of the browser bundle.
const BIRTHDAY_HREF = "/birthday-boat-trips";
const birthdayYear = 2027;

const field = "w-full rounded-xl border border-sea-100 bg-white px-4 py-3 text-sea-950 outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-100";
const label = "mb-1 block text-sm font-semibold text-sea-900";

const OCCASIONS = ["30th birthday", "40th birthday", "50th birthday", "60th birthday", "Other birthday", "Anniversary", "Other celebration"];
const MONTHS = ["May", "June", "July", "August", "September", "October"].map((m) => `${m} ${birthdayYear}`);
const EXTRAS = ["Birthday cake", "Decorations", "DJ party", "Live music"];

/**
 * Quote form used only on the birthday page. It posts to the normal quote action with sourcePage = BIRTHDAY_HREF
 * and an "occasion" field, so the office email is marked as a birthday request.
 */
export function BirthdayQuoteForm() {
  const [state, action, pending] = useActionState<QuoteState, FormData>(requestQuote, null);
  const boat = (useSearchParams().get("boat") ?? "").slice(0, 80);

  if (state?.status === "sent") {
    return (
      <div className="rounded-2xl border border-sea-100 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-sea-500" size={48} />
        <p className="mt-3 font-display text-3xl font-bold text-sea-900">Thank you, {state.name.split(" ")[0]}!</p>
        <p className="mt-2 text-slate-600">
          {site.broker.firstName} will check the boats for your celebration and reply within 24 hours. For a faster answer, message us on WhatsApp.
        </p>
        <a href={`https://wa.me/${site.whatsapp}`} className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white">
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
        <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`} className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white">
          <MessageCircle size={18} /> Send on WhatsApp
        </a>
      </div>
    );
  }

  const v = state?.status === "error" ? state.values : {};
  return (
    <form key={JSON.stringify(v)} action={action} className="space-y-5 rounded-2xl border-2 border-sun-400 bg-white p-6 shadow-md sm:p-8">
      <input type="hidden" name="sourcePage" value={BIRTHDAY_HREF} />
      <input type="hidden" name="lang" value="en" />
      <input type="hidden" name="destination" value="Turkey" />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex items-start gap-3">
        <PartyPopper className="mt-1 shrink-0 text-coral-500" size={28} />
        <div>
          <p className="font-display text-2xl font-bold text-sea-900">Plan your birthday trip</p>
          <p className="text-sm text-slate-600">Tell us the milestone, the month and how many are coming. We reply within 24 hours with boats that are free.</p>
        </div>
      </div>

      {boat && (
        <div>
          <label className={label} htmlFor="b-interest">Boat you are asking about</label>
          <input id="b-interest" name="interest" defaultValue={v.interest ?? boat} className={`${field} bg-cream-50 font-semibold`} />
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="b-occasion">What are you celebrating?</label>
          <select id="b-occasion" name="occasion" defaultValue={v.occasion ?? ""} className={field}>
            <option value="">Choose…</option>
            {OCCASIONS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="b-date">Date of the birthday or event</label>
          <input id="b-date" name="celebrationDate" type="date" defaultValue={v.celebrationDate} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="b-month">Preferred month</label>
          <select id="b-month" name="month" defaultValue={v.month ?? ""} className={field}>
            <option value="">Not sure yet</option>
            {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="b-guests">Number of guests</label>
          <input id="b-guests" name="guests" type="number" min={1} max={80} defaultValue={v.guests} placeholder="e.g. 12" className={field} />
        </div>
      </div>

      <fieldset>
        <legend className={label}>Would you like any extras? <span className="font-normal text-slate-500">(optional)</span></legend>
        <div className="mt-1 flex flex-wrap gap-x-5 gap-y-2">
          {EXTRAS.map((x) => (
            <label key={x} className="flex items-center gap-2 text-sm text-slate-700">
              <input type="checkbox" name="extras" value={x} defaultChecked={(v.extras ?? "").includes(x)} className="h-4 w-4 accent-sea-700" /> {x}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 border-t border-sea-100 pt-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="b-name">Full name</label>
          <input id="b-name" name="name" required autoComplete="name" defaultValue={v.name} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="b-email">Email</label>
          <input id="b-email" name="email" type="email" required autoComplete="email" defaultValue={v.email} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="b-phone">Phone / WhatsApp</label>
          <PhoneField id="b-phone" required defaultNumber={(v.phone ?? "").replace(/^\+\d+\s*/, "")} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="b-message">Anything else? <span className="font-normal text-slate-500">(optional)</span></label>
          <textarea id="b-message" name="message" rows={3} defaultValue={v.message} placeholder="Ages, children, a surprise for someone, special diets, your budget…" className={field} />
        </div>
      </div>

      <ConsentField />

      {state?.status === "error" && <p className="rounded-lg bg-coral-500/10 p-3 text-sm font-semibold text-coral-500">{state.message}</p>}

      <button disabled={pending} className="w-full rounded-full bg-sun-400 py-4 text-lg font-bold uppercase text-sea-950 transition hover:bg-sun-500 disabled:opacity-60">
        {pending ? "Sending…" : "Check Boats for My Date"}
      </button>
      <p className="text-center text-xs text-slate-500">Free and without obligation. We never share your details.</p>
    </form>
  );
}
