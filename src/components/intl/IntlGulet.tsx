import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { YachtCard } from "@/components/YachtCard";
import { Money } from "@/components/Money";
import { Rich } from "@/components/intl/Rich";
import { IntlBrokerCard } from "@/components/intl/IntlBrokerCard";
import { FaqList, IntlQuestions, WebPageLd, questionsFor, content, fmt, pilotYachts, portStats, sec } from "@/components/intl/shared";
import { pathFor, type Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export function IntlGulet({ lang }: { lang: Lang }) {
  const c = content(lang).gulet;
  const stats = portStats(["bodrum", "marmaris", "fethiye", "gocek", "bozburun"]);
  const faq = c.faq({ from: fmt(stats?.min ?? 0, lang), median: fmt(stats?.median ?? 0, lang) });
  const qs = questionsFor(c.questions, lang);
  const gulets = pilotYachts().filter((y) => y.type === "Gulet");
  const home = { label: ui(lang).home, href: pathFor("home", lang) };
  return (
    <>
      <WebPageLd lang={lang} keyName="gulet" name={c.meta.title} description={c.meta.description} faq={[...qs, ...faq]} />
      <PageHero title={c.h1} subtitle={c.sub} home={home} crumbs={[{ label: c.crumb, href: pathFor("gulet", lang) }]} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          <div className="prose-ebc">{c.intro.map((x) => <p key={x}><Rich text={x} lang={lang} /></p>)}</div>
          {stats && (
            <>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  { label: c.stats.from, value: <><Money eur={stats.min} /> {ui(lang).perWeek}</> },
                  { label: c.stats.median, value: <><Money eur={stats.median} /> {ui(lang).perWeek}</> },
                  { label: c.stats.top, value: <Money eur={stats.max} /> },
                ].map((x) => (
                  <div key={x.label} className="rounded-xl border border-sea-100 bg-cream-50 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">{x.label}</p>
                    <p className="mt-1 font-display text-xl font-bold text-sea-900">{x.value}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-sm text-slate-600">{c.stats.note(stats.count)}</p>
            </>
          )}
          <div className="prose-ebc">
            {c.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((x) => <p key={x}><Rich text={x} lang={lang} /></p>)}
              </section>
            ))}
          </div>
          <section className="mt-10 rounded-2xl bg-cream-100 p-6">
            <h2 className="font-display text-2xl font-bold text-sea-900">{c.includedH}</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {c.included.map((x) => <li key={x} className="flex gap-2 text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sea-500" /> {x}</li>)}
            </ul>
            <p className="mt-4 text-sm text-slate-600"><Rich text={c.extra} lang={lang} /></p>
          </section>
          <h2 className={sec}>{c.stepsH}</h2>
          <ol className="grid gap-4 sm:grid-cols-2">
            {c.steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-sea-100 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-coral-500">{i + 1}</p>
                <p className="mt-1 font-display text-lg font-bold text-sea-900">{s.title}</p>
                <p className="mt-2 text-sm text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
          <IntlQuestions items={qs} lang={lang} />
          <h2 className={sec}>{c.faqH}</h2>
          <FaqList faq={faq} lang={lang} />
        </article>
        <aside><div className="lg:sticky lg:top-24"><IntlBrokerCard lang={lang} /></div></aside>
      </div>
      <section className="bg-cream-100 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold text-sea-900">{c.boatsH}</h2>
          <p className="mt-2 max-w-2xl text-slate-600"><Rich text={c.boatsText} lang={lang} /></p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gulets.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} lang={lang} />)}
          </div>
        </div>
      </section>
    </>
  );
}
