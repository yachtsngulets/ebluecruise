import galleries from "@/content/galleries.json";
import miryaGalleries from "@/content/mirya-galleries.json";
import type { Yacht } from "@/lib/content";

const MAX_PHOTOS = 30;

/**
 * Full photo gallery for a yacht page: the curated photos first, then the photos copied from Mirya's page of the boat.
 * Every photo shown from Mirya and yachtsngulets.com is a copy in public/yachts/<slug>/, because both sites can refuse
 * image requests from servers. The https:// entries at the end of a list in mirya-galleries.json are spares beyond
 * MAX_PHOTOS: copy the file into public/ before moving one up.
 */
export async function getGallery(y: Yacht): Promise<string[]> {
  const extra = (galleries as Record<string, string[]>)[y.slug] ?? [];
  const mirya = (miryaGalleries as Record<string, string[]>)[y.slug] ?? [];
  return [...new Set([...y.images, ...extra, ...mirya])].slice(0, MAX_PHOTOS);
}
