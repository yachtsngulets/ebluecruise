import { collectionHref, collections } from "@/lib/collections";
import type { MetadataRoute } from "next";
import { countries, yachts, yachtHref, placeHref, places, portsIn, routeHref, routes } from "@/lib/content";
import { site } from "@/lib/site";
import { boatCategories } from "@/lib/categories";
import { cabinCruises, cabinHref } from "@/lib/cabin-cruises";
import { postBodyImages, postHref, postUpdated, posts } from "@/lib/blog";
import lastmod from "@/content/lastmod.json";
import { bayHref, bays } from "@/lib/bays";
import { sitemapAlternates } from "@/i18n/sitemap";
import { getGallery } from "@/lib/gallery";
import { sitemapImages } from "@/lib/image-alt";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "/",
    "/itineraries",
    ...countries.map((c) => `/itineraries/${c.slug}`),
    ...countries.flatMap((c) => portsIn(c.slug).map((p) => `/itineraries/${c.slug}/${p}`)),
    ...routes.map(routeHref),
    "/places-to-visit",
    ...countries.map((c) => `/places-to-visit/${c.slug}`),
    ...places.filter((p) => !p.isCountry).map(placeHref),
    ...bays.map(bayHref),
    "/all-boats",
    ...boatCategories.map((c) => c.path),
    ...yachts.map(yachtHref),
    "/about-us",
    "/get-a-quote",
    "/3-nights-charter",
    "/all-inclusive-gulet-cruise-bodrum",
    "/low-season-gulet-cruises",
    "/birthday-boat-trips",
    "/caribbean-yacht-charter",
    "/yacht-charter-turkey",
    "/cabin-charter",
    ...cabinCruises.map(cabinHref),
    "/how-to-charter",
    "/what-is-a-blue-cruise",
    "/cooperation",
    "/testimonials",
    "/faq",
    "/blog",
    ...posts.map(postHref),
    "/collections",
    ...collections.map(collectionHref),
    "/what-is-apa",
    "/gulet-price-index",
    "/magazine",
    "/booking-conditions",
    "/privacy-policy",
    "/cookie-policy",
    "/sitemap",
  ];
  // Blog posts carry a last-modified date so Google re-crawls them when they are refreshed.
  const postDates = new Map(posts.map((p) => [postHref(p), postUpdated(p)]));
  // lastmod.json is kept by the IndexNow workflow: a page's date moves only when its visible text changes.
  const seen = lastmod as Record<string, { lastmod: string }>;
  // Image sitemap entries: each photo is listed on the page that is its natural home for Google Images
  // (boat photos on the boat page, blog covers, in-article photos and pin images on the post, bay photos on the bay page), never on list pages.
  const photo = (slug: string) => yachts.find((y) => y.slug === slug)?.images[0];
  const imagesFor = new Map<string, (string | undefined)[]>([
    ["/", [photo("bella-mare"), photo("prenses-esila")]],
    ["/magazine", ["/magazine/cover.jpg"]],
    ...posts.map((p) => [postHref(p), [p.image, ...postBodyImages(p), p.pin]] as [string, (string | undefined)[]]),
    ...bays.map((b) => [bayHref(b), (b.images ?? []).map((im) => im.src)] as [string, string[]]),
    ...(await Promise.all(yachts.map(async (y) => [yachtHref(y), await getGallery(y)] as [string, string[]]))),
  ]);
  return paths.map((p) => {
    const d = seen[p]?.lastmod ?? postDates.get(p);
    const images = sitemapImages(imagesFor.get(p) ?? []);
    // Pages with German, Italian and Spanish versions list them as hreflang alternates (those live in /de|it|es/sitemap.xml).
    return { url: site.url + p, ...(d && { lastModified: d }), ...sitemapAlternates(p), ...(images.length && { images }) };
  });
}
