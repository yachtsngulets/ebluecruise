"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { sendReview, type ReviewState } from "@/app/actions/review";
import { GOOGLE_REVIEW_URL } from "@/lib/testimonials";

const field = "w-full rounded-xl border border-sea-100 bg-white px-4 py-3 text-sea-950 outline-none focus:border-sea-500 focus:ring-2 focus:ring-sea-100";
const label = "mb-1 block text-sm font-semibold text-sea-900";

export function ReviewForm({ boats }: { boats: string[] }) {
  const [state, action, pending] = useActionState<ReviewState, FormData>(sendReview, null);
  const v = state?.status === "error" ? state.values : {};

  if (state?.status === "sent") {
    return (
      <div className="rounded-2xl border border-sea-100 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto text-sea-500" size={48} />
        <h2 className="mt-3 font-display text-3xl font-bold text-sea-900">Thank you, {state.name.split(" ")[0]}!</h2>
        <p className="mt-2 text-slate-600">We have received your review. We check every review against our bookings before it appears on the site.</p>
        <p className="mt-4 text-slate-700">
          You can also share it on Google:{" "}
          <a href={GOOGLE_REVIEW_URL} target="_blank" rel="nofollow noopener" className="font-semibold text-sea-700 underline">leave a Google review</a>.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5 rounded-2xl border border-sea-100 bg-white p-6 shadow-sm">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="r-name" className={label}>Your name *</label>
          <input id="r-name" name="name" required defaultValue={v.name} className={field} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="r-country" className={label}>Country</label>
          <input id="r-country" name="country" defaultValue={v.country} className={field} autoComplete="country-name" />
        </div>
        <div>
          <label htmlFor="r-boat" className={label}>Boat *</label>
          <select id="r-boat" name="boat" required defaultValue={v.boat ?? ""} className={field}>
            <option value="" disabled>Choose your boat</option>
            {boats.map((b) => <option key={b} value={b}>{b}</option>)}
            <option value="Other / not sure">Other / not sure</option>
          </select>
        </div>
        <div>
          <label htmlFor="r-month" className={label}>Charter month *</label>
          <input id="r-month" name="month" type="month" required defaultValue={v.month} className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="r-booking" className={label}>Booking number or the email you booked with *</label>
        <input id="r-booking" name="booking" required defaultValue={v.booking} className={field} />
        <p className="mt-1 text-xs text-slate-500">Only used to check your booking. It is never shown on the site.</p>
      </div>
      <fieldset>
        <legend className={label}>Your rating *</legend>
        <div className="flex gap-3">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-sea-100 px-3 py-2 font-semibold text-sea-900 has-[:checked]:border-sea-500 has-[:checked]:bg-sea-50">
              <input type="radio" name="rating" value={n} required defaultChecked={v.rating === String(n)} className="accent-sea-700" /> {n}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="r-comment" className={label}>Your review *</label>
        <textarea id="r-comment" name="comment" required rows={6} defaultValue={v.comment} className={field} />
      </div>
      <label className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 h-4 w-4 accent-sea-700" />
        <span>
          I agree that eBlueCruise may publish my review with my name and country after checking it, and I accept the{" "}
          <a href="/privacy-policy" target="_blank" className="font-semibold text-sea-700 underline">Privacy Policy</a>.
        </span>
      </label>
      {state?.status === "error" && <p className="rounded-lg bg-coral-500/10 p-3 text-sm font-semibold text-coral-500">{state.message}</p>}
      <button type="submit" disabled={pending} className="w-full rounded-full bg-sun-400 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500 disabled:opacity-60">
        {pending ? "Sending…" : "Send my review"}
      </button>
    </form>
  );
}
