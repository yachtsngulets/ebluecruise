import Link from "next/link";
import { site } from "@/lib/site";
import { getYacht } from "@/lib/content";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { PILOT_BOATS, PILOT_PORTS, pathFor, type Lang } from "@/i18n/config";
import { CHROME } from "@/i18n/chrome";
import { ui } from "@/i18n/ui";
import { typeIn } from "@/i18n/terms";

const SITEMAP: Record<Lang, string> = { de: "Sitemap", it: "Mappa del sito", es: "Mapa del sitio" };

const PORT_NAMES: Record<string, string> = { bodrum: "Bodrum", marmaris: "Marmaris", fethiye: "Fethiye", gocek: "Göcek" };

/** Footer of the pilot pages: every translated page is linked here, so each language is one connected cluster. */
export function IntlFooter({ lang }: { lang: Lang }) {
  const c = CHROME[lang];
  const pages = [
    { label: c.nav.turkey, href: pathFor("turkey", lang) },
    { label: c.nav.gulet, href: pathFor("gulet", lang) },
    { label: c.nav.low, href: pathFor("low", lang) },
    { label: c.nav.whatis, href: pathFor("whatis", lang) },
    { label: ui(lang).getQuote, href: pathFor("quote", lang) },
  ];
  const boats = PILOT_BOATS.map((s) => getYacht(s)).filter((y) => y !== undefined);
  const col = "mb-3 text-sm font-semibold uppercase tracking-wider text-white";
  return (
    <footer className="mt-auto bg-sea-950 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-display text-xl font-bold text-white">
            <span className="text-sun-400">e</span><span className="text-[#7cc4f2]">blue</span><span className="text-sun-400">cruise</span>.com
          </p>
          <p className="mt-3 text-sm">{c.footerAbout}</p>
          <a href={`mailto:${site.email}`} className="mt-3 block text-sm text-sun-400">{site.email}</a>
          <p className="mt-6 text-sm">
            {c.englishSiteText}{" "}
            <Link href="/" hrefLang="en" className="font-semibold text-sun-400 hover:underline">{c.englishSite} →</Link>
          </p>
        </div>
        <div>
          <p className={col}>{c.footerPages}</p>
          <ul className="space-y-2 text-sm">
            {pages.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-sun-400">{l.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className={col}>{c.footerPorts}</p>
          <ul className="space-y-2 text-sm">
            {PILOT_PORTS.map((p) => <li key={p}><Link href={pathFor(`hub:${p}`, lang)} className="hover:text-sun-400">{PORT_NAMES[p]}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className={col}>{c.footerBoats}</p>
          <ul className="space-y-2 text-sm">
            {boats.map((y) => <li key={y.slug}><Link href={pathFor(`boat:${y.slug as (typeof PILOT_BOATS)[number]}`, lang)} className="hover:text-sun-400">{y.name} <span className="text-white/50">{typeIn(y.type, lang)}</span></Link></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-white/60">
        <p className="mb-2 font-semibold text-white/80">{c.licence} {site.legal.licence}</p>
        <p>© {site.since}–2026 ebluecruise.com. {c.rights}</p>
        <p className="mt-1">{c.owner} {site.legal.company} / {site.legal.agency}. Licence No: {site.legal.licence}</p>
        <p className="mt-2">
          <Link href={pathFor("sitemap", lang)} className="underline underline-offset-2 hover:text-sun-400">{SITEMAP[lang]}</Link>
          {" · "}
          <CookieSettingsButton className="underline underline-offset-2 hover:text-sun-400" />
        </p>
      </div>
    </footer>
  );
}
