import { collectionHref, collections } from "@/lib/collections";
import type { MetadataRoute } from "next";
import { countries, yachts, yachtHref, placeHref, places, portsIn, routeHref, routes } from "@/lib/content";
import { site } from "@/lib/site";
import { boatCategories } from "@/lib/categories";
import { cabinCruises, cabinHref } from "@/lib/cabin-cruises";
import { postHref, postUpdated, posts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/itineraries",
    ...countries.map((c) => `/itineraries/${c.slug}`),
    ...countries.flatMap((c) => portsIn(c.slug).map((p) => `/itineraries/${c.slug}/${p}`)),
    ...routes.map(routeHref),
    "/places-to-visit",
    ...countries.map((c) => `/places-to-visit/${c.slug}`),
    ...places.filter((p) => !p.isCountry).map(placeHref),
    "/all-boats",
    ...boatCategories.map((c) => c.path),
    ...yachts.map(yachtHref),
    "/about-us",
    "/get-a-quote",
    "/3-nights-charter",
    "/cabin-charter",
    ...cabinCruises.map(cabinHref),
    "/how-to-charter",
    "/what-is-a-blue-cruise",
    "/cooperation",
    "/testimonials",
    "/faq",
    "/blog",
    ...posts.map(postHref),
    ...collections.map(collectionHref),
    "/what-is-apa",
    "/booking-conditions",
    "/privacy-policy",
    "/cookie-policy",
    "/sitemap",
  ];
  // Blog posts carry a last-modified date so Google re-crawls them when they are refreshed.
  const postDates = new Map(posts.map((p) => [postHref(p), postUpdated(p)]));
  return paths.map((p) => ({ url: site.url + p, ...(postDates.has(p) && { lastModified: postDates.get(p) }) }));
}
