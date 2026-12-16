import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { YachtCard } from "@/components/YachtCard";
import { Money } from "@/components/Money";
import { Rich } from "@/components/intl/Rich";
import { IntlBrokerCard } from "@/components/intl/IntlBrokerCard";
import { FaqList, WebPageLd, content, fmt, pilotYachts, portStats, sec } from "@/components/intl/shared";
import { portName, routesIn, yachts } from "@/lib/content";
import { typeIn } from "@/i18n/terms";
import placeMaps from "@/content/place-maps.json";
import { PILOT_PORTS, pathFor, type Lang, type PilotPort } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const PORT_NAMES: Record<PilotPort, string> = { bodrum: "Bodrum", marmaris: "Marmaris", fethiye: "Fethiye", gocek: "Göcek" };
/** Göcek's two listed boats are joined by the Fethiye fleet, 30 minutes away (as on the English Göcek page the boats sail both). */
const FLEET: Record<PilotPort, string[]> = { bodrum: ["bodrum"], marmaris: ["marmaris"], fethiye: ["fethiye"], gocek: ["gocek", "fethiye"] };

export function hubMeta(lang: Lang, port: PilotPort) {
  return content(lang).hub.ports[port].meta;
}

export function IntlHub({ lang, port }: { lang: Lang; port: PilotPort }) {
  const h = content(lang).hub;
  const p = h.ports[port];
  const n = PORT_NAMES[port];
  const stats = portStats(FLEET[port]);
  const fleet = yachts.filter((y) => y.country === "turkey" && FLEET[port].includes(y.port));
  const boats = pilotYachts().filter((y) => FLEET[port].includes(y.port));
  const routeCount = routesIn("turkey", port).length;
  const faq = [
    ...(stats ? [h.faqPrice(n, fmt(stats.min, lang), fmt(stats.max, lang), stats.count, fmt(stats.median, lang))] : []),
    h.faqRoutes(n, routeCount),
    { q: h.faqArrival(n), a: p.arrival },
    h.faqIncluded,
    ...(p.extraFaq ?? []),
  ];
  const map = (placeMaps as Record<string, string>)[port];
  const gallery = fleet.filter((y) => y.images.length && y.type === "Gulet").slice(0, 6);
  const home = { label: ui(lang).home, href: pathFor("home", lang) };
  return (
    <>
      <WebPageLd lang={lang} keyName={`hub:${port}`} name={p.meta.title} description={p.meta.description} faq={faq} />
      <PageHero
        title={p.h1}
        subtitle={p.sub(routeCount, fleet.length)}
        home={home}
        crumbs={[{ label: h.crumbTurkey, href: pathFor("turkey", lang) }, { label: n, href: pathFor(`hub:${port}`, lang) }]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          <div className="prose-ebc">
            <p><Rich text={p.intro} lang={lang} /></p>
            <p><Rich text={p.coast} lang={lang} /></p>
          </div>

          <h2 className={sec}>{h.routesH(n)}</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {p.routes.map((r) => (
              <div key={r.name} className="rounded-xl border border-sea-100 bg-white p-5 shadow-sm">
                <p className="font-display text-xl font-bold text-sea-900">{r.name}</p>
                <p className="mt-2 text-sm text-slate-600">{r.line}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-600">{h.routesNote}</p>

          <h2 className={sec}>{h.pricesH(n)}</h2>
          {stats && (
            <div className="mb-5 grid gap-3 sm:grid-cols-3">
              {[
                { label: h.statFrom, value: <><Money eur={stats.min} /> {ui(lang).perWeek}</> },
                { label: h.statMedian, value: <><Money eur={stats.median} /> {ui(lang).perWeek}</> },
                { label: h.statTop, value: <>{h.upTo} <Money eur={stats.max} /></> },
              ].map((x) => (
                <div key={x.label} className="rounded-xl border border-sea-100 bg-cream-50 p-4">
                  <p className="text-xs uppercase tracking-wider text-slate-500">{x.label}</p>
                  <p className="mt-1 font-display text-xl font-bold text-sea-900">{x.value}</p>
                </div>
              ))}
            </div>
          )}
          <div className="prose-ebc">
            {stats && <p>{h.pricesText(stats.count, n)}</p>}
            <p><Rich text={h.includedText} lang={lang} /></p>
          </div>

          {gallery.length > 2 && (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {gallery.map((y) => (
                <div key={y.slug} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sea-100">
                  <Image src={y.images[0]} alt={ui(lang).cardAlt(y.name, typeIn(y.type, lang), portName(y.port))} fill loading="lazy" sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}

          <h2 className={sec}>{h.arrivalH}</h2>
          <div className="prose-ebc"><p>{p.arrival}</p></div>

          <h2 className={sec}>{h.bestTimeH(n)}</h2>
          <div className="prose-ebc">
            <p>{p.weather} {h.seasonsIntro}</p>
            <ul>{h.seasons.map((s) => <li key={s.m}><strong>{s.m}:</strong> {s.text}</li>)}</ul>
          </div>

          <h2 className={sec}>{h.faqH(n)}</h2>
          <FaqList faq={faq} lang={lang} />
        </article>
        <aside className="space-y-6">
          {map && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/maps/place-${port}.svg?v=${map}`} alt={n} width={720} height={540} className="block h-auto w-full rounded-2xl border border-sea-100 shadow-sm" />
          )}
          <div className="space-y-3 lg:sticky lg:top-24">
            <IntlBrokerCard lang={lang} />
            <p className="pt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">{h.related}</p>
            {PILOT_PORTS.filter((x) => x !== port).map((x) => (
              <Link key={x} href={pathFor(`hub:${x}`, lang)} className="block rounded-xl border border-sea-100 bg-white p-4 font-semibold text-sea-700 hover:shadow">{h.ports[x].h1} →</Link>
            ))}
            <Link href={pathFor("turkey", lang)} className="block rounded-xl border border-sea-100 bg-white p-4 font-semibold text-sea-700 hover:shadow">{h.crumbTurkey} →</Link>
          </div>
        </aside>
      </div>

      <section className="bg-cream-100 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm font-bold uppercase tracking-widest text-coral-500">{h.boatsEyebrow(n)}</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-sea-900">{h.boatsH(n)}</h2>
          <p className="mt-2 max-w-2xl text-slate-600">{h.boatsText(n)}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{boats.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} lang={lang} />)}</div>
          <div className="mt-6 text-center">
            <a href={pathFor(`hub:${port}`, "en") + "#yachts"} hrefLang="en" className="font-semibold text-sea-700 hover:underline">{h.fleetLink(fleet.length, n)} →</a>
          </div>
        </div>
      </section>
    </>
  );
}
