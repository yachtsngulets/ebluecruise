"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { notifyOffice } from "@/lib/notify";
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
  };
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
    v.message && `Message: ${v.message}`,
    langNote && `Language: ${langNote}`,
  ]
    .filter(Boolean)
    .join("\n");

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
      interest: v.interest || null,
      message: v.message || null,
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
      { title: "Source", rows: [["Privacy consent", `Agreed on ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC`], ["Sent from page", v.sourcePage && `https://ebluecruise.com${v.sourcePage}`, "link"]] },
    ],
    subject: `${lang === "en" ? "" : `[${lang.toUpperCase()}] `}New quote request: ${v.name}${v.interest ? ` (${v.interest})` : ""}`, text: summary, replyTo: { email: v.email, name: v.name } });

  if (saved || emailed) return { status: "sent", name: v.name };
  return { status: "manual", summary };
}
