"use server";

import { notifyOffice } from "@/lib/notify";
import { site } from "@/lib/site";

export type ReviewState = { status: "sent"; name: string } | { status: "error"; message: string; values: Record<string, string> } | null;

const str = (f: FormData, k: string, max = 500) => String(f.get(k) ?? "").trim().slice(0, max);

/** Guest review form: nothing is published automatically, the review is emailed to the office for checking. */
export async function sendReview(_prev: ReviewState, form: FormData): Promise<ReviewState> {
  const v = {
    name: str(form, "name", 120),
    country: str(form, "country", 80),
    boat: str(form, "boat", 120),
    month: str(form, "month", 7),
    booking: str(form, "booking", 200),
    rating: str(form, "rating", 1),
    comment: str(form, "comment", 4000),
  };
  if (str(form, "website")) return { status: "sent", name: v.name };

  if (!v.name) return { status: "error", message: "Please tell us your name.", values: v };
  if (!v.boat) return { status: "error", message: "Please choose your boat.", values: v };
  if (!/^\d{4}-\d{2}$/.test(v.month)) return { status: "error", message: "Please choose the month of your charter.", values: v };
  if (!v.booking) return { status: "error", message: "Please enter your booking number or the email you booked with.", values: v };
  if (!/^[1-5]$/.test(v.rating)) return { status: "error", message: "Please choose a rating from 1 to 5.", values: v };
  if (v.comment.length < 20) return { status: "error", message: "Please write a few words about your cruise.", values: v };
  if (form.get("consent") !== "yes") return { status: "error", message: "Please tick the consent box to send your review.", values: v };

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.booking);
  const text = [
    "NEW GUEST REVIEW (not published)",
    `Name: ${v.name}`,
    v.country && `Country: ${v.country}`,
    `Boat: ${v.boat}`,
    `Charter month: ${v.month}`,
    `Booking no. or email: ${v.booking}`,
    `Rating: ${v.rating} / 5`,
    `Review: ${v.comment}`,
  ]
    .filter(Boolean)
    .join("\n");

  const emailed = await notifyOffice({
    to: site.email,
    heading: "New guest review (not published)",
    subject: `Guest review: ${v.boat}, ${v.month} (${v.name}, ${v.rating}/5)`,
    text,
    ...(isEmail ? { replyTo: { email: v.booking, name: v.name } } : {}),
    sections: [
      { title: "Guest", rows: [["Name", v.name], ["Country", v.country], ["Booking no. or email", v.booking, isEmail ? "email" : undefined]] },
      { title: "Review", rows: [["Boat", v.boat], ["Charter month", v.month], ["Rating", `${v.rating} / 5`], ["Review", v.comment]] },
      { title: "Source", rows: [["Consent", `Agreed on ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC`], ["Page", "https://ebluecruise.com/reviews/new", "link"]] },
    ],
  });

  if (emailed) return { status: "sent", name: v.name };
  return { status: "error", message: `Sorry, your review could not be sent. Please email it to ${site.email}.`, values: v };
}
