import "server-only";
import { site } from "@/lib/site";

export type MailRow = [label: string, value: string | undefined | null | false, kind?: "email" | "phone" | "link"];
export type MailSection = { title: string; rows: MailRow[] };
type Mail = { to?: string; subject: string; text: string; replyTo?: { email: string; name?: string }; heading?: string; sections?: MailSection[] };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Table-based HTML with inline styles, which is what mail clients (Outlook, Gmail, Apple Mail) render reliably. */
export function mailHtml(heading: string, sections: MailSection[], replyTo?: string): string {
  const navy = "#0b2a4a", gold = "#f5c518", shade = "#eef4fa", line = "#d9e4ef";
  const val = (v: string, kind?: MailRow[2]) => {
    const t = esc(v).replace(/\n/g, "<br>");
    if (kind === "email") return `<a href="mailto:${esc(v)}" style="color:#1a5fa8;">${t}</a>`;
    if (kind === "phone") return `<a href="tel:${esc(v.replace(/[^+\d]/g, ""))}" style="color:#1a5fa8;">${t}</a>`;
    if (kind === "link") return `<a href="${esc(v)}" style="color:#1a5fa8;">${t}</a>`;
    return t;
  };
  const body = sections
    .map((sec) => {
      const rows = sec.rows.filter((r): r is [string, string, MailRow[2]] => Boolean(r[1]));
      if (!rows.length) return "";
      return `<tr><td style="background:${navy};color:#ffffff;font:bold 15px Arial,sans-serif;padding:10px 14px;">${esc(sec.title)}</td></tr>` +
        rows.map(([l, v, k]) =>
          `<tr><td style="background:${shade};font:bold 13px Arial,sans-serif;color:${navy};padding:7px 14px;border-top:1px solid ${line};">${esc(l)}</td></tr>` +
          `<tr><td style="background:#ffffff;font:14px Arial,sans-serif;color:#1f2937;padding:8px 14px 10px 30px;">${val(v, k)}</td></tr>`).join("");
    })
    .join("");
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f3f6f9;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f6f9;padding:20px 0;"><tr><td align="center">
<table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;background:#ffffff;border:1px solid ${line};">
<tr><td style="background:${navy};padding:18px 14px;border-bottom:4px solid ${gold};">
<span style="font:bold 22px Georgia,serif;color:#ffffff;">e<span style="color:${gold};">blue</span>cruise<span style="font-size:14px;color:#cbd5e1;">.com</span></span><br>
<span style="font:14px Arial,sans-serif;color:${gold};">${esc(heading)}</span></td></tr>
${body}
<tr><td style="padding:14px;font:12px Arial,sans-serif;color:#64748b;border-top:1px solid ${line};">${replyTo ? `Hit Reply to answer ${esc(replyTo)} directly. ` : ""}Sent from the form on ebluecruise.com.</td></tr>
</table></td></tr></table></body></html>`;
}

/**
 * Sends a notification email to the office from the server, so the visitor never needs their own mail app.
 * Uses Brevo (BREVO_API_KEY) and falls back to Resend (RESEND_API_KEY). Returns true when a provider accepted it.
 */
export async function notifyOffice({ to: toOverride, subject, text, replyTo, heading, sections }: Mail): Promise<boolean> {
  const html = sections ? mailHtml(heading ?? subject, sections, replyTo?.email) : undefined;
  const to = toOverride || process.env.QUOTE_NOTIFY_EMAIL || site.email;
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
        ...(html ? { htmlContent: html } : {}),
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
      body: JSON.stringify({ from: `ebluecruise.com <${from}>`, to: [to], reply_to: replyTo?.email, subject, text, ...(html ? { html } : {}) }),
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
