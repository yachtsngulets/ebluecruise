import { cacheLife } from "next/cache";
import galleries from "@/content/galleries.json";
import miryaIds from "@/content/mirya_ids.json";
import type { Yacht } from "@/lib/content";

const MAX_PHOTOS = 30;
const MIRYA = "https://miryaguletcharter.com/wp-content/uploads/";
const SKIP = /logo|icon|cropped|yachts-and-gulets|favicon|banner|map/i;
// Some Mirya posts also hold photos of a sister boat.
const SKIP_FOR: Record<string, RegExp> = { "gul-sultan": /fd-g|freedom/i };

type Media = { source_url: string; media_type: string; mime_type: string };

/** All photos Mirya has attached to a boat's page, oldest upload first. */
async function miryaPhotos(slug: string): Promise<string[]> {
  "use cache";
  cacheLife("days");
  const id = (miryaIds as Record<string, number>)[slug];
  if (!id) return [];
  try {
    const res = await fetch(
      `https://miryaguletcharter.com/wp-json/wp/v2/media?parent=${id}&per_page=100&_fields=source_url,media_type,mime_type`,
      { signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) return [];
    const media = (await res.json()) as Media[];
    return media
      .filter((m) => m.media_type === "image" && /jpe?g|png|webp/i.test(m.mime_type))
      .map((m) => m.source_url)
      .filter((u) => u.startsWith(MIRYA) && /^[\x21-\x7e]+$/.test(u) && !SKIP.test(u) && !SKIP_FOR[slug]?.test(u))
      .reverse();
  } catch {
    return [];
  }
}

/** Full photo gallery for a yacht page: the curated photos first, then the rest of the source gallery. */
export async function getGallery(y: Yacht): Promise<string[]> {
  const extra = (galleries as Record<string, string[]>)[y.slug] ?? [];
  const mirya = await miryaPhotos(y.slug);
  return [...new Set([...y.images, ...extra, ...mirya])].slice(0, MAX_PHOTOS);
}
