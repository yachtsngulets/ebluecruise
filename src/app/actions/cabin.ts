"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { cabinYear, eur, getCabinCruise } from "@/lib/cabin-cruises";
import { notifyOffice } from "@/lib/notify";

export type CabinState =
  | { status: "sent"; name: string }
  | { status: "manual"; summary: string }
  | { status: "error"; message: string; values: Record<string, string> }
  | null;

const str = (f: FormData, k: string, max = 500) => String(f.get(k) ?? "").trim().slice(0, max);
const int = (s: string) => Math.max(0, Math.min(20, parseInt(s, 10) || 0));

export async function requestCabin(_prev: CabinState, form: FormData): Promise<CabinState> {
  const v = {
    cruise: str(form, "cruise", 80),
    date: str(form, "date", 5),
    dbl: str(form, "dbl", 2),
    trp: str(form, "trp", 2),
    sng: str(form, "sng", 2),
    name: str(form, "name", 120),
    email: str(form, "email", 200).toLowerCase(),
    phone: str(form, "phone", 40),
    country: str(form, "country", 80),
    message: str(form, "message", 3000),
  };
  if (str(form, "website")) return { status: "sent", name: v.name };

  const c = getCabinCruise(v.cruise);
  const dep = c?.departures.find((d) => d.from === v.date);
  const n = { dbl: int(v.dbl), trp: dep?.trp ? int(v.trp) : 0, sng: int(v.sng) };
  const guests = n.dbl * 2 + n.trp * 3 + n.sng;

  if (!c) return { status: "error", message: "Please choose a cruise.", values: v };
  if (!dep) return { status: "error", message: "Please choose a departure date.", values: v };
  if (guests === 0) return { status: "error", message: "Please choose at least one cabin.", values: v };
  if (!v.name) return { status: "error", message: "Please tell us your name.", values: v };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return { status: "error", message: "Please enter a valid email address.", values: v };

  const cruiseTotal = n.dbl * 2 * dep.dbl + n.trp * 3 * (dep.trp ?? 0) + n.sng * dep.sng;
  const port = guests * c.portCharge;
  const cabins = [n.dbl && `${n.dbl} double`, n.trp && `${n.trp} triple`, n.sng && `${n.sng} single`].filter(Boolean).join(", ");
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
      { title: "Guest information", rows: [["Full name", v.name], ["Email", v.email, "email"], ["Telephone / WhatsApp", v.phone, "phone"], ["Country", v.country]] },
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
      { title: "Source", rows: [["Cruise page", `https://ebluecruise.com/cabin-charter/${c.slug}`, "link"]] },
    ],
    subject: `Cabin request: ${c.title}, ${dep.from}.${cabinYear} (${v.name})`, text: summary, replyTo: { email: v.email, name: v.name } });

  if (saved || emailed) return { status: "sent", name: v.name };
  return { status: "manual", summary };
}
