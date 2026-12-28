import galleries from "@/content/galleries.json";
import miryaGalleries from "@/content/mirya-galleries.json";
import type { Yacht } from "@/lib/content";

const MAX_PHOTOS = 30;

/**
 * Full photo gallery for a yacht page: the curated photos first, then the photos from Mirya's page of the boat.
 * Mirya's photo lists are stored in mirya-galleries.json (snapshot of 2026-12-21, oldest month first). They used to be
 * read live from Mirya's media API, but its firewall refuses servers, which left boats with 5 photos.
 */
export async function getGallery(y: Yacht): Promise<string[]> {
  const extra = (galleries as Record<string, string[]>)[y.slug] ?? [];
  const mirya = (miryaGalleries as Record<string, string[]>)[y.slug] ?? [];
  return [...new Set([...y.images, ...extra, ...mirya])].slice(0, MAX_PHOTOS);
}
