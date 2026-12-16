import { connection } from "next/server";
import sitemap from "@/app/sitemap";
import { site } from "@/lib/site";
import { submitIndexNow } from "@/lib/indexnow";

/**
 * Manual IndexNow ping: /api/indexnow?paths=/,/itineraries/turkey
 * Only paths that are in our own sitemap are accepted, so it can only ever announce this site's pages.
 */
export async function GET(req: Request) {
  await connection();
  const known = new Set((await sitemap()).map((e) => e.url.replace(site.url, "") || "/"));
  const asked = (new URL(req.url).searchParams.get("paths") ?? "").split(",").map((p) => p.trim()).filter(Boolean);
  const paths = [...new Set(asked)].filter((p) => known.has(p)).slice(0, 100);
  if (!paths.length) return Response.json({ error: "no known paths" }, { status: 400 });
  const r = await submitIndexNow(paths);
  return Response.json({ indexnowStatus: r.status, submitted: paths }, { headers: { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" } });
}
