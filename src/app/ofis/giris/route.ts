import { NextResponse, type NextRequest } from "next/server";
import { isLinkToken, startSession } from "@/lib/ofis-auth";

/** Opens the emailed sign-in link and remembers this browser. */
export async function GET(req: NextRequest) {
  const ok = isLinkToken(req.nextUrl.searchParams.get("t") ?? undefined);
  if (ok) await startSession();
  return NextResponse.redirect(new URL(ok ? "/ofis/talepler" : "/ofis/talepler?giris=eski", req.url));
}
