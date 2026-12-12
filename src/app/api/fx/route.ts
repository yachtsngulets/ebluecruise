import { cacheLife } from "next/cache";
import { parseEcb, type FxRates } from "@/lib/currency";

const ECB = "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml";

/** ECB publishes once a working day around 16:00 CET; checking every few hours is enough. */
async function ecbRates(): Promise<FxRates | null> {
  "use cache";
  cacheLife({ stale: 3600, revalidate: 6 * 3600, expire: 3 * 86400 });
  try {
    const res = await fetch(ECB, { signal: AbortSignal.timeout(5000) });
    return res.ok ? parseEcb(await res.text()) : null;
  } catch {
    return null;
  }
}

/** Daily EUR rates for the approximate USD/GBP/AUD prices. Fetched by the browser only when a visitor picks one. */
export async function GET() {
  const fx = await ecbRates();
  return Response.json(fx ?? { error: "unavailable" }, {
    status: fx ? 200 : 503,
    headers: { "X-Robots-Tag": "noindex", "Cache-Control": fx ? "public, max-age=3600, s-maxage=3600" : "no-store" },
  });
}
