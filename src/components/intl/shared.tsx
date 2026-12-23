import type { Metadata } from "next";
import { site } from "@/lib/site";
import { getYacht, yachts, type Yacht } from "@/lib/content";
import { getPrice } from "@/lib/prices";
import { PILOT_BOATS, alternatesFor, pathFor, LANG_META, type Lang, type PageKey } from "@/i18n/config";
import { CONTENT } from "@/i18n/content";
import { ui, euroIn } from "@/i18n/ui";
import { Rich, plain } from "@/components/intl/Rich";
import type { Faq, Questions } from "@/i18n/content/types";
import { INDEX_YEAR, guletGuestRange, indexRows, indexSummary } from "@/lib/price-index";
import { cabinFrom } from "@/lib/cabin-cruises";

export const sec = "mt-12 mb-5 font-display text-2xl font-bold text-sea-900";

/** Title, description, self-canonical, hreflang set and Open Graph locale for a translated page. */
export function intlMetadata(key: PageKey, lang: Lang, meta: { title: string; description: string }, image?: string): Metadata {
  const others = (["en", "de", "it", "es"] as const).filter((l) => l !== lang).map((l) => LANG_META[l].og);
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: alternatesFor(key, lang),
    openGraph: {
      siteName: "eBlueCruise",
      type: "website",
      locale: LANG_META[lang].og,
      alternateLocale: others,
      title: meta.title,
      description: meta.description,
      url: pathFor(key, lang),
      ...(image ? { images: [image] } : {}),
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, ...(image ? { images: [image] } : {}) },
  };
}

/** WebPage node with inLanguage, tied to the site's Organization (#agency, defined on the English home page). */
export function WebPageLd({ lang, keyName, name, description, faq }: { lang: Lang; keyName: PageKey; name: string; description: string; faq?: Faq[] }) {
  const url = site.url + pathFor(keyName, lang);
  const graph: object[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: lang,
      isPartOf: { "@id": `${site.url}${pathFor("home", lang)}#website` },
      publisher: { "@id": `${site.url}/#agency` },
    },
  ];
  if (faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: lang,
      mainEntity: faq.map((f) => ({ "@type": "Question", name: plain(f.q), acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
    });
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }} />;
}

export function FaqList({ faq, lang }: { faq: Faq[]; lang: Lang }) {
  return (
    <div className="space-y-3">
      {faq.map((f) => (
        <details key={f.q} className="rounded-xl border border-sea-100 bg-cream-50 p-4">
          <summary className="cursor-pointer font-bold text-sea-900">{f.q}</summary>
          <p className="mt-2 text-slate-700"><Rich text={f.a} lang={lang} /></p>
        </details>
      ))}
    </div>
  );
}

export const content = (lang: Lang) => CONTENT[lang];
export const fmt = euroIn;

export const pilotYachts = (): Yacht[] => PILOT_BOATS.map((s) => getYacht(s)).filter((y): y is Yacht => Boolean(y));

const crewed = (c: string) => c !== "bareboat" && c !== "catamaran";

/** Weekly prices of the crewed boats in one or more ports (whole boat): lowest, median low-season week, highest. */
export function portStats(ports: string[]) {
  const rows = yachts
    .filter((y) => y.country === "turkey" && ports.includes(y.port) && crewed(y.category))
    .map((y) => getPrice(y.slug))
    .filter((p) => p?.from)
    .map((p) => ({ low: p!.from!, high: Math.max(p!.from!, ...p!.rows.map((r) => r.price ?? 0)) }));
  if (!rows.length) return null;
  const lows = rows.map((r) => r.low).toSorted((a, b) => a - b);
  return { count: rows.length, min: lows[0], max: Math.max(...rows.map((r) => r.high)), median: lows[Math.floor(lows.length / 2)] };
}

/** Typical gulet week per port in Turkey (median of each gulet's lowest and highest week), as on the English Turkey page. */
export function turkeyGuletPrices() {
  const median = (a: number[]) => {
    const s = a.toSorted((x, y) => x - y);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  };
  const rows = yachts
    .filter((y) => y.country === "turkey" && y.type === "Gulet")
    .map((y) => {
      const all = (getPrice(y.slug)?.rows ?? []).map((r) => r.price).filter((x): x is number => !!x);
      return all.length ? { y, low: Math.min(...all), high: Math.max(...all) } : null;
    })
    .filter((r) => r !== null);
  const ports = ["bodrum", "marmaris", "fethiye"].map((port) => {
    const r = rows.filter((x) => x.y.port === port);
    return { port, count: r.length, low: median(r.map((x) => x.low)), high: median(r.map((x) => x.high)) };
  });
  const pp = rows.filter((r) => r.y.guests);
  const round = (n: number, step: number) => Math.round(n / step) * step;
  return {
    ports,
    ppLow: round(Math.min(...pp.map((r) => r.low / r.y.guests!)), 10),
    ppHigh: round(Math.max(...pp.map((r) => r.high / r.y.guests!)), 50),
    count: rows.length,
  };
}

export const quoteHref = (lang: Lang, interest?: string) => `${pathFor("quote", lang)}${interest ? `?interest=${encodeURIComponent(interest)}` : ""}`;
export const t = ui;

/** The page's search questions with live figures filled in. */
export function questionsFor(q: Questions | undefined, lang: Lang): Faq[] {
  if (!q) return [];
  const t = indexSummary(indexRows());
  const g = guletGuestRange();
  // Weekly starting prices of the gulets we list in Greece.
  const gr = yachts
    .filter((y) => y.country === "greece" && y.type === "Gulet")
    .map((y) => getPrice(y.slug)?.from)
    .filter((x): x is number => !!x);
  // Turkish crewed boats whose high-season week is above €40,000 (same rule as the English home page's luxury section).
  const lux = yachts
    .filter((y) => y.country === "turkey" && crewed(y.category))
    .map((y) => getPrice(y.slug))
    .filter((p) => p?.from)
    .map((p) => ({ low: p!.from!, high: Math.max(p!.from!, ...p!.rows.map((r) => r.price ?? 0)) }))
    .filter((r) => r.high > 40000);
  return q({
    year: INDEX_YEAR,
    low: euroIn(t.low, lang),
    high: euroIn(t.high, lang),
    ppLow: euroIn(t.ppLow, lang),
    ppHigh: euroIn(t.ppHigh, lang),
    count: t.count,
    cabin3: euroIn(cabinFrom(3), lang),
    guestsLow: g.low,
    guestsHigh: g.high,
    hrCount: yachts.filter((y) => y.country === "croatia" && crewed(y.category)).length,
    grCount: gr.length,
    grMedian: euroIn(gr.toSorted((a, b) => a - b)[Math.floor(gr.length / 2)] ?? 0, lang),
    grCabin: euroIn(cabinFrom(7, "Greece"), lang),
    luxCount: lux.length,
    luxFrom: euroIn(Math.min(...lux.map((x) => x.low)), lang),
  });
}

/** Each search question as an H2 with its answer; the FAQPage comes from WebPageLd. */
export function IntlQuestions({ items, lang }: { items: Faq[]; lang: Lang }) {
  if (!items.length) return null;
  return (
    <div>
      {items.map((x) => (
        <section key={x.q} className="mt-10">
          <h2 className="font-display text-2xl font-bold text-sea-900">{x.q}</h2>
          <p className="mt-3 leading-relaxed text-slate-700"><Rich text={x.a} lang={lang} /></p>
        </section>
      ))}
    </div>
  );
}
