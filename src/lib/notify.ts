import "server-only";
import { site } from "@/lib/site";

type Mail = { subject: string; text: string; replyTo?: { email: string; name?: string } };

/**
 * Sends a notification email to the office from the server, so the visitor never needs their own mail app.
 * Uses Brevo (BREVO_API_KEY) and falls back to Resend (RESEND_API_KEY). Returns true when a provider accepted it.
 */
export async function notifyOffice({ subject, text, replyTo }: Mail): Promise<boolean> {
  const to = process.env.QUOTE_NOTIFY_EMAIL || site.email;
  const from = process.env.NOTIFY_FROM_EMAIL || site.email;

  const brevo = process.env.BREVO_API_KEY;
  if (brevo) {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": brevo, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        sender: { name: "ebluecruise.com", email: from },
        to: [{ email: to }],
        ...(replyTo ? { replyTo } : {}),
        subject,
        textContent: text,
      }),
    }).catch(() => null);
    if (res?.ok) return true;
    console.error("Brevo send failed", res?.status, await res?.text().catch(() => ""));
  }

  const resend = process.env.RESEND_API_KEY;
  if (resend) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resend}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: `ebluecruise.com <${from}>`, to: [to], reply_to: replyTo?.email, subject, text }),
    }).catch(() => null);
    if (res?.ok) return true;
    console.error("Resend send failed", res?.status);
  }
  return false;
}

const LIST_NAME = "ebluecruise newsletter";
let listIdCache: number | null = null;

async function brevo<T>(path: string, init: RequestInit = {}): Promise<{ ok: boolean; status: number; data: T | null }> {
  const key = process.env.BREVO_API_KEY;
  if (!key) return { ok: false, status: 0, data: null };
  const res = await fetch(`https://api.brevo.com/v3${path}`, {
    ...init,
    cache: "no-store",
    headers: { "api-key": key, "Content-Type": "application/json", Accept: "application/json", ...(init.headers ?? {}) },
  }).catch(() => null);
  if (!res) return { ok: false, status: 0, data: null };
  const data = (await res.json().catch(() => null)) as T | null;
  return { ok: res.ok, status: res.status, data };
}

/** The Brevo list for newsletter sign-ups: BREVO_LIST_ID if set, otherwise the list named "ebluecruise newsletter", created on first use. */
export async function newsletterListId(): Promise<number | null> {
  if (process.env.BREVO_LIST_ID) return Number(process.env.BREVO_LIST_ID) || null;
  if (listIdCache) return listIdCache;
  const lists = await brevo<{ lists?: { id: number; name: string }[] }>("/contacts/lists?limit=50&offset=0");
  const found = lists.data?.lists?.find((l) => l.name.toLowerCase() === LIST_NAME);
  if (found) return (listIdCache = found.id);
  if (!lists.ok) return null;
  const folders = await brevo<{ folders?: { id: number }[] }>("/contacts/folders?limit=10&offset=0");
  let folderId = folders.data?.folders?.[0]?.id;
  if (!folderId) folderId = (await brevo<{ id: number }>("/contacts/folders", { method: "POST", body: JSON.stringify({ name: "ebluecruise" }) })).data?.id;
  if (!folderId) return null;
  const made = await brevo<{ id: number }>("/contacts/lists", { method: "POST", body: JSON.stringify({ name: "ebluecruise newsletter", folderId }) });
  return (listIdCache = made.data?.id ?? null);
}

/** Adds (or updates) a newsletter contact in Brevo. Needs the API key to have Contacts permission. */
export async function addNewsletterContact(email: string, source: string): Promise<boolean> {
  const listId = await newsletterListId();
  if (!listId) return false;
  const res = await brevo("/contacts", {
    method: "POST",
    body: JSON.stringify({ email, listIds: [listId], updateEnabled: true, attributes: { SOURCE: source.slice(0, 100) } }),
  });
  // 201 created, 204 updated; an unknown SOURCE attribute makes Brevo reject, so retry without it.
  if (res.ok) return true;
  const retry = await brevo("/contacts", { method: "POST", body: JSON.stringify({ email, listIds: [listId], updateEnabled: true }) });
  return retry.ok;
}

export { brevo as brevoRequest };
