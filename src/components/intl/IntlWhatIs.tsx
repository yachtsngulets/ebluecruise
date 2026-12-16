import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Rich } from "@/components/intl/Rich";
import { IntlBrokerCard } from "@/components/intl/IntlBrokerCard";
import { FaqList, IntlQuestions, WebPageLd, questionsFor, content, fmt, sec } from "@/components/intl/shared";
import { cabinFrom } from "@/lib/cabin-cruises";
import { yachts } from "@/lib/content";
import { typeIn } from "@/i18n/terms";
import { PAGE_KEYS, pathFor, type Lang, type PageKey } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const photo = yachts.find((y) => y.slug === "prenses-bugce")?.images[0];

export function IntlWhatIs({ lang }: { lang: Lang }) {
  const c = content(lang).whatis;
  const n = { cabin3: fmt(cabinFrom(3), lang), cabin6: fmt(cabinFrom(6), lang) };
  const faq = c.faq(n);
  const qs = questionsFor(c.questions, lang);
  const home = { label: ui(lang).home, href: pathFor("home", lang) };
  const target = (h?: string) => (h && (PAGE_KEYS as string[]).includes(h) ? pathFor(h as PageKey, lang) : h);
  return (
    <>
      <WebPageLd lang={lang} keyName="whatis" name={c.meta.title} description={c.meta.description} faq={[...qs, ...faq]} />
      <PageHero title={c.h1} subtitle={c.sub} home={home} crumbs={[{ label: c.crumb, href: pathFor("whatis", lang) }]} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          <div className="prose-ebc">
            {c.sections.map((s, i) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((x) => <p key={x}><Rich text={x} lang={lang} /></p>)}
                {i === 0 && photo && (
                  <div className="not-prose relative my-6 aspect-[16/9] overflow-hidden rounded-2xl">
                    <Image src={photo} alt={ui(lang).cardAlt("Prenses Bugce", typeIn("Gulet", lang), "Marmaris")} fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
                  </div>
                )}
              </section>
            ))}
          </div>

          <h2 className={sec}>{c.dayH}</h2>
          <ol className="space-y-3">
            {c.day.map((d) => (
              <li key={d.time} className="flex gap-4 rounded-xl border border-sea-100 bg-white p-4">
                <span className="w-16 shrink-0 font-display text-lg font-bold text-coral-500">{d.time}</span>
                <span className="text-slate-700">{d.text}</span>
              </li>
            ))}
          </ol>

          <h2 className={sec}>{c.waysH}</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {c.ways.map((w) => (
              <div key={w.title} className="flex flex-col rounded-xl border border-sea-100 bg-cream-50 p-5">
                <p className="font-display text-lg font-bold text-sea-900">{w.title}</p>
                <p className="mt-1 text-sm font-semibold text-coral-500">{w.price(n)}</p>
                <p className="mt-2 flex-1 text-sm text-slate-700">{w.text}</p>
                {w.href && w.cta && (
                  <a href={target(w.href)} className="mt-4 text-sm font-semibold text-sea-700 underline">{w.cta} →</a>
                )}
              </div>
            ))}
          </div>

          <IntlQuestions items={qs} lang={lang} />
          <h2 className={sec}>{c.faqH}</h2>
          <FaqList faq={faq} lang={lang} />

          <div className="mt-12 rounded-2xl bg-sea-700 p-8 text-center text-white">
            <h2 className="font-display text-3xl font-bold">{c.ctaTitle}</h2>
            <p className="mt-3 text-white/90">{c.ctaText}</p>
            <Link href={pathFor("quote", lang)} className="mt-6 inline-block rounded-full bg-sun-400 px-8 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">{ui(lang).getQuote}</Link>
          </div>
        </article>
        <aside><div className="lg:sticky lg:top-24"><IntlBrokerCard lang={lang} /></div></aside>
      </div>
    </>
  );
}
