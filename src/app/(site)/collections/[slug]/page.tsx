import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";
import { TrustBar } from "@/components/TrustBar";
import { YachtCard } from "@/components/YachtCard";
import { collectionHref, collections, collectionYachts, getCollection } from "@/lib/collections";
import { countryName, portName, yachtHref } from "@/lib/content";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { InlineLinks, stripLinks } from "@/components/InlineLinks";
import { Money } from "@/components/Money";
import { getPrice } from "@/lib/prices";
import { getSpecs } from "@/lib/specs";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const c = getCollection((await params).slug);
  if (!c) return {};
  return { title: { absolute: `${c.seoTitle} | eBlueCruise` }, description: c.description, alternates: { canonical: collectionHref(c) } };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const c = getCollection((await params).slug);
  if (!c) notFound();
  const list = collectionYachts(c);
  const byCountry = ["turkey", "greece", "croatia"].map((k) => ({ k, items: list.filter((y) => y.country === k) })).filter((g) => g.items.length);
  return (
    <>
      <PageHero title={c.h1} subtitle={c.description} crumbs={[{ label: "All Boats", href: "/all-boats" }, { label: "Collections", href: "/collections" }, { label: c.title, href: collectionHref(c) }]} />
      <TrustBar />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Collections" className="flex flex-wrap gap-2">
          {collections.map((o) => (
            <Link key={o.slug} href={collectionHref(o)} className={`rounded-full px-4 py-2 text-sm font-bold ${o.slug === c.slug ? "bg-sea-900 text-white" : "bg-white text-sea-900 hover:bg-sea-100"}`}>
              {o.title} <span className="opacity-60">({collectionYachts(o).length})</span>
            </Link>
          ))}
        </nav>
        {c.intro && (
          <div className="prose-ebc mt-8 max-w-3xl space-y-4">
            {c.intro.map((t) => <p key={t}><InlineLinks text={t} className="font-semibold text-sea-700 underline" /></p>)}
          </div>
        )}
        {c.quote && (
          <Link href={`/get-a-quote?interest=${encodeURIComponent(c.title)}`} className="mt-6 inline-block rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">
            {c.quote}
          </Link>
        )}
        <p className="mt-6 flex items-center gap-2 rounded-xl border border-sea-100 bg-white p-4 text-sm text-slate-700">
          <CheckCircle2 size={18} className="shrink-0 text-sea-500" /> <b className="text-sea-900">Every boat on this page:</b> {c.criteria}.
        </p>
        {byCountry.map((g) => (
          <section key={g.k} id={g.k} className="mt-10 scroll-mt-24">
            <h2 className="font-display text-3xl font-bold text-sea-900">
              {c.groupTitle ?? c.title} in {countryName(g.k)} <span className="text-lg text-slate-500">({g.items.length})</span>
            </h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}
            </div>
          </section>
        ))}
        {c.table && (
          <section className="mt-14">
            <h2 className="font-display text-3xl font-bold text-sea-900">{c.table}</h2>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-sea-100 bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-sea-900 text-white">
                  <tr><th className="p-3">Boat</th><th className="p-3">Home port</th><th className="p-3">Length</th><th className="p-3">Guests</th><th className="p-3">Cabin layout</th><th className="p-3 text-right">Weekly price from</th></tr>
                </thead>
                <tbody>
                  {list.map((y) => {
                    const from = getPrice(y.slug)?.from;
                    return (
                      <tr key={y.slug} className="border-b border-sea-100 align-top last:border-0">
                        <td className="p-3 font-bold"><Link href={yachtHref(y)} className="text-sea-700 underline">{y.name}</Link><span className="block text-xs font-normal text-slate-500">{y.type}</span></td>
                        <td className="p-3 text-slate-700">{portName(y.port)}</td>
                        <td className="p-3 text-slate-700">{y.lengthM ? `${y.lengthM} m` : ""}</td>
                        <td className="p-3 text-slate-700">{y.guests}</td>
                        <td className="p-3 text-slate-700">{getSpecs(y.slug).find(([k]) => k === "Cabin layout")?.[1]}</td>
                        <td className="p-3 text-right font-bold text-sea-900">{from ? <Money eur={from} /> : "On request"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {c.sections?.map((sec) => (
          <section key={sec.h} className="mt-14 max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-sea-900">{sec.h}</h2>
            <div className="prose-ebc mt-4 space-y-4">
              {sec.p.map((t) => <p key={t}><InlineLinks text={t} className="font-semibold text-sea-700 underline" /></p>)}
            </div>
          </section>
        ))}
        {c.faq && (
          <section className="mt-14 max-w-3xl">
            <FaqJsonLd faq={c.faq.map((f) => ({ q: f.q, a: stripLinks(f.a) }))} />
            <h2 className="font-display text-3xl font-bold text-sea-900">Questions about {c.title.toLowerCase()}</h2>
            {c.faq.map((f) => (
              <div key={f.q} className="mt-6">
                <h3 className="text-xl font-bold text-sea-900">{f.q}</h3>
                <p className="mt-2 text-slate-700"><InlineLinks text={f.a} className="font-semibold text-sea-700 underline" /></p>
              </div>
            ))}
          </section>
        )}
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]">
          <NewsletterBox source={`collection-${c.slug}`} />
          <BrokerCard compact />
        </div>
      </div>
    </>
  );
}
