import { IntlSitemap, sitemapMeta } from "@/components/intl/IntlSitemap";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("sitemap", "it", sitemapMeta("it"));

export default function Page() {
  return <IntlSitemap lang="it" />;
}
