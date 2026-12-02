import Link from "next/link";

export const CONSENT_TEXT =
  "By submitting this form, I agree to the processing of my personal data for the purpose of receiving information about yacht charter services. I confirm that I have read and accept the Privacy Policy and understand that my data will be handled in accordance with GDPR regulations. I acknowledge that submitting this form does not constitute a booking contract and all charters are subject to availability.";

/** Required privacy consent, with the Privacy Policy linked inside the text. */
export function ConsentField() {
  const [before, after] = CONSENT_TEXT.split("Privacy Policy");
  return (
    <fieldset className="rounded-xl border border-sea-100 bg-cream-100 p-4">
      <legend className="px-1 text-sm font-semibold text-sea-900">Privacy consent *</legend>
      <p className="text-xs leading-relaxed text-slate-600">
        {before}
        <Link href="/privacy-policy" target="_blank" className="font-semibold text-sea-700 underline">Privacy Policy</Link>
        {after}
      </p>
      <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm font-semibold text-sea-900">
        <input type="checkbox" name="consent" value="yes" required className="h-4 w-4 accent-sea-700" /> I agree
      </label>
    </fieldset>
  );
}
