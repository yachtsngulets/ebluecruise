import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { YachtCard } from "@/components/YachtCard";
import { Rich } from "@/components/intl/Rich";
import { IntlBrokerCard } from "@/components/intl/IntlBrokerCard";
import { FaqList, IntlQuestions, WebPageLd, questionsFor, content, fmt, pilotYachts, turkeyGuletPrices } from "@/components/intl/shared";
import { PILOT_PORTS, pathFor, type Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const PORT_NAMES: Record<string, string> = { bodrum: "Bodrum", marmaris: "Marmaris", fethiye: "Fethiye", gocek: "Göcek" };

export function IntlTurkey({ lang }: { lang: Lang }) {
  const c = content(lang).turkey;
  const p = turkeyGuletPrices();
  const qs = questionsFor(c.questions, lang);
  const home = { label: ui(lang).home, href: pathFor("home", lang) };
  return (
    <>
      <WebPageLd lang={lang} keyName="turkey" name={c.meta.title} description={c.meta.description} faq={[...qs, ...c.faq]} />
      <PageHero title={c.h1} subtitle={c.sub} home={home} crumbs={[{ label: c.crumb, href: pathFor("turkey", lang) }]} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article className="prose-ebc min-w-0">
          {c.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((x) => <p key={x}><Rich text={x} lang={lang} /></p>)}
            </section>
          ))}
          <h2>{c.pricesH}</h2>
          <p>{c.pricesIntro}</p>
          <ul>
            {p.ports.map((x) => (
              <li key={x.port}>
                <Rich text={c.priceLine(`[${PORT_NAMES[x.port]}](hub:${x.port})`, fmt(x.low, lang), fmt(x.high, lang), x.count)} lang={lang} />
              </li>
            ))}
          </ul>
          <p>{c.perPerson(fmt(p.ppLow, lang), fmt(p.ppHigh, lang))}</p>
          {c.after.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((x) => <p key={x}><Rich text={x} lang={lang} /></p>)}
            </section>
          ))}
          <div className="not-prose"><IntlQuestions items={qs} lang={lang} /></div>
          <h2>{c.faqH}</h2>
          <div className="not-prose"><FaqList faq={c.faq} lang={lang} /></div>
        </article>
        <aside className="space-y-6">
          <div className="space-y-3 lg:sticky lg:top-24">
            <IntlBrokerCard lang={lang} />
            {PILOT_PORTS.map((port) => (
              <Link key={port} href={pathFor(`hub:${port}`, lang)} className="block rounded-xl border border-sea-100 bg-white p-4 font-semibold text-sea-700 hover:shadow">
                {content(lang).hub.ports[port].h1} →
              </Link>
            ))}
          </div>
        </aside>
      </div>
      <section className="bg-cream-100 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm font-bold uppercase tracking-widest text-coral-500">{c.boatsEyebrow}</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-sea-900">{c.boatsH}</h2>
          <p className="mt-2 max-w-2xl text-slate-600"><Rich text={c.boatsText} lang={lang} /></p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pilotYachts().map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} lang={lang} />)}
          </div>
        </div>
      </section>
    </>
  );
}
