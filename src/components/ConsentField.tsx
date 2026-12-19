"use client";

import Link from "next/link";
import { useLang } from "@/i18n/LangProvider";
import { ui } from "@/i18n/ui";

export const CONSENT_TEXT = ui("en").consentText;

/** Required privacy consent, with the Privacy Policy linked inside the text (in the page language). */
export function ConsentField({ compact = false }: { compact?: boolean }) {
  const t = ui(useLang());
  const [before, after] = t.consentText.split(t.privacyPolicy);
  if (compact)
    return (
      <label className="flex cursor-pointer items-start gap-2 text-[11px] leading-snug text-slate-500">
        <input type="checkbox" name="consent" value="yes" required className="mt-0.5 h-4 w-4 shrink-0 accent-sea-700" />
        <span>
          {before}
          <Link href="/privacy-policy" target="_blank" className="font-semibold text-sea-700 underline">{t.privacyPolicy}</Link>
          {after}
        </span>
      </label>
    );
  return (
    <fieldset className="rounded-xl border border-sea-100 bg-cream-100 p-4">
      <legend className="px-1 text-sm font-semibold text-sea-900">{t.consentLegend}</legend>
      <p className="text-xs leading-relaxed text-slate-600">
        {before}
        <Link href="/privacy-policy" target="_blank" className="font-semibold text-sea-700 underline">{t.privacyPolicy}</Link>
        {after}
      </p>
      <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm font-semibold text-sea-900">
        <input type="checkbox" name="consent" value="yes" required className="h-4 w-4 accent-sea-700" /> {t.iAgree}
      </label>
    </fieldset>
  );
}
