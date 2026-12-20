import baysData from "@/content/bays.json";
import { portName, routes } from "@/lib/content";

/** Bay and island pages under /places-to-visit/{country}/{slug}. */
export type Bay = {
  slug: string;
  country: string;
  name: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  /** Port hub the page links to as "{City} blue cruise". */
  port: string;
  /** Travel guide slug that links to this page. */
  guide: string;
  lat: number;
  lng: number;
  /** Slugs of routes whose day programme includes this place. */
  routes: string[];
  intro: string;
  /** Freely licensed photos from Wikimedia Commons, stored in /public/bays, with the credit shown on the page. */
  images?: BayImage[];
  /** Search questions answered on the page as H2s, with FAQPage schema. */
  questions?: { q: string; a: string }[];
  sections: { h: string; text: string }[];
};

export type BayImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
};

export const bays = baysData as Bay[];
export const bayHref = (b: Bay) => `/places-to-visit/${b.country}/${b.slug}`;
export const getBay = (country: string, slug: string) => bays.find((b) => b.country === country && b.slug === slug);
export const bayRoutes = (b: Bay) => b.routes.map((s) => routes.find((r) => r.slug === s)).filter((r) => r !== undefined);
export const baysForPort = (port: string) => bays.filter((b) => b.port === port || (port === "gocek" && b.guide === "gocek"));
export const baysForGuide = (guide: string) => bays.filter((b) => b.guide === guide || (guide === "kas" && b.slug === "kekova-sunken-city"));
/** Link to the bay's port hub; the label rotates per bay so the exact "{Port} blue cruise" phrase is not on every bay page. */
export const bayHub = (b: Bay) => {
  const p = portName(b.port);
  const labels = [`${p} blue cruise`, `Blue cruise from ${p}`, `Gulet cruises from ${p}`];
  const i = [...b.slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % labels.length;
  return { href: `/itineraries/${b.country}/${b.port}`, label: labels[i] };
};
