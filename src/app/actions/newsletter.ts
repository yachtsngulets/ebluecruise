"use server";

import { createAdminClient } from "@/lib/supabase/admin";

export type NewsletterState = { ok: boolean; message: string } | null;

export async function subscribe(_prev: NewsletterState, form: FormData): Promise<NewsletterState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const source = String(form.get("source") ?? "").slice(0, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: "Please enter a valid email address." };

  const db = createAdminClient();
  if (!db) return { ok: false, message: "Sign-up opens very soon. Meanwhile, write to info@ebluecruise.com." };

  const { error } = await db.from("newsletter_subscribers").upsert({ email, source }, { onConflict: "email" });
  if (error) return { ok: false, message: "Something went wrong. Please try again." };
  return { ok: true, message: "Thank you! Last minute deals will land in your inbox." };
}
