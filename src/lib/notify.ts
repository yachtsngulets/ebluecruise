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
