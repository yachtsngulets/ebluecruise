import { CheckCircle2 } from "lucide-react";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { IntlBrokerCard } from "@/components/intl/IntlBrokerCard";
import { QuoteForm } from "@/components/QuoteForm";
import { WebPageLd, content } from "@/components/intl/shared";
import { pathFor, type Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

async function FormWithInterest({ lang, searchParams }: { lang: Lang; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { interest } = await searchParams;
  const i = typeof interest === "string" ? interest.slice(0, 200) : "";
  return <QuoteForm interest={i} sourcePage={pathFor("quote", lang)} />;
}

export function IntlQuote({ lang, searchParams }: { lang: Lang; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const c = content(lang).quote;
  const home = { label: ui(lang).home, href: pathFor("home", lang) };
  return (
    <>
      <WebPageLd lang={lang} keyName="quote" name={c.meta.title} description={c.meta.description} />
      <PageHero title={c.h1} subtitle={c.sub} home={home} crumbs={[{ label: c.crumb, href: pathFor("quote", lang) }]} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_340px]">
        <Suspense fallback={<QuoteForm sourcePage={pathFor("quote", lang)} />}>
          <FormWithInterest lang={lang} searchParams={searchParams} />
        </Suspense>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-sea-100 bg-white p-6">
            <p className="font-display text-xl font-bold text-sea-900">{c.sideH}</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {c.side.map((x) => <li key={x} className="flex gap-2"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sea-500" /> {x}</li>)}
            </ul>
          </div>
          <IntlBrokerCard lang={lang} compact />
        </aside>
      </div>
    </>
  );
}
