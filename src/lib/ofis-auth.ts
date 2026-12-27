import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Sign-in for the office pages (/ofis): a link emailed to the office address, no password.
 * Tokens are signed with a key derived from the Brevo key, so there is no extra secret to look after.
 */
const COOKIE = "ebc_ofis";
const SESSION_DAYS = 180;
const LINK_MINUTES = 30;

type Use = "link" | "session";

function sign(use: Use, exp: number): string | null {
  const key = process.env.BREVO_API_KEY;
  if (!key) return null;
  return createHmac("sha256", key).update(`ebc-ofis-v1:${use}:${exp}`).digest("base64url");
}

function make(use: Use, ms: number) {
  const exp = Date.now() + ms;
  const sig = sign(use, exp);
  return sig ? `${exp}.${sig}` : null;
}

function valid(use: Use, token: string | undefined) {
  const [e, sig] = (token ?? "").split(".");
  const exp = Number(e);
  if (!sig || !Number.isSafeInteger(exp) || exp < Date.now()) return false;
  const want = sign(use, exp);
  if (!want) return false;
  const a = Buffer.from(sig);
  const b = Buffer.from(want);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const makeLinkToken = () => make("link", LINK_MINUTES * 60_000);
export const isLinkToken = (t: string | undefined) => valid("link", t);
export const isOffice = async () => valid("session", (await cookies()).get(COOKIE)?.value);

export async function startSession() {
  const token = make("session", SESSION_DAYS * 86_400_000);
  if (!token) return;
  (await cookies()).set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/ofis", maxAge: SESSION_DAYS * 86_400 });
}
