import type { NextRequest } from "next/server";
import { boatOf, logEnquiry, parseTrail } from "@/lib/enquiry-log";

/** Counts taps on the WhatsApp buttons (sent by countWhatsApp in lib/visit-trail.ts). */
export async function POST(req: NextRequest) {
  const done = new Response(null, { status: 204 });
  // Browsers always send Origin on a beacon; other sites and simple bots are ignored.
  if (req.headers.get("origin")?.replace(/^https?:\/\//, "") !== req.headers.get("host")) return done;
  const body = await req.text();
  if (body.length > 1000) return done;
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(body);
  } catch {
    return done;
  }
  if (typeof data?.page !== "string") return done;
  const trail = parseTrail(data);
  await logEnquiry({ kind: "whatsapp", page: data.page, ...trail, boat: boatOf("", data.page), country: req.headers.get("x-vercel-ip-country") ?? undefined });
  return done;
}
