import { connection } from "next/server";
import { site } from "@/lib/site";
import { brevoRequest } from "@/lib/notify";

/** Health check for form emails: says which provider is configured and whether Brevo accepts the key and sender. No secrets are returned. */
export async function GET() {
  await connection();
  const from = process.env.NOTIFY_FROM_EMAIL || site.email;
  const key = process.env.BREVO_API_KEY;
  const out: Record<string, unknown> = { brevoKeySet: Boolean(key), resendKeySet: Boolean(process.env.RESEND_API_KEY), sender: from };
  if (key) {
    // Shape only, never the key: tells an API key (xkeysib-) from an SMTP key (xsmtpsib-) or a pasted space.
    out.keyType = key.startsWith("xkeysib-") ? "api-key" : key.startsWith("xsmtpsib-") ? "smtp-key (wrong type)" : "unknown";
    out.keyHasSpaces = key !== key.trim() || /\s/.test(key);
    out.keyLength = key.length;
    // Transactional permission: a read-only stats call. Contacts permission: list lookup.
    const tx = await brevoRequest("/smtp/statistics/aggregatedReport?days=1");
    out.transactionalAllowed = tx.ok;
    out.transactionalStatus = tx.status;
    out.transactionalError = (tx.data as { message?: string } | null)?.message ?? null;
    const lists = await brevoRequest("/contacts/lists?limit=1&offset=0");
    out.contactsAllowed = lists.ok;
    out.contactsStatus = lists.status;
    out.contactsError = (lists.data as { message?: string } | null)?.message ?? null;
    const all = await brevoRequest<{ lists?: { id: number; name: string; uniqueSubscribers?: number; totalSubscribers?: number }[] }>("/contacts/lists?limit=50&offset=0");
    const nl = all.data?.lists?.find((l) => l.name.toLowerCase() === "ebluecruise newsletter");
    out.newsletterList = nl ? { id: nl.id, subscribers: nl.uniqueSubscribers ?? nl.totalSubscribers ?? null } : null;
  }
  return Response.json(out, { headers: { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" } });
}
