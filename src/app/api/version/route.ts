import { connection } from "next/server";

/** The commit this deployment was built from, so the IndexNow workflow knows when a push is live. */
export async function GET() {
  await connection();
  return Response.json({ sha: process.env.VERCEL_GIT_COMMIT_SHA ?? null }, { headers: { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" } });
}
