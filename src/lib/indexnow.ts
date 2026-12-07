import { site } from "@/lib/site";

/** IndexNow key; the same value is served as plain text at /<key>.txt (public folder). */
export const INDEXNOW_KEY = "7d5a2fbdbd89c14faaef5622840273cd";

export async function submitIndexNow(paths: string[]): Promise<{ status: number; count: number }> {
  const host = new URL(site.url).host;
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `${site.url}/${INDEXNOW_KEY}.txt`, urlList: paths.map((p) => site.url + p) }),
    cache: "no-store",
  }).catch(() => null);
  return { status: res?.status ?? 0, count: paths.length };
}
