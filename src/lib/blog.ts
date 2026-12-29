import data from "@/content/blog.json";
import { cabinFrom, getCabinCruise } from "@/lib/cabin-cruises";
import { euro } from "@/lib/prices";

export type Post = {
  n: number;
  slug: string;
  title: string;
  /** Full title tag, used as is instead of "title | eBlueCruise". */
  seoTitle?: string;
  description: string;
  body: string;
  /** Search questions answered after the article as H2s, with FAQPage schema. */
  questions?: { q: string; a: string }[];
  minutes: number;
  /** Large cover photo (at least 1200px wide) used on the page, in share cards and for Google Discover. */
  image: string;
  imageAlt: string;
  /** Tall infographic: shown whole at up to 500px wide instead of cropped to 16:9. */
  imagePortrait?: boolean;
  /** Tall 2:3 image (1000×1500) in public/blog/pins, shown at the end of the post so it can be saved to Pinterest. */
  pin?: string;
  pinAlt?: string;
  /** First published, YYYY-MM-DD. */
  date: string;
  /** Last meaningful edit, YYYY-MM-DD. Defaults to date. */
  updated?: string;
};

/** Live cabin prices in post bodies: {{cabin:3}} and {{cabin:6}} (Turkey), {{cabin:gr7}} (Greece), {{cabindbl:slug}} (lowest double cabin price of one cruise). */
const cabinTokens = (s: string) =>
  s
    .replace(/\{\{cabin:(gr)?(\d+)\}\}/g, (_, gr: string | undefined, n: string) => euro(cabinFrom(Number(n), gr ? "Greece" : "Turkey")))
    .replace(/\{\{cabindbl:([a-z0-9-]+)\}\}/g, (_, slug: string) => euro(Math.min(...getCabinCruise(slug)!.departures.map((d) => d.dbl))));

export const posts: Post[] = (data as Post[]).map((p) => ({ ...p, body: cabinTokens(p.body) })).sort((a, b) => a.n - b.n);
/** Newest first (by date, then post number), so fresh articles lead lists. */
export const newestPosts: Post[] = posts.toSorted((a, b) => b.date.localeCompare(a.date) || b.n - a.n);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
/** Photos inside the article body (markdown images), for the image sitemap. */
export const postBodyImages = (p: Post) => [...p.body.matchAll(/!\[[^\]]*\]\(([^\s)]+)/g)].map((m) => m[1]);
export const postHref = (p: Post) => `/blog/${p.slug}`;
export const postUpdated = (p: Post) => p.updated ?? p.date;
export const formatPostDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const feedAlternate = { "application/rss+xml": [{ url: "/blog/feed.xml", title: "ebluecruise blog" }] };
