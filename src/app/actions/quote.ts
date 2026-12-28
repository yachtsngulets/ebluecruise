"use server";

import { after } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { notifyOffice, type MailRow } from "@/lib/notify";
import { boatOf, logEnquiry, parseTrail } from "@/lib/enquiry-log";
import { isLang, LANG_META } from "@/i18n/config";
import { FORMS } from "@/i18n/forms";

export type QuoteState =
  | { status: "sent"; name: string }
  | { status: "manual"; summary: string } // no backend yet: visitor finishes via WhatsApp or email
  | { status: "error"; message: string; values: Record<string, string> }
  | null;

const str = (f: FormData, k: string, max = 500) => String(f.get(k) ?? "").trim().slice(0, max);
// The phone field posts the dial code and the number separately; keep an older single "phone" field working too.
const joinPhone = (f: FormData) => {
  const n = str(f, "phoneNumber", 30).replace(/^0+/, "");
  const d = str(f, "phoneDial", 4).replace(/\D/g, "");
  return n ? (n.startsWith("+") ? n : `+${d} ${n}`).slice(0, 40) : str(f, "phone", 40);
};
const validDate = (s: string) => (/^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null);

export async function requestQuote(_prev: QuoteState, form: FormData): Promise<QuoteState> {
  const v = {
    name: str(form, "name", 120),
    email: str(form, "email", 200).toLowerCase(),
    phone: joinPhone(form),
    guests: str(form, "guests", 3),
    dateFrom: str(form, "dateFrom", 10),
    dateTo: str(form, "dateTo", 10),
    flexible: form.get("flexible") ? "yes" : "",
    destination: str(form, "destination", 60),
    boatType: str(form, "boatType", 60),
    budget: str(form, "budget", 60),
    interest: str(form, "interest", 200),
    message: str(form, "message", 3000),
    sourcePage: str(form, "sourcePage", 200),
    // Birthday page form only (src/components/BirthdayQuoteForm.tsx).
    occasion: str(form, "occasion", 60),
    celebrationDate: str(form, "celebrationDate", 10),
    month: str(form, "month", 30),
    extras: form.getAll("extras").map((x) => String(x).slice(0, 30)).slice(0, 6).join(", "),
  };
  const celebration = Boolean(v.occasion || v.celebrationDate || v.month || v.extras);
  const celebrationLines = [
    v.occasion && `Occasion: ${v.occasion}`,
    v.celebrationDate && `Date of the birthday/event: ${v.celebrationDate}`,
    v.month && `Preferred month: ${v.month}`,
    v.extras && `Extras wanted: ${v.extras}`,
  ].filter(Boolean) as string[];
  // Language pilot: German, Italian and Spanish pages post their language so the office knows how the guest wrote.
  const langRaw = str(form, "lang", 2);
  const lang = isLang(langRaw) ? langRaw : "en";
  const err = FORMS[lang].errors;
  const langNote = lang === "en" ? "" : `${LANG_META[lang].label} (${lang.toUpperCase()}) page`;
  // Honeypot: real visitors never fill this hidden field
  if (str(form, "website")) return { status: "sent", name: v.name };

  if (!v.name) return { status: "error", message: err.name, values: v };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return { status: "error", message: err.email, values: v };
  if (!v.phone) return { status: "error", message: err.phone, values: v };
  if (form.get("consent") !== "yes") return { status: "error", message: err.consent, values: v };
  if (v.dateFrom && v.dateTo && v.dateTo < v.dateFrom) return { status: "error", message: err.dates, values: v };

  const summary = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    v.phone && `Phone: ${v.phone}`,
    v.interest && `Interested in: ${v.interest}`,
    v.destination && `Destination: ${v.destination}`,
    v.boatType && `Boat type: ${v.boatType}`,
    (v.dateFrom || v.dateTo) && `Dates: ${v.dateFrom || "?"} to ${v.dateTo || "?"}${v.flexible ? " (flexible)" : ""}`,
    v.guests && `Guests: ${v.guests}`,
    v.budget && `Budget: ${v.budget}`,
    ...celebrationLines,
    v.message && `Message: ${v.message}`,
    langNote && `Language: ${langNote}`,
  ]
    .filter(Boolean)
    .join("\n");

  // Statistics only (no name or contact details); runs after the reply, so the guest never waits for it.
  const trail = parseTrail(form.get("trail"));
  after(() =>
    logEnquiry({
      kind: celebration || v.sourcePage === "/birthday-boat-trips" ? "birthday" : "quote",
      boat: boatOf(v.interest, trail.from),
      interest: v.interest,
      page: v.sourcePage,
      ...trail,
      country: str(form, "phoneCountry", 2),
      lang,
      guests: Number(v.guests) || undefined,
      dateFrom: validDate(v.dateFrom) ?? undefined,
      dateTo: validDate(v.dateTo) ?? undefined,
      destination: v.destination || undefined,
      boatType: v.boatType || undefined,
      budget: v.budget || undefined,
    }),
  );

  let saved = false;
  const db = createAdminClient();
  if (db) {
    const { error } = await db.from("quote_requests").insert({
      name: v.name,
      email: v.email,
      phone: v.phone || null,
      guests: v.guests ? Number(v.guests) || null : null,
      date_from: validDate(v.dateFrom),
      date_to: validDate(v.dateTo),
      flexible: Boolean(v.flexible),
      destination: v.destination || null,
      boat_type: v.boatType || null,
      budget: v.budget || null,
      interest: [v.occasion, v.interest].filter(Boolean).join(" · ") || null,
      message: [...celebrationLines, v.message].filter(Boolean).join("\n") || null,
      source_page: v.sourcePage || null,
    });
    saved = !error;
  }

  // Email first: it is what reaches Barış straight away.
  const emailed = await notifyOffice({
    heading: "New quote request",
    sections: [
      { title: "Guest information", rows: [["Full name", v.name], ["Email", v.email, "email"], ["Telephone / WhatsApp", v.phone, "phone"], ["Message on WhatsApp", v.phone && `https://wa.me/${v.phone.replace(/\D/g, "")}`, "link"]] },
      {
        title: "Yacht charter information",
        rows: [
          ["Interested in", v.interest],
          ["Destination", v.destination],
          ["Boat type", v.boatType],
          ["Dates", (v.dateFrom || v.dateTo) && `${v.dateFrom || "?"} to ${v.dateTo || "?"}`],
          ["Are the dates flexible?", v.flexible ? "Yes" : "No"],
          ["Number of guests", v.guests],
          ["Budget", v.budget],
          ["Message", v.message],
          ["Guest language", langNote],
        ],
      },
      ...(celebration
        ? [{ title: "Celebration (birthday page form)", rows: [["Occasion", v.occasion], ["Date of the birthday / event", v.celebrationDate], ["Preferred month", v.month], ["Extras wanted", v.extras]] as MailRow[] }]
        : []),
      { title: "Source", rows: [["Privacy consent", `Agreed on ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC`], ["Sent from page", v.sourcePage && `https://ebluecruise.com${v.sourcePage}`, "link"]] },
    ],
    subject: `${lang === "en" ? "" : `[${lang.toUpperCase()}] `}${celebration ? "[Birthday page] " : ""}New quote request: ${v.name}${v.occasion || v.interest ? ` (${[v.occasion, v.interest].filter(Boolean).join(", ")})` : ""}`, text: summary, replyTo: { email: v.email, name: v.name } });

  if (saved || emailed) return { status: "sent", name: v.name };
  return { status: "manual", summary };
}
