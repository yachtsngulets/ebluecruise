import type { PilotBoat, PilotPort } from "@/i18n/config";

/**
 * Texts of the translated pages. Written per market, not machine-translated: each language targets its own
 * search terms (DE "Blaue Reise", "Gulet mieten"; IT "crociera in caicco", "noleggio caicco"; ES "goleta",
 * "crucero en goleta"). Prices and counts are never typed here: pages pass them in from the shared boat data.
 *
 * Rich text: **bold** and [link text](target), where target is a page key ("turkey", "hub:bodrum", "boat:bella-mare")
 * resolved to the same language, or an English path starting with "/".
 */
export type Faq = { q: string; a: string };
/** Live figures for the search questions (Price Index medians, cabin prices, guest range), already formatted. */
export type QNums = { year: number; low: string; high: string; ppLow: string; ppHigh: string; count: number; cabin3: string; guestsLow: number; guestsHigh: number; hrCount: number; grCount: number; grMedian: string; grCabin: string; luxCount: number; luxFrom: string };
/** Search questions shown as H2 + short answer and merged into the page's FAQPage. */
export type Questions = (n: QNums) => Faq[];
export type Section = { h: string; p: string[] };
export type Meta = { title: string; description: string };

export type HomeText = {
  meta: Meta;
  kicker: string;
  h1: string;
  hero: string;
  ctaBoats: string;
  ctaQuote: string;
  intro: string;
  whyEyebrow: string;
  whyTitle: string;
  why: { title: string; text: string }[];
  lowKicker: string;
  lowTitle: (save: number) => string;
  lowText: string;
  lowCta: string;
  boatsEyebrow: string;
  boatsTitle: string;
  boatsText: string;
  portsTitle: string;
  ports: Record<PilotPort, string>;
  portCta: string;
  guide: Section[];
  faqTitle: string;
  faq: (n: { cabin3: string; cabin6: string; from: string }) => Faq[];
  ctaTitle: string;
  ctaText: string;
  heroAlt: string;
  lowAlt: string;
};

export type TurkeyText = {
  questions?: Questions;
  meta: Meta;
  h1: string;
  sub: string;
  crumb: string;
  sections: Section[];
  pricesH: string;
  pricesIntro: string;
  priceLine: (port: string, low: string, high: string, count: number) => string;
  perPerson: (low: string, high: string) => string;
  after: Section[];
  boatsEyebrow: string;
  boatsH: string;
  boatsText: string;
  faqH: string;
  faq: Faq[];
};

export type GuletText = {
  questions?: Questions;
  meta: Meta;
  h1: string;
  sub: string;
  crumb: string;
  intro: string[];
  stats: { from: string; median: string; top: string; note: (count: number) => string };
  boatsH: string;
  boatsText: string;
  sections: Section[];
  includedH: string;
  included: string[];
  extra: string;
  stepsH: string;
  steps: { title: string; text: string }[];
  faqH: string;
  faq: (n: { from: string; median: string }) => Faq[];
};

export type HubPortText = {
  meta: Meta;
  h1: string;
  sub: (routes: number, boats: number) => string;
  intro: string;
  coast: string;
  routes: { name: string; line: string }[];
  arrival: string;
  weather: string;
  extraFaq?: Faq[];
};

export type HubText = {
  crumbTurkey: string;
  routesH: (port: string) => string;
  routesNote: string;
  pricesH: (port: string) => string;
  statFrom: string;
  statMedian: string;
  statTop: string;
  week: string;
  upTo: string;
  pricesText: (count: number, port: string) => string;
  includedText: string;
  boatsEyebrow: (port: string) => string;
  boatsH: (port: string) => string;
  boatsText: (port: string) => string;
  fleetLink: (count: number, port: string) => string;
  arrivalH: string;
  bestTimeH: (port: string) => string;
  seasonsIntro: string;
  seasons: { m: string; text: string }[];
  faqH: (port: string) => string;
  faqPrice: (port: string, min: string, max: string, count: number, median: string) => Faq;
  faqRoutes: (port: string, count: number) => Faq;
  faqArrival: (port: string) => string;
  faqIncluded: Faq;
  related: string;
  ports: Record<PilotPort, HubPortText>;
};

export type LowText = {
  questions?: Questions;
  meta: (year: number, save: number) => Meta;
  crumb: string;
  h1: (year: number) => string;
  sub: (save: number) => string;
  intro: string[];
  monthsH: string;
  monthsHead: [string, string, string, string];
  months: [string, string, string, string][];
  picksH: string;
  picksIntro: string;
  save: (pct: number) => string;
  lowLabel: string;
  peakLabel: string;
  routeLabel: string;
  picks: Partial<Record<PilotBoat, string>>;
  routes: Partial<Record<PilotBoat, string>>;
  inclusiveNote: string;
  sections: Section[];
  faqH: string;
  faq: (save: number) => Faq[];
};

export type WhatIsText = {
  questions?: Questions;
  meta: Meta;
  crumb: string;
  h1: string;
  sub: string;
  sections: Section[];
  dayH: string;
  day: { time: string; text: string }[];
  waysH: string;
  ways: { title: string; price: (n: { cabin3: string }) => string; text: string; href?: string; cta?: string }[];
  faqH: string;
  faq: (n: { cabin3: string; cabin6: string }) => Faq[];
  ctaTitle: string;
  ctaText: string;
};

export type QuoteText = {
  meta: Meta;
  crumb: string;
  h1: string;
  sub: string;
  sideH: string;
  side: string[];
};

export type BoatText = {
  title: (name: string, type: string, port: string, year?: number) => string;
  description: (name: string, type: string, port: string, size: string) => string;
  crumbBoats: string;
  glance: string;
  labels: { type: string; cabins: string; guests: string; length: string; port: string; built: string; crew: string; layout: string; toys: string; speed: string };
  pricesH: (name: string, year?: number) => string;
  period: string;
  weekly: string;
  priceNote: string;
  onRequestText: (name: string) => string;
  includedH: (name: string) => string;
  included: { crew: string; fuel: string; port: string; linen: string; toys: string };
  extraNoApa: string;
  extraApa: string;
  apaOnly: string;
  apaLink: string;
  specsH: string;
  routesH: (port: string) => string;
  hubLink: (port: string) => string;
  similarH: string;
  faq: (n: { name: string; guests: string; cabins: string; from?: string; high?: string; peak?: string; port: string; hub: string; apa: boolean }) => Faq[];
  checkAvailability: string;
  wa: (name: string, port: string) => string;
  /** Per boat: description, cabin layout, crew and toys in this language (the English spec sheet stays the source). */
  boats: Record<PilotBoat, { text: string; layout: string; crew: string; toys?: string; extra?: string }>;
};

export type Content = {
  home: HomeText;
  turkey: TurkeyText;
  gulet: GuletText;
  hub: HubText;
  low: LowText;
  whatis: WhatIsText;
  quote: QuoteText;
  boat: BoatText;
  common: {
    faqH: string;
    readMore: string;
    seeAll: string;
    englishNote: string;
    apaH: string;
    turkey: string;
  };
};
