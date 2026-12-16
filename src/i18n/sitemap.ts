import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import lastmod from "@/content/lastmod.json";
import { getYacht } from "@/lib/content";
import { getGallery } from "@/lib/gallery";
import { sitemapImages } from "@/lib/image-alt";
import { PAGE_KEYS, languagesFor, pageForPath, pathFor, type Lang } from "@/i18n/config";

const abs = (langs: Record<string, string>) => Object.fromEntries(Object.entries(langs).map(([l, p]) => [l, site.url + p]));

/** hreflang alternates for a sitemap entry, when the path is part of the language pilot. */
export function sitemapAlternates(path: string): { alternates?: { languages: Record<string, string> } } {
  const hit = pageForPath(path);
  return hit ? { alternates: { languages: abs(languagesFor(hit.key)) } } : {};
}

/** One sitemap per pilot language (/de/sitemap.xml …), so Search Console can report indexing per language. */
export async function langSitemap(lang: Lang): Promise<MetadataRoute.Sitemap> {
  const seen = lastmod as Record<string, { lastmod: string }>;
  return Promise.all(
    PAGE_KEYS.map(async (key) => {
      const p = pathFor(key, lang);
      const d = seen[p]?.lastmod;
      // Boat pages list their photo gallery as image sitemap entries, like the English boat pages.
      const y = key.startsWith("boat:") ? getYacht(key.slice(5)) : undefined;
      const images = y ? sitemapImages(await getGallery(y)) : [];
      return { url: site.url + p, ...(d && { lastModified: d }), alternates: { languages: abs(languagesFor(key)) }, ...(images.length && { images }) };
    }),
  );
}
