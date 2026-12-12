"use client";

import { useActionState } from "react";
import { Mail } from "lucide-react";
import { subscribe, type NewsletterState } from "@/app/actions/newsletter";

export function NewsletterBox({ source }: { source: string }) {
  const [state, action, pending] = useActionState<NewsletterState, FormData>(subscribe, null);
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-sea-900 to-sea-700 p-8 text-white shadow-lg">
      <Mail className="absolute -right-4 -top-4 opacity-20" size={140} />
      <p className="text-xs font-bold uppercase tracking-widest">Insider list</p>
      <h2 className="mt-1 font-display text-3xl font-bold">Get last minute blue cruise deals first</h2>
      <p className="mt-2 max-w-xl text-white/90">
        Free cabins and last minute yacht discounts sell out in hours. Join the list and we will email you before anyone else.
      </p>
      {state?.ok ? (
        <p className="mt-5 rounded-lg bg-white/20 p-3 font-semibold">{state.message}</p>
      ) : (
        <form action={action} className="mt-5 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input type="hidden" name="source" value={source} />
          <input
            type="email"
            name="email"
            required
            placeholder="Your email address"
            aria-label="Email address"
            className="flex-1 rounded-full bg-white px-5 py-3 text-sea-950 outline-none ring-sea-900 focus:ring-2"
          />
          <button disabled={pending} className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500 disabled:opacity-60">
            {pending ? "Joining…" : "Join"}
          </button>
        </form>
      )}
      {state && !state.ok && <p className="mt-3 text-sm font-semibold">{state.message}</p>}
      <p className="mt-3 text-xs text-white/80">No spam. Unsubscribe with one click.</p>
    </section>
  );
}
