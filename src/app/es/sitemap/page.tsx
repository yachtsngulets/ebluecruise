import { IntlSitemap, sitemapMeta } from "@/components/intl/IntlSitemap";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("sitemap", "es", sitemapMeta("es"));

export default function Page() {
  return <IntlSitemap lang="es" />;
}
