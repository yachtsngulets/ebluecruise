import { connection } from "next/server";
import { site } from "@/lib/site";

/** Health check for form emails: says which provider is configured and whether Brevo accepts the key and sender. No secrets are returned. */
export async function GET() {
  await connection();
  const from = process.env.NOTIFY_FROM_EMAIL || site.email;
  const key = process.env.BREVO_API_KEY;
  const out: Record<string, unknown> = { brevoKeySet: Boolean(key), resendKeySet: Boolean(process.env.RESEND_API_KEY), sender: from };
  if (key) {
    const acc = await fetch("https://api.brevo.com/v3/account", { headers: { "api-key": key, Accept: "application/json" }, cache: "no-store" }).catch(() => null);
    out.brevoKeyAccepted = acc?.ok ?? false;
    out.brevoAccountStatus = acc?.status ?? null;
    if (acc?.ok) {
      const s = await fetch("https://api.brevo.com/v3/senders", { headers: { "api-key": key, Accept: "application/json" }, cache: "no-store" }).catch(() => null);
      const data = s?.ok ? ((await s.json()) as { senders?: { email: string; active: boolean }[] }) : null;
      const me = data?.senders?.find((x) => x.email.toLowerCase() === from.toLowerCase());
      out.senderFound = Boolean(me);
      out.senderActive = me?.active ?? false;
    }
  }
  return Response.json(out, { headers: { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" } });
}
