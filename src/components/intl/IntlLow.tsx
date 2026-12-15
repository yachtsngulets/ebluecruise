import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Money } from "@/components/Money";
import { Rich } from "@/components/intl/Rich";
import { IntlBrokerCard } from "@/components/intl/IntlBrokerCard";
import { FaqList, IntlQuestions, WebPageLd, questionsFor, content, sec } from "@/components/intl/shared";
import { lowSave } from "@/components/intl/IntlHome";
import { lowSeasonRows, lowSeasonYear } from "@/lib/low-season";
import { isPilotBoat, pathFor, type Lang, type PageKey } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { typeIn } from "@/i18n/terms";

export function lowMeta(lang: Lang) {
  return content(lang).low.meta(lowSeasonYear, lowSave());
}

export function IntlLow({ lang }: { lang: Lang }) {
  const c = content(lang).low;
  const save = lowSave();
  // Only the low season picks that have a translated boat page; prices from the shared price list.
  const rows = lowSeasonRows().filter((r) => isPilotBoat(r.y.slug) && c.picks[r.y.slug as keyof typeof c.picks]);
  const faq = c.faq(save);
  const qs = questionsFor(c.questions, lang);
  const home = { label: ui(lang).home, href: pathFor("home", lang) };
  const meta = lowMeta(lang);
  return (
    <>
      <WebPageLd lang={lang} keyName="low" name={meta.title} description={meta.description} faq={[...qs, ...faq]} />
      <PageHero title={c.h1(lowSeasonYear)} subtitle={c.sub(save)} home={home} crumbs={[{ label: c.crumb, href: pathFor("low", lang) }]} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          <div className="prose-ebc">{c.intro.map((x) => <p key={x}><Rich text={x} lang={lang} /></p>)}</div>

          <h2 className={sec}>{c.monthsH}</h2>
          <div className="overflow-x-auto rounded-2xl border border-sea-100 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-sea-900 text-white"><tr>{c.monthsHead.map((x) => <th key={x} className="p-3">{x}</th>)}</tr></thead>
              <tbody>
                {c.months.map((r) => (
                  <tr key={r[0]} className="border-b border-sea-100 last:border-0">
                    <td className="p-3 font-semibold text-sea-900">{r[0]}</td>
                    <td className="p-3 text-slate-700">{r[1]}</td>
                    <td className="p-3 text-slate-700">{r[2]}</td>
                    <td className="p-3 text-slate-700">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className={sec}>{c.picksH}</h2>
          <p className="mb-6 text-slate-700">{c.picksIntro}</p>
          <div className="grid gap-6">
            {rows.map((r) => {
              const slug = r.y.slug as keyof typeof c.picks;
              const href = pathFor(`boat:${r.y.slug}` as PageKey, lang);
              return (
                <div key={r.y.slug} className="grid overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm md:grid-cols-[260px_1fr]">
                  <Link href={href} className="relative block aspect-[4/3] bg-sea-100 md:aspect-auto">
                    {r.y.images[0] && <Image src={r.y.images[0]} alt={`${typeIn(r.y.type, lang)} ${r.y.name}`} fill sizes="(min-width: 768px) 260px, 100vw" className="object-cover" />}
                  </Link>
                  <div className="p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link href={href} className="font-display text-2xl font-bold text-sea-900 hover:text-sea-700">{r.y.name}</Link>
                      <span className="rounded-full bg-sun-400/20 px-3 py-1 text-xs font-bold text-sea-900">{c.save(r.save)}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{typeIn(r.y.type, lang)} · {r.y.lengthM} m · {ui(lang).guests(r.y.guests ?? 0)}</p>
                    <p className="mt-3 text-slate-700">{c.picks[slug]}</p>
                    <dl className="mt-3 grid gap-1 text-sm sm:grid-cols-3">
                      <div><dt className="text-xs uppercase tracking-wider text-slate-500">{c.lowLabel}</dt><dd className="font-bold text-sea-900"><Money eur={r.low} /> {ui(lang).perWeek}</dd></div>
                      <div><dt className="text-xs uppercase tracking-wider text-slate-500">{c.peakLabel}</dt><dd className="font-bold text-sea-900"><Money eur={r.peak} /> {ui(lang).perWeek}</dd></div>
                      <div><dt className="text-xs uppercase tracking-wider text-slate-500">{c.routeLabel}</dt><dd className="text-slate-700">{c.routes[slug]}</dd></div>
                    </dl>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 rounded-xl bg-cream-100 p-4 text-sm text-slate-700">{c.inclusiveNote}</p>

          <div className="prose-ebc">
            {c.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((x) => <p key={x}><Rich text={x} lang={lang} /></p>)}
              </section>
            ))}
          </div>

          <IntlQuestions items={qs} lang={lang} />
          <h2 className={sec}>{c.faqH}</h2>
          <FaqList faq={faq} lang={lang} />
        </article>
        <aside><div className="lg:sticky lg:top-24"><IntlBrokerCard lang={lang} /></div></aside>
      </div>
    </>
  );
}
