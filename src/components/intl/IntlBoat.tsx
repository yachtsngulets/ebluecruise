import type { Metadata } from "next";
import Link from "next/link";
import { Anchor, BedDouble, CheckCircle2, Map, MessageCircle, Ruler, Ship, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrustBar } from "@/components/TrustBar";
import { GalleryGrid, GalleryHero, GalleryProvider } from "@/components/YachtGallery";
import { YachtCard } from "@/components/YachtCard";
import { PriceBox } from "@/components/PriceBox";
import { GreekSurcharge } from "@/components/GreekSurcharge";
import { KekovaSurcharge } from "@/components/KekovaSurcharge";
import { TurkeyOnlyNote } from "@/components/TurkeyOnlyNote";
import { CurrencyCode, FxNote, Money } from "@/components/Money";
import { IntlBrokerCard } from "@/components/intl/IntlBrokerCard";
import { FaqList, content, fmt, intlMetadata, pilotYachts, quoteHref, sec } from "@/components/intl/shared";
import { Rich } from "@/components/intl/Rich";
import { getYacht, portName, type Yacht } from "@/lib/content";
import { getGallery } from "@/lib/gallery";
import { boatPhotoAlts, pageImageUrl } from "@/lib/image-alt";
import { getPrice } from "@/lib/prices";
import { getTerms } from "@/lib/charter-terms";
import { getSpecs } from "@/lib/specs";
import { site } from "@/lib/site";
import { turkeyOnlySeason, turkeyOnlyText } from "@/lib/turkey-only";
import { PILOT_PORTS, pathFor, type Lang, type PilotBoat, type PilotPort } from "@/i18n/config";
import { monthLabel, ui } from "@/i18n/ui";
import { typeIn } from "@/i18n/terms";
import { plain } from "@/components/intl/Rich";
import { BestForSection, BoatChips, BrokerRow, crewCount } from "@/components/BoatPageParts";
import { SectionTabs } from "@/components/SectionTabs";
import { boatPageText } from "@/i18n/boat-page";

/** Pilot hub for a boat's home port (Bozburun or other ports fall back to the Turkey page). */
const hubKey = (y: Yacht) => ((PILOT_PORTS as readonly string[]).includes(y.port) ? (`hub:${y.port as PilotPort}` as const) : ("turkey" as const));

export function boatMetadata(lang: Lang, slug: PilotBoat): Metadata {
  const y = getYacht(slug)!;
  const b = content(lang).boat;
  const type = typeIn(y.type, lang);
  const size = [y.lengthM && `${y.lengthM} m`, ui(lang).cabins(y.cabinsLabel), y.guests && ui(lang).guests(y.guests)].filter(Boolean).join(", ");
  return intlMetadata(`boat:${slug}`, lang, { title: b.title(y.name, typeIn(y.headingType ?? y.type, lang), portName(y.port), getPrice(slug)?.year), description: b.description(y.name, type, portName(y.port), size) }, y.images[0]);
}

export async function IntlBoat({ lang, slug }: { lang: Lang; slug: PilotBoat }) {
  const y = getYacht(slug)!;
  const b = content(lang).boat;
  const t = ui(lang);
  const bt = b.boats[slug];
  const type = typeIn(y.type, lang);
  const where = portName(y.port);
  const price = getPrice(slug);
  const terms = getTerms(y);
  const specs = Object.fromEntries(getSpecs(slug)) as Record<string, string>;
  const photos = await getGallery(y);
  const quote = quoteHref(lang, `${type} ${y.name} (${where})`);
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(b.wa(y.name, where))}`;
  const priced = price?.rows.filter((r) => r.price) ?? [];
  const high = price?.from ? Math.max(price.from, ...priced.map((r) => r.price!)) : null;
  const peak = high && high > (price?.from ?? 0) ? priced.find((r) => r.price === high)?.label : undefined;
  const hub = hubKey(y);
  const built = specs["Built / Refit"]?.match(/Built (\d{4})/)?.[1];
  const refit = specs["Built / Refit"]?.match(/refitted ([\d, and]+)/)?.[1]?.replace(" and ", ", ");
  const speed = specs["Speed"]?.match(/(\d+) knots/)?.[1];
  const turkeyOnly = turkeyOnlySeason(slug);
  const tt = turkeyOnlyText[lang];
  const baseFaq = b.faq({
    name: y.name,
    guests: String(y.guests ?? ""),
    cabins: y.cabinsLabel,
    from: price?.from ? fmt(price.from, lang) : undefined,
    high: high && peak ? fmt(high, lang) : undefined,
    peak: peak ? monthLabel(peak, lang) : undefined,
    port: where,
    hub: `[${hub === "turkey" ? content(lang).turkey.crumb : content(lang).hub.ports[hub.slice(4) as PilotPort].h1}](${hub})`,
    apa: terms.apa,
  });
  const faq = turkeyOnly ? [...baseFaq, { q: tt.q(y.name), a: tt.a(y.name, turkeyOnly) }] : baseFaq;

  const facts = [
    { icon: Ship, label: b.labels.type, value: type },
    { icon: BedDouble, label: b.labels.cabins, value: y.cabinsLabel },
    y.guests && { icon: Users, label: b.labels.guests, value: String(y.guests) },
    y.lengthM && { icon: Ruler, label: b.labels.length, value: `${y.lengthM} m` },
    { icon: Anchor, label: b.labels.port, value: where },
    turkeyOnly && { icon: Map, label: tt.label, value: tt.value },
  ].filter(Boolean) as { icon: typeof Ship; label: string; value: string }[];

  const specRows = [
    specs["Length / Beam"] && [b.labels.length, specs["Length / Beam"]],
    built && [b.labels.built, refit ? `${built} (Refit ${refit})` : built],
    [b.labels.layout, bt.layout],
    [b.labels.crew, bt.crew],
    speed && [b.labels.speed, `${speed} kn`],
    bt.toys && [b.labels.toys, bt.toys],
  ].filter(Boolean) as [string, string][];

  const included = [b.included.crew, terms.fuel && b.included.fuel, terms.port && b.included.port, b.included.linen, b.included.toys].filter(Boolean) as string[];
  const extra = terms.apaOnly ? b.apaOnly : terms.apa ? b.extraApa : b.extraNoApa;
  const similar = pilotYachts().filter((o) => o.slug !== slug).toSorted((a, c) => Number(c.port === y.port) - Number(a.port === y.port)).slice(0, 3);

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${y.name} ${type}`,
    category: `${type} charter`,
    description: plain(bt.text),
    image: photos.map(pageImageUrl),
    brand: { "@type": "Organization", name: site.name },
    url: site.url + pathFor(`boat:${slug}`, lang),
    inLanguage: lang,
    ...(price?.from
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "EUR",
            lowPrice: price.from,
            highPrice: high,
            offerCount: Math.max(1, priced.length),
            availability: "https://schema.org/InStock",
            ...(price.year ? { priceValidUntil: `${price.year}-12-31` } : {}),
            url: site.url + pathFor(`boat:${slug}`, lang),
          },
        }
      : {}),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
  };
  const home = { label: t.home, href: pathFor("home", lang) };
  const bp = boatPageText(lang);
  const tabs = [
    { id: "overview", label: bp.tabs.overview },
    { id: "preise", label: bp.tabs.prices },
    { id: "included", label: bp.tabs.included },
    photos.length > 1 && { id: "photos", label: bp.tabs.photos },
    { id: "specs", label: bp.tabs.specs },
    { id: "faq", label: bp.tabs.faq },
  ].filter((x): x is { id: string; label: string } => Boolean(x));

  return (
    <GalleryProvider images={photos} alt={boatPhotoAlts(y, photos, lang)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <section className="bg-gradient-to-b from-sea-900 to-sea-700 text-white">
        <div className="mx-auto flex max-w-6xl flex-col px-4 pb-8 pt-5 lg:pb-10 lg:pt-8">
          <Breadcrumbs home={home} items={[{ label: b.crumbBoats, href: pathFor("gulet", lang) }, { label: y.name, href: pathFor(`boat:${slug}`, lang) }]} />
          <div className="order-3 mt-5 flex flex-wrap items-end justify-between gap-4 lg:order-none lg:mt-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-sun-400">{type} · {where}, {content(lang).common.turkey}</p>
              <h1 className="mt-1 font-display text-4xl font-bold sm:text-5xl">{typeIn(y.headingType ?? y.type, lang)} {y.name}</h1>
              <BoatChips y={y} crew={crewCount(specs["Crew"])} lang={lang} />
              {price?.from && (
                <a href="#preise" className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold hover:bg-white/25">
                  {t.cardFrom} <Money eur={price.from} /> {t.perWeek}
                </a>
              )}
            </div>
            <div className="hidden flex-wrap gap-2 lg:flex">
              <Link href={quote} className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">{b.checkAvailability}</Link>
              <a href={wa} rel="nofollow noopener noreferrer" className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-bold text-white"><MessageCircle size={18} /> WhatsApp</a>
            </div>
          </div>
          <div className="order-2 -mt-2 lg:order-none lg:mt-0">
            <GalleryHero />
          </div>
        </div>
      </section>
      <SectionTabs items={tabs} label={bp.sectionsNav} />
      <TrustBar lang={lang} licence />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_360px]">
        <div className="space-y-10">
          <section id="overview" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">{b.glance}</h2>
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="rounded-xl border border-sea-100 bg-white p-4">
                  <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500"><f.icon size={16} className="text-sea-500" /> {f.label}</dt>
                  <dd className="mt-1 text-lg font-bold text-sea-900">{f.value}</dd>
                </div>
              ))}
            </dl>
            <TurkeyOnlyNote slug={slug} name={y.name} lang={lang} className="mt-4 p-4 text-sm" />
            <div className="prose-ebc mt-6">
              <p><Rich text={bt.text} lang={lang} /></p>
              {bt.extra && <p><Rich text={bt.extra} lang={lang} /></p>}
            </div>
          </section>

          <BestForSection y={y} lang={lang} />

          <section id="preise" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">{b.pricesH(y.name, price?.year)}</h2>
            {priced.length > 0 ? (
              <div className="mt-5 overflow-hidden rounded-2xl border border-sea-100 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-sea-900 text-white"><tr><th className="p-3">{b.period}</th><th className="p-3 text-right">{b.weekly}</th><th className="p-3">{t.currency}</th></tr></thead>
                  <tbody>
                    {price!.rows.map((r) => (
                      <tr key={r.label} className="border-b border-sea-100 last:border-0">
                        <td className="p-3 text-slate-700">{monthLabel(r.label, lang)}</td>
                        <td className="p-3 text-right font-bold text-sea-900">{r.price ? <Money eur={r.price} /> : <span className="font-semibold text-slate-500">{t.onRequest}</span>}</td>
                        <td className="p-3 text-slate-600"><CurrencyCode /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="mt-4 text-slate-700">{b.onRequestText(y.name)}</p>
            )}
            <GreekSurcharge price={price} lang={lang} className="mt-4 p-4 text-sm" />
            <KekovaSurcharge price={price} lang={lang} className="mt-4 p-4 text-sm" />
            {priced.length > 0 && <p className="mt-3 text-sm text-slate-600">{b.priceNote}<FxNote /></p>}
          </section>

          <section id="included" className="scroll-mt-32 rounded-2xl bg-cream-100 p-6">
            <h2 className="font-display text-2xl font-bold text-sea-900">{b.includedH(y.name)}</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {included.map((x) => <li key={x} className="flex gap-2 text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sea-500" /> {x}</li>)}
            </ul>
            <p className="mt-4 text-sm text-slate-600">
              {extra}{terms.apa && <> <a href="/what-is-apa" hrefLang="en" className="font-semibold text-sea-700 underline">{b.apaLink}</a></>}
            </p>
          </section>

          <GalleryGrid />

          <section id="specs" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">{b.specsH}</h2>
            <dl className="mt-5 divide-y divide-sea-100 overflow-hidden rounded-2xl border border-sea-100 bg-white">
              {specRows.map(([label, value]) => (
                <div key={label} className="grid gap-1 px-5 py-3 sm:grid-cols-[200px_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold uppercase tracking-wider text-slate-500">{label}</dt>
                  <dd className="text-slate-800">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className={sec}>{b.routesH(where)}</h2>
            <p className="text-slate-700"><Rich text={b.hubLink(`[${hub === "turkey" ? content(lang).turkey.crumb : content(lang).hub.ports[hub.slice(4) as PilotPort].h1}](${hub})`)} lang={lang} /></p>
          </section>

          <section id="faq" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">{content(lang).common.faqH}</h2>
            <div className="mt-5"><FaqList faq={faq} lang={lang} /></div>
          </section>

          {similar.length > 0 && (
            <section>
              <h2 className="font-display text-3xl font-bold text-sea-900">{b.similarH}</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{similar.map((o, i) => <YachtCard key={o.slug} yacht={o} index={i} lang={lang} />)}</div>
            </section>
          )}
        </div>
        <aside className="space-y-6 lg:sticky lg:top-32 lg:max-h-[calc(100vh-9rem)] lg:self-start lg:overflow-y-auto lg:[scrollbar-width:thin]">
          <PriceBox price={price} quote={quote} name={y.name} terms={terms} lang={lang} className="hidden lg:block" footer={<BrokerRow wa={wa} lang={lang} />} />
          <div className="lg:hidden"><IntlBrokerCard lang={lang} /></div>
        </aside>
      </div>
    </GalleryProvider>
  );
}
