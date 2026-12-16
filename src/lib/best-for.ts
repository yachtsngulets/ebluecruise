import { getCollection } from "@/lib/collections";
import type { Yacht } from "@/lib/content";

/**
 * "Who she is best for": 3–4 short points per boat, worked out from its size, type, deck features and home port.
 * Only codes here; the wording per language lives in src/i18n/boat-page.ts.
 */
export type BestFor =
  | { k: "group"; size: "small" | "mid" | "large" | "xl"; guests: number }
  | { k: "twoMasters" }
  | { k: "jacuzzi" }
  | { k: "style"; category: string }
  | { k: "area"; port: string };

const AREA_PORTS = ["bodrum", "marmaris", "fethiye", "gocek", "bozburun", "split", "rhodes", "kos", "athens"];

export function bestFor(y: Yacht): BestFor[] {
  const out: BestFor[] = [];
  if (y.guests) {
    const g = y.guests;
    out.push({ k: "group", guests: g, size: g <= 4 ? "small" : g <= 8 ? "mid" : g <= 12 ? "large" : "xl" });
  }
  if (getCollection("2-master-cabins")?.boats.includes(y.slug)) out.push({ k: "twoMasters" });
  if (getCollection("jacuzzi")?.boats.includes(y.slug)) out.push({ k: "jacuzzi" });
  out.push({ k: "style", category: y.category });
  if (AREA_PORTS.includes(y.port)) out.push({ k: "area", port: y.port });
  return out.slice(0, 4);
}
