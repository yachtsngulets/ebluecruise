"use server";

import { after } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { cabinYear, eur, getCabinCruise } from "@/lib/cabin-cruises";
import { logEnquiry, parseTrail } from "@/lib/enquiry-log";
import { notifyOffice } from "@/lib/notify";

export type CabinState =
  | { status: "sent"; name: string }
  | { status: "manual"; summary: string }
  | { status: "error"; message: string; values: Record<string, string> }
  | null;

const str = (f: FormData, k: string, max = 500) => String(f.get(k) ?? "").trim().slice(0, max);
// The phone field posts the dial code and the number separately; keep an older single "phone" field working too.
const joinPhone = (f: FormData) => {
  const n = str(f, "phoneNumber", 30).replace(/^0+/, "");
  const d = str(f, "phoneDial", 4).replace(/\D/g, "");
  return n ? (n.startsWith("+") ? n : `+${d} ${n}`).slice(0, 40) : str(f, "phone", 40);
};
const int = (s: string) => Math.max(0, Math.min(20, parseInt(s, 10) || 0));

export async function requestCabin(_prev: CabinState, form: FormData): Promise<CabinState> {
  const v = {
    cruise: str(form, "cruise", 80),
    date: str(form, "date", 5),
    mst: str(form, "mst", 2),
    dbl: str(form, "dbl", 2),
    trp: str(form, "trp", 2),
    sng: str(form, "sng", 2),
    name: str(form, "name", 120),
    email: str(form, "email", 200).toLowerCase(),
    phone: joinPhone(form),
    country: str(form, "country", 80),
    message: str(form, "message", 3000),
  };
  if (str(form, "website")) return { status: "sent", name: v.name };

  const c = getCabinCruise(v.cruise);
  const dep = c?.departures.find((d) => d.from === v.date);
  const n = { mst: dep?.mst ? int(v.mst) : 0, dbl: int(v.dbl), trp: dep?.trp ? int(v.trp) : 0, sng: int(v.sng) };
  const guests = n.mst * 2 + n.dbl * 2 + n.trp * 3 + n.sng;

  if (!c) return { status: "error", message: "Please choose a cruise.", values: v };
  if (!dep) return { status: "error", message: "Please choose a departure date.", values: v };
  if (guests === 0) return { status: "error", message: "Please choose at least one cabin.", values: v };
  if (!v.name) return { status: "error", message: "Please tell us your name.", values: v };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return { status: "error", message: "Please enter a valid email address.", values: v };
  if (!v.phone) return { status: "error", message: "Please enter your WhatsApp phone number.", values: v };
  if (form.get("consent") !== "yes") return { status: "error", message: "Please tick the privacy consent box to send your request.", values: v };

  const cruiseTotal = n.mst * 2 * (dep.mst ?? 0) + n.dbl * 2 * dep.dbl + n.trp * 3 * (dep.trp ?? 0) + n.sng * dep.sng;
  const port = guests * c.portCharge;
  const cabins = [n.mst && `${n.mst} master`, n.dbl && `${n.dbl} double`, n.trp && `${n.trp} triple`, n.sng && `${n.sng} single`].filter(Boolean).join(", ");
  const [d, m] = dep.from.split(".");
  const [d2, m2] = dep.to.split(".");

  const summary = [
    `CABIN CHARTER REQUEST`,
    `Cruise: ${c.title} (${c.nights} nights)`,
    `Departure: ${c.startDay} ${dep.from}.${cabinYear} to ${c.endDay} ${dep.to}.${cabinYear}${dep.onRequest ? " (on request)" : ""}`,
    `Cabins: ${cabins} (${guests} guests)`,
    `Estimated cruise price: ${eur(cruiseTotal)} + port charges ${eur(port)}`,
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    v.phone && `Phone: ${v.phone}`,
    v.country && `Country: ${v.country}`,
    v.message && `Message: ${v.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  // Statistics only (no name or contact details); runs after the reply, so the guest never waits for it.
  after(() =>
    logEnquiry({
      kind: "cabin",
      interest: c.title,
      page: `/cabin-charter/${c.slug}`,
      ...parseTrail(form.get("trail")),
      country: str(form, "phoneCountry", 2),
      guests,
      dateFrom: `${cabinYear}-${m}-${d}`,
      dateTo: `${cabinYear}-${m2}-${d2}`,
      destination: c.area,
      boatType: "Cabin Charter",
    }),
  );

  let saved = false;
  const db = createAdminClient();
  if (db) {
    const { error } = await db.from("quote_requests").insert({
      name: v.name,
      email: v.email,
      phone: v.phone || null,
      guests,
      date_from: `${cabinYear}-${m}-${d}`,
      date_to: `${cabinYear}-${m2}-${d2}`,
      flexible: false,
      destination: c.area,
      boat_type: "Cabin Charter",
      budget: `${eur(cruiseTotal)} + ${eur(port)} port charges`,
      interest: `${c.title}: ${cabins}`,
      message: [v.country && `Country: ${v.country}`, v.message].filter(Boolean).join("\n") || null,
      source_page: `/cabin-charter/${c.slug}`,
    });
    saved = !error;
  }

  // Email first: it is what reaches Barış straight away.
  const emailed = await notifyOffice({
    heading: "New cabin charter request",
    sections: [
      { title: "Guest information", rows: [["Full name", v.name], ["Email", v.email, "email"], ["Telephone / WhatsApp", v.phone, "phone"], ["Message on WhatsApp", v.phone && `https://wa.me/${v.phone.replace(/\D/g, "")}`, "link"], ["Country", v.country]] },
      {
        title: "Cabin cruise information",
        rows: [
          ["Cruise", `${c.title} (${c.nights} nights)`],
          ["Departure", `${c.startDay} ${dep.from}.${cabinYear} to ${c.endDay} ${dep.to}.${cabinYear}${dep.onRequest ? " (on request)" : ""}`],
          ["Cabins", `${cabins} (${guests} guests)`],
          ["Estimated price", `${eur(cruiseTotal)} + port charges ${eur(port)}`],
          ["Message", v.message],
        ],
      },
      { title: "Source", rows: [["Privacy consent", `Agreed on ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC`], ["Cruise page", `https://ebluecruise.com/cabin-charter/${c.slug}`, "link"]] },
    ],
    subject: `Cabin request: ${c.title}, ${dep.from}.${cabinYear} (${v.name})`, text: summary, replyTo: { email: v.email, name: v.name } });

  if (saved || emailed) return { status: "sent", name: v.name };
  return { status: "manual", summary };
}
