import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Anchor, BedDouble, CheckCircle2, MessageCircle, Ruler, Ship, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { RouteCard } from "@/components/RouteCard";
import { TrustBar } from "@/components/TrustBar";
import { GalleryGrid, GalleryHero, GalleryProvider } from "@/components/YachtGallery";
import { YachtCard } from "@/components/YachtCard";
import { countryName, getYacht, portName, routesIn, yachtHref, yachts } from "@/lib/content";
import { site } from "@/lib/site";
import { getCategory } from "@/lib/categories";
import { getGallery } from "@/lib/gallery";
import { PriceBox } from "@/components/PriceBox";
import { PricesLink } from "@/components/PricesLink";
import { getTerms, type CharterTerms } from "@/lib/charter-terms";
import { getSpecs } from "@/lib/specs";
import { getDescription } from "@/lib/descriptions";
import { ExploreLinks } from "@/components/ExploreLinks";
import { boatLinks } from "@/lib/internal-links";
import { fromLabel, getPrice } from "@/lib/prices";

export function generateStaticParams() {
  return yachts.map((y) => ({ slug: y.slug }));
}

type P = PageProps<"/all-boats/[slug]">;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const y = getYacht(slug);
  if (!y) return {};
  const where = `${portName(y.port)}, ${countryName(y.country)}`;
  const size = [y.lengthM && `${y.lengthM} m`, `${y.cabinsLabel} cabins`, y.guests && `${y.guests} guests`].filter(Boolean).join(", ");
  return {
    title: { absolute: `${y.name} ${y.type} Charter in ${portName(y.port)} | Blue Cruise | eBlueCruise` },
    description: `Charter ${y.name}, a ${y.type.toLowerCase()} based in ${where} (${size}). See photos, ask for this week's availability and the best price for your blue cruise.`,
    alternates: { canonical: yachtHref(y) },
    openGraph: y.images[0] ? { images: [y.images[0]] } : undefined,
  };
}

const includedBareboat = [
  "Fully equipped yacht with sails, dinghy and outboard",
  "Bed linen, galley equipment and safety gear",
  "Check-in briefing at the base marina",
  "Optional skipper, hostess or cook on request",
];

const includedFor = (t: CharterTerms) =>
  [
    "Professional captain and crew",
    t.fuel && (t.fuelNote ? t.fuelNote.charAt(0).toUpperCase() + t.fuelNote.slice(1) : "Fuel for a standard cruising programme"),
    t.port && "Port fees in Turkey",
    "Bed linen and towels, daily cabin cleaning",
    "Snorkelling gear and kayak or SUP (most boats)",
  ].filter((x): x is string => Boolean(x));

const extraFor = (t: CharterTerms, selfSail: boolean) => {
  const items = selfSail
    ? ["fuel", "marina fees", "transit log", "final cleaning"]
    : [t.fuel ? (t.fuelNote ? "fuel above that" : null) : "cruising fuel", !t.port && "port and marina fees", "food and drinks"].filter(Boolean);
  const list = items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}` : String(items[0]);
  return `${list.charAt(0).toUpperCase() + list.slice(1)} are extra${t.apa ? ", paid from the APA" : ""}.`;
};

export default async function YachtPage({ params }: P) {
  const { slug } = await params;
  const y = getYacht(slug);
  if (!y) notFound();
  const where = portName(y.port);
  const cat = getCategory(y.category)!;
  const interest = `${y.type} ${y.name} (${where})`;
  const quote = `/get-a-quote?interest=${encodeURIComponent(interest)}`;
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello ${site.broker.firstName}, I am interested in ${y.name} (${where}). Is it available?`)}`;
  // Closest matches by type, size and port, so every boat is linked from its natural neighbours.
  const score = (o: typeof y) => (o.category === y.category ? 0 : 10) + Math.abs((o.lengthM ?? 0) - (y.lengthM ?? 0)) / 4 + (o.port === y.port ? 0 : 1.5) + (o.images.length ? 0 : 20);
  const similar = yachts.filter((o) => o.slug !== y.slug && o.country === y.country).toSorted((a, b) => score(a) - score(b)).slice(0, 3);
  const routes = routesIn(y.country, y.port).slice(0, 3);
  const photos = await getGallery(y);
  const selfSail = y.category === "bareboat" || y.category === "catamaran";
  const price = getPrice(y.slug);
  const terms = getTerms(y);
  const specs = getSpecs(y.slug);
  const priceFrom = price ? fromLabel(price) : null;

  const facts = [
    { icon: Ship, label: "Type", value: y.type },
    { icon: BedDouble, label: "Cabins", value: y.cabinsLabel },
    y.guests && { icon: Users, label: "Guests", value: String(y.guests) },
    y.lengthM && { icon: Ruler, label: "Length", value: `${y.lengthM} m` },
    { icon: Anchor, label: "Home port", value: `${where}, ${countryName(y.country)}` },
  ].filter(Boolean) as { icon: typeof Ship; label: string; value: string }[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${y.name} ${y.type}`,
    description: getDescription(y.slug) ?? y.summary ?? `${y.type} for private blue cruise charter in ${where}.`,
    image: photos,
    brand: { "@type": "Organization", name: site.name },
    url: site.url + yachtHref(y),
    ...(price?.from
      ? {
          // Low and high come from the same weekly price table shown on the page.
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "EUR",
            lowPrice: price.from,
            highPrice: Math.max(price.from, ...price.rows.map((r) => r.price ?? 0)),
            offerCount: Math.max(1, price.rows.filter((r) => r.price).length),
            availability: "https://schema.org/InStock",
            url: site.url + yachtHref(y),
            // All boat prices are shown per week.
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: price.from,
              priceCurrency: "EUR",
              unitText: "WEEK",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "WEE" },
            },
          },
        }
      : {}),
  };

  return (
    <GalleryProvider images={photos} alt={`${y.name} ${y.type.toLowerCase()} in ${where}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-gradient-to-b from-sea-900 to-sea-700 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-8">
          <Breadcrumbs items={[{ label: "All Boats", href: "/all-boats" }, { label: cat.label, href: cat.path }, { label: y.name, href: yachtHref(y) }]} />
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-sun-400">{y.type} · {where}, {countryName(y.country)}</p>
              <h1 className="mt-1 font-display text-4xl font-bold sm:text-5xl">{y.name} {y.category === "bareboat" ? "Sailing Yacht" : y.type}</h1>
              {priceFrom && (
                <PricesLink className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold hover:bg-white/25">
                  {priceFrom} <span className="font-semibold text-sun-400">· See all prices</span>
                </PricesLink>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href={quote} className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Check Availability</Link>
              <a href={wa} className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-bold text-white"><MessageCircle size={18} /> WhatsApp</a>
            </div>
          </div>

          <GalleryHero />
        </div>
      </section>
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_360px]">
        <div className="space-y-10">
          <PriceBox price={price} quote={quote} name={y.name} terms={terms} className="lg:hidden" id="prices" />
          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">At a glance</h2>
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="rounded-xl border border-sea-100 bg-white p-4">
                  <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500"><f.icon size={16} className="text-sea-500" /> {f.label}</dt>
                  <dd className="mt-1 text-lg font-bold text-sea-900">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="prose-ebc mt-6">
              {(getDescription(y.slug) ?? y.summary) && <p>{getDescription(y.slug) ?? y.summary}</p>}
            </div>
          </section>

          {specs.length > 0 && (
            <section>
              <h2 className="font-display text-3xl font-bold text-sea-900">Technical specifications</h2>
              <dl className="mt-5 divide-y divide-sea-100 overflow-hidden rounded-2xl border border-sea-100 bg-white">
                {specs.map(([label, value]) => (
                  <div key={label} className="grid gap-1 px-5 py-3 sm:grid-cols-[200px_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold uppercase tracking-wider text-slate-500">{label}</dt>
                    <dd className="text-slate-800">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <GalleryGrid />

          <section className="rounded-2xl bg-cream-100 p-6">
            <h2 className="font-display text-2xl font-bold text-sea-900">{selfSail ? `Included in a bareboat charter of ${y.name}` : `Included in a private charter of ${y.name}`}</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {(selfSail ? includedBareboat : includedFor(terms)).map((t) => <li key={t} className="flex gap-2 text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sea-500" /> {t}</li>)}
            </ul>
            <p className="mt-4 text-sm text-slate-600">
              {extraFor(terms, selfSail)}{" "}
              {terms.apa && (
                <>
                  <Link href="/what-is-apa" className="font-semibold text-sea-700 underline hover:text-coral-500">What is APA?</Link>{" "}
                </>
              )}
              We list everything clearly in your offer.
            </p>
          </section>

          <ExploreLinks title={`Plan your charter on ${y.name}`} items={boatLinks(y)} />

          <NewsletterBox source={`yacht-${y.slug}`} />

          {routes.length > 0 && (
            <section>
              <h2 className="font-display text-3xl font-bold text-sea-900">Popular routes from {where}</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">{routes.map((r) => <RouteCard key={r.slug} route={r} />)}</div>
            </section>
          )}

          {similar.length > 0 && (
            <section>
              <h2 className="font-display text-3xl font-bold text-sea-900">Similar yachts</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{similar.map((o, i) => <YachtCard key={o.slug} yacht={o} index={i} />)}</div>
            </section>
          )}
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <PriceBox price={price} quote={quote} name={y.name} terms={terms} className="hidden lg:block" />
          <BrokerCard />
        </aside>
      </div>
    </GalleryProvider>
  );
}
