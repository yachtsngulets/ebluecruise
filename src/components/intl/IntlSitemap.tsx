import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { WebPageLd } from "@/components/intl/shared";
import { getYacht } from "@/lib/content";
import { PILOT_BOATS, PILOT_PORTS, pathFor, type Lang, type PageKey } from "@/i18n/config";
import { CHROME } from "@/i18n/chrome";
import { ui } from "@/i18n/ui";
import { typeIn } from "@/i18n/terms";

const PORT_NAMES: Record<string, string> = { bodrum: "Bodrum", marmaris: "Marmaris", fethiye: "Fethiye", gocek: "Göcek" };

const TEXT: Record<Lang, { title: string; description: string; h1: string; sub: string; start: string; prices: string; guides: string; ports: string; boats: string; english: string; englishText: string; englishLink: string; hubPrefix: string }> = {
  de: {
    title: "Sitemap: alle Seiten auf Deutsch | eBlueCruise",
    description: "Alle deutschen Seiten von eBlueCruise auf einen Blick: Gulet mieten, Nebensaison, Blaue Reise Türkei, Häfen, Yachten und Angebot.",
    h1: "Sitemap",
    sub: "Alle Seiten unserer deutschen Website auf einen Blick.",
    start: "Start und Angebot",
    prices: "Gulet mieten und Preise",
    guides: "Blaue Reise: Ratgeber",
    ports: "Abfahrtshäfen",
    boats: "Yachten",
    english: "Englische Website",
    englishText: "Weitere Boote, Routen und Ziele in Griechenland und Kroatien finden Sie auf unserer englischen Website.",
    englishLink: "Sitemap der englischen Website",
    hubPrefix: "Blaue Reise ab",
  },
  it: {
    title: "Mappa del sito: tutte le pagine in italiano | eBlueCruise",
    description: "Tutte le pagine in italiano di eBlueCruise: noleggio caicco, bassa stagione, crociera in caicco in Turchia, porti, barche e preventivo.",
    h1: "Mappa del sito",
    sub: "Tutte le pagine del nostro sito in italiano.",
    start: "Home e preventivo",
    prices: "Noleggio caicco e prezzi",
    guides: "Crociera blu: guide",
    ports: "Porti di partenza",
    boats: "Barche",
    english: "Sito in inglese",
    englishText: "Altre barche, itinerari e destinazioni in Grecia e Croazia sono sul nostro sito in inglese.",
    englishLink: "Mappa del sito in inglese",
    hubPrefix: "Caicco da",
  },
  es: {
    title: "Mapa del sitio: todas las páginas en español | eBlueCruise",
    description: "Todas las páginas en español de eBlueCruise: alquiler de goleta, temporada baja, crucero en goleta por Turquía, puertos, barcos y presupuesto.",
    h1: "Mapa del sitio",
    sub: "Todas las páginas de nuestra web en español.",
    start: "Inicio y presupuesto",
    prices: "Alquiler de goleta y precios",
    guides: "Crucero azul: guías",
    ports: "Puertos de salida",
    boats: "Barcos",
    english: "Web en inglés",
    englishText: "Más barcos, rutas y destinos en Grecia y Croacia en nuestra web en inglés.",
    englishLink: "Mapa del sitio en inglés",
    hubPrefix: "Goleta desde",
  },
};

export const sitemapMeta = (lang: Lang) => ({ title: TEXT[lang].title, description: TEXT[lang].description });

type L = { label: string; href: string };

function Block({ title, links }: { title: string; links: L[] }) {
  return (
    <section className="break-inside-avoid">
      <h2 className="font-display text-2xl font-bold text-sea-900">{title}</h2>
      <ul className="mt-3 space-y-1.5 text-sm">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="text-sea-700 hover:text-coral-500">{l.label}</Link></li>
        ))}
      </ul>
    </section>
  );
}

/** HTML sitemap of one pilot language: every translated page, grouped, plus a link to the English sitemap. */
export function IntlSitemap({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const nav = CHROME[lang].nav;
  const p = (k: PageKey) => pathFor(k, lang);
  const home = { label: ui(lang).home, href: p("home") };
  const boats = PILOT_BOATS.map((s) => getYacht(s)).filter((y) => y !== undefined);
  return (
    <>
      <WebPageLd lang={lang} keyName="sitemap" name={t.title} description={t.description} />
      <PageHero title={t.h1} subtitle={t.sub} home={home} crumbs={[{ label: t.h1, href: p("sitemap") }]} />
      <div className="mx-auto max-w-6xl columns-1 gap-10 space-y-10 px-4 py-14 md:columns-2 lg:columns-3">
        <Block title={t.start} links={[home, { label: ui(lang).getQuote, href: p("quote") }]} />
        <Block title={t.prices} links={[{ label: nav.gulet, href: p("gulet") }, { label: nav.low, href: p("low") }]} />
        <Block title={t.guides} links={[{ label: nav.turkey, href: p("turkey") }, { label: nav.whatis, href: p("whatis") }]} />
        <Block title={t.ports} links={PILOT_PORTS.map((x) => ({ label: `${t.hubPrefix} ${PORT_NAMES[x]}`, href: p(`hub:${x}`) }))} />
        <Block title={t.boats} links={boats.map((y) => ({ label: `${y.name} (${typeIn(y.type, lang)})`, href: p(`boat:${y.slug as (typeof PILOT_BOATS)[number]}`) }))} />
        <section className="break-inside-avoid">
          <h2 className="font-display text-2xl font-bold text-sea-900">{t.english}</h2>
          <p className="mt-3 text-sm text-slate-700">{t.englishText}</p>
          <p className="mt-2 text-sm"><a href="/sitemap" hrefLang="en" className="text-sea-700 hover:text-coral-500">{t.englishLink} →</a></p>
        </section>
      </div>
    </>
  );
}
