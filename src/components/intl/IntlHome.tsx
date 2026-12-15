import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { yachts } from "@/lib/content";
import { cabinFrom } from "@/lib/cabin-cruises";
import { lowSeasonRows } from "@/lib/low-season";
import { YachtCard } from "@/components/YachtCard";
import { TrustBar } from "@/components/TrustBar";
import { Rich } from "@/components/intl/Rich";
import { IntlBrokerCard } from "@/components/intl/IntlBrokerCard";
import { FaqList, WebPageLd, content, fmt, pilotYachts, portStats } from "@/components/intl/shared";
import { PILOT_PORTS, pathFor, type Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const PORT_NAMES: Record<string, string> = { bodrum: "Bodrum", marmaris: "Marmaris", fethiye: "Fethiye", gocek: "Göcek" };
export const heroPhoto = yachts.find((y) => y.slug === "bella-mare")!.images[0];
const lowPhoto = yachts.find((y) => y.slug === "prenses-esila")!.images[0];

/** Median May/October saving of the low season picks (same figure as the English home page). */
export function lowSave() {
  const a = lowSeasonRows().map((r) => r.save).toSorted((x, y) => x - y);
  const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : Math.round((a[m - 1] + a[m]) / 2);
}

function Title({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="mb-8 text-center">
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-widest text-sea-500">{eyebrow}</p>}
      <h2 className="mt-2 font-display text-3xl font-bold text-sea-900 sm:text-4xl">{title}</h2>
    </div>
  );
}

export function IntlHome({ lang }: { lang: Lang }) {
  const c = content(lang).home;
  const save = lowSave();
  const stats = portStats(["bodrum", "marmaris", "fethiye", "gocek"]);
  const faq = c.faq({ cabin3: fmt(cabinFrom(3), lang), cabin6: fmt(cabinFrom(6), lang), from: fmt(stats?.min ?? 0, lang) });
  const boats = pilotYachts();
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}${pathFor("home", lang)}#website`,
    name: "eBlueCruise",
    url: site.url + pathFor("home", lang),
    inLanguage: lang,
    publisher: { "@id": `${site.url}/#agency` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />
      <WebPageLd lang={lang} keyName="home" name={c.meta.title} description={c.meta.description} faq={faq} />
      <section className="relative overflow-hidden bg-sea-900 text-white">
        <Image src={heroPhoto} alt={c.heroAlt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/55 via-sea-950/25 to-sea-950/75" />
        <div className="relative mx-auto max-w-5xl px-4 pb-14 pt-12 text-center [text-shadow:0_1px_12px_rgb(0_0_0/0.35)] sm:pb-20 sm:pt-28">
          <p className="font-display text-2xl italic text-cream-100 sm:text-3xl">{c.kicker}</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">{c.h1}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-base text-white/90 sm:text-lg">
            <Rich text={c.hero} lang={lang} linkClass="font-semibold text-white underline decoration-white/60" />
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="#yachten" className="rounded-full bg-sun-400 px-8 py-3 font-bold uppercase tracking-wide text-sea-950 hover:bg-sun-500">{c.ctaBoats}</Link>
            <Link href={pathFor("quote", lang)} className="rounded-full border-2 border-white px-8 py-3 font-bold uppercase tracking-wide hover:bg-white hover:text-sea-900">{c.ctaQuote}</Link>
          </div>
        </div>
      </section>
      <TrustBar dark lang={lang} />

      <section className="mx-auto max-w-4xl px-4 py-16 text-center text-lg leading-relaxed">
        <p><Rich text={c.intro} lang={lang} /></p>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Title eyebrow={c.whyEyebrow} title={c.whyTitle} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="grid gap-6 sm:col-span-2 sm:grid-cols-2">
              {c.why.map((w) => (
                <div key={w.title} className="rounded-xl border border-sea-100 bg-cream-50 p-6">
                  <p className="font-display text-xl font-bold text-sea-700">{w.title}</p>
                  <p className="mt-3 text-sm leading-relaxed">{w.text}</p>
                </div>
              ))}
            </div>
            <Link href={pathFor("low", lang)} className="group flex flex-col overflow-hidden rounded-xl bg-sea-900 text-white shadow-sm hover:shadow-md">
              <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-40 lg:flex-1">
                <Image src={lowPhoto} alt={c.lowAlt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-sun-400">{c.lowKicker}</p>
                <p className="mt-2 font-display text-2xl font-bold leading-snug">{c.lowTitle(save)}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/80">{c.lowText}</p>
                <span className="mt-5 inline-block self-start rounded-full bg-sun-400 px-5 py-2.5 text-sm font-semibold text-sea-950 group-hover:bg-sun-500">{c.lowCta} →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section id="yachten" className="scroll-mt-20 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Title eyebrow={c.boatsEyebrow} title={c.boatsTitle} />
          <p className="mx-auto max-w-3xl text-center"><Rich text={c.boatsText} lang={lang} /></p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {boats.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} lang={lang} />)}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Title title={c.portsTitle} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PILOT_PORTS.map((p) => (
              <Link key={p} href={pathFor(`hub:${p}`, lang)} className="flex flex-col rounded-xl border border-sea-100 bg-white p-6 shadow-sm hover:shadow-md">
                <p className="font-display text-2xl font-bold text-sea-900">{PORT_NAMES[p]}</p>
                <p className="mt-3 flex-1 text-sm">{c.ports[p]}</p>
                <span className="mt-4 text-sm font-semibold text-sea-700">{c.portCta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2">
          <div className="prose-ebc">
            {c.guide.map((s, i) => (
              <div key={s.h}>
                <h2 className={`${i ? "mt-8 " : ""}font-display text-3xl font-bold text-sea-900`}>{s.h}</h2>
                {s.p.map((p) => <p key={p}><Rich text={p} lang={lang} /></p>)}
              </div>
            ))}
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-sea-900">{c.faqTitle}</h2>
            <div className="mt-5"><FaqList faq={faq} lang={lang} /></div>
            <div className="mt-8"><IntlBrokerCard lang={lang} compact /></div>
          </div>
        </div>
      </section>

      <section className="bg-sea-700 py-14 text-center text-white">
        <h2 className="font-display text-3xl font-bold">{c.ctaTitle}</h2>
        <p className="mt-3">{c.ctaText}</p>
        <Link href={pathFor("quote", lang)} className="mt-6 inline-block rounded-full bg-sun-400 px-8 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">{ui(lang).getQuote}</Link>
      </section>
    </>
  );
}
