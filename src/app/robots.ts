import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { LOCALES } from "@/i18n/config";

export default function robots(): MetadataRoute.Robots {
  return {
    // /portal is kept out of search with noindex headers; it is not disallowed here so crawlers can see that noindex.
    rules: { userAgent: "*", allow: "/" },
    sitemap: [`${site.url}/sitemap.xml`, ...LOCALES.map((l) => `${site.url}/${l}/sitemap.xml`)],
  };
}
