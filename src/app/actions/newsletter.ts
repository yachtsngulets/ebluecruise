"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { addNewsletterContact, notifyOffice } from "@/lib/notify";

export type NewsletterState = { ok: boolean; message: string } | null;

export async function subscribe(_prev: NewsletterState, form: FormData): Promise<NewsletterState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const source = String(form.get("source") ?? "").slice(0, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: "Please enter a valid email address." };

  const db = createAdminClient();
  const stored = db ? !(await db.from("newsletter_subscribers").upsert({ email, source }, { onConflict: "email" })).error : false;
  const listed = await addNewsletterContact(email, source);
  const saved = stored || listed;
  // If neither the Brevo list nor the database took it, email the sign-up to the office so nobody is lost.
  const emailed = saved || (await notifyOffice({ heading: "New newsletter sign-up", sections: [{ title: "Subscriber", rows: [["Email", email, "email"], ["Signed up on", source || "-"]] }], subject: `New newsletter sign-up: ${email}`, text: `Email: ${email}\nPage: ${source || "-"}`, replyTo: { email } }));
  if (!saved && !emailed) return { ok: false, message: "Something went wrong. Please try again, or write to info@ebluecruise.com." };
  return { ok: true, message: "Thank you! Last minute deals will land in your inbox." };
}
