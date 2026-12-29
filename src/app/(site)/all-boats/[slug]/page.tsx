import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Anchor, BedDouble, CheckCircle2, Map, MessageCircle, Ruler, Ship, Star, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { TrustBar } from "@/components/TrustBar";
import { GalleryGrid, GalleryHero, GalleryProvider } from "@/components/YachtGallery";
import { YachtCard } from "@/components/YachtCard";
import { countryName, getYacht, portName, routeHref, routesIn, yachtHref, yachts, type Yacht } from "@/lib/content";
import { boatFeedbackFor, GOOGLE_RATING, GOOGLE_URL, reviewsFor } from "@/lib/testimonials";
import { isPick, PICKS_YEAR } from "@/lib/picks";
import { isOwnFleet } from "@/lib/own-fleet";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { site } from "@/lib/site";
import { getCategory } from "@/lib/categories";
import { getGallery } from "@/lib/gallery";
import { boatPhotoAlts, pageImageUrl } from "@/lib/image-alt";
import { PriceBox } from "@/components/PriceBox";
import { GreekSurcharge } from "@/components/GreekSurcharge";
import { KekovaSurcharge } from "@/components/KekovaSurcharge";
import { TurkeyOnlyNote } from "@/components/TurkeyOnlyNote";
import { PricesLink } from "@/components/PricesLink";
import { getTerms, type CharterTerms } from "@/lib/charter-terms";
import { getSpecs } from "@/lib/specs";
import { getDescription, toParagraphs } from "@/lib/descriptions";
import { greekClearedLine } from "@/lib/greek-islands-rule";
import { turkeyOnlySeason, turkeyOnlyText, visitsGreece } from "@/lib/turkey-only";

/** Luxury / APA boats in Turkey link the yacht charter Turkey page; the anchor rotates so the exact phrase stays at a quarter. */
const yachtTurkeyAnchor = (slug: string) => {
  const list = ["luxury yacht charter in Turkey", "other luxury yachts in Turkey", "compare private yachts in Turkey", "our Turkey yacht guide"];
  return list[[...slug].reduce((h, c) => (h * 17 + c.charCodeAt(0)) >>> 0, 3) % list.length];
};

/** Rotating anchor to the port hub, so the exact "{Port} blue cruise" phrase stays at about a quarter of the links. */
const hubAnchor = (slug: string, where: string) => {
  const list = [`${where} blue cruise`, `blue cruise from ${where}`, `gulet cruises from ${where}`, `all routes from ${where}`];
  return list[[...slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % list.length];
};
import { ExploreLinks } from "@/components/ExploreLinks";
import { boatLinks } from "@/lib/internal-links";
import { euro, fromLabel, getPrice } from "@/lib/prices";
import { CurrencyCode, FxNote, Money } from "@/components/Money";
import { InlineLinks } from "@/components/InlineLinks";
import { getFocus, isFocusBoat } from "@/lib/boat-focus";
import { alternatesFor, isPilotBoat } from "@/i18n/config";
import { BestForSection, BoatChips, BrokerRow, crewCount } from "@/components/BoatPageParts";
import { SectionTabs } from "@/components/SectionTabs";
import { CARIBBEAN_HREF, caribbean, caribbeanWinterBoats } from "@/lib/caribbean";
import { boatPageText } from "@/i18n/boat-page";

export function generateStaticParams() {
  return yachts.map((y) => ({ slug: y.slug }));
}

type P = PageProps<"/all-boats/[slug]">;

/** "{Boat} Gulet Charter in {City}, {Country} | {Year} Prices" (year only when confirmed), with the brand when it fits in 60 characters. */
const typeWord = (y: Yacht) => y.headingType ?? (y.category === "bareboat" ? "Sailing Yacht" : y.type);
function boatTitle(y: Yacht) {
  if (y.seoTitle) return y.seoTitle;
  const year = getPrice(y.slug)?.year;
  const t = `${y.name} ${typeWord(y)} Charter in ${portName(y.port)}, ${countryName(y.country)} | ${year ? `${year} ` : ""}Prices`;
  return t.length + " | eBlueCruise".length <= 60 ? `${t} | eBlueCruise` : t;
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const y = getYacht(slug);
  if (!y) return {};
  const where = `${portName(y.port)}, ${countryName(y.country)}`;
  const size = [y.lengthM && `${y.lengthM} m`, `${y.cabinsLabel} cabins`, y.guests && `${y.guests} guests`].filter(Boolean).join(", ");
  return {
    title: { absolute: boatTitle(y) },
    description: y.seoDescription ?? `Charter ${y.name}, a ${y.type.toLowerCase()} based in ${where} (${size}). See photos, ask for this week's availability and the best price for your blue cruise.`,
    alternates: isPilotBoat(y.slug) ? alternatesFor(`boat:${y.slug}`, "en") : { canonical: yachtHref(y) },
    openGraph: y.images[0] ? { images: [{ url: y.images[0], alt: `${y.name} ${y.type.toLowerCase()} in ${portName(y.port)}` }] } : undefined,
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
    t.port && "Port fees in Turkey (Göcek marina entry is often extra)",
    "Bed linen and towels, daily cabin cleaning",
    "Snorkelling gear and kayak or SUP (most boats)",
  ].filter((x): x is string => Boolean(x));

const extraFor = (t: CharterTerms, selfSail: boolean) => {
  if (t.apaOnly && !selfSail) return "All extra costs: +APA.";
  if (t.perBoat && !selfSail) return "Cruising fuel, port and marina fees and food and drinks are extra. In Croatia every running cost is extra, and each boat has its own list of charges; your offer shows them.";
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
  // Name-search priority boats get a small pull so more boat pages link to them.
  const score = (o: typeof y) => (isFocusBoat(o.slug) ? -1.5 : 0) + (o.category === y.category ? 0 : 10) + Math.abs((o.lengthM ?? 0) - (y.lengthM ?? 0)) / 4 + (o.port === y.port ? 0 : 1.5) + (o.images.length ? 0 : 20);
  const similar = yachts.filter((o) => o.slug !== y.slug && o.country === y.country).toSorted((a, b) => score(a) - score(b)).slice(0, 3);
  const turkeyOnly = turkeyOnlySeason(y.slug);
  const routes = routesIn(y.country, y.port).filter((r) => !turkeyOnly || !visitsGreece(r)).slice(0, 6);
  const photos = await getGallery(y);
  const alts = boatPhotoAlts(y, photos);
  const selfSail = y.category === "bareboat" || y.category === "catamaran";
  const price = getPrice(y.slug);
  const terms = getTerms(y);
  const specs = getSpecs(y.slug);
  const priceFrom = price ? fromLabel(price) : null;

  const spec = Object.fromEntries(specs) as Record<string, string>;
  const pricedRows = price?.rows.filter((r) => r.price) ?? [];
  const high = price?.from ? Math.max(price.from, ...pricedRows.map((r) => r.price!)) : null;
  const peak = high && high > (price?.from ?? 0) ? pricedRows.find((r) => r.price === high)?.label : null;
  const ensuite = /en-suite|private (shower|bathroom)/i.test(`${spec["Guest capacity"] ?? ""} ${spec["Cabin layout"] ?? ""}`);
  const capacity = y.guests ? `${y.guests} guests` : spec["Guest capacity"];
  const routeNames = routes.slice(0, 2).map((r) => r.name);
  const boatFaq = [
    {
      q: `How many guests can ${y.name} take?`,
      a: `${y.name} takes up to ${capacity ?? "a small group of guests"}${y.cabinsLabel ? ` in ${y.cabinsLabel} cabins` : ""}${spec["Cabin layout"] ? `: ${spec["Cabin layout"].charAt(0).toLowerCase()}${spec["Cabin layout"].slice(1)}` : ""}.`,
    },
    {
      q: `How much does ${y.name} cost per week?`,
      a: price?.from
        ? `Weekly prices for ${y.name} start at ${euro(price.from)} for the whole ${selfSail ? "yacht" : "boat with crew"}${peak ? `, rising to ${euro(high!)} in ${peak}` : ""}. ${extraFor(terms, selfSail)}`
        : `We do not publish a price for ${y.name} yet. Send us your dates and we reply with the exact weekly price within 24 hours.`,
    },
    {
      q: `Where does ${y.name} start its cruises?`,
      a: `${y.name} is based in ${where}, ${countryName(y.country)}.${routeNames.length ? ` From there it can sail routes such as ${routeNames.join(" and ")}, or a route you plan with ${selfSail ? "your skipper" : "the captain"}.` : ""}`,
    },
    ...(turkeyOnly ? [{ q: turkeyOnlyText.en.q(y.name), a: turkeyOnlyText.en.a(y.name, turkeyOnly) }] : []),
    {
      q: `Can I book a single cabin on ${y.name}, or only the whole boat?`,
      a:
        y.slug === "boreas"
          ? "Both. You can charter the whole boat for your group, and on set dates Boreas also sails weekly cabin cruises where you book a single cabin."
          : selfSail
            ? `${y.name} is chartered as a whole yacht, either bareboat or with a skipper you add on request.`
            : `${y.name} is chartered as a whole boat for your group only, with its own crew. There are no shared cabins on this boat.`,
    },
  ];

  const facts = [
    { icon: Ship, label: "Type", value: y.type },
    { icon: BedDouble, label: "Cabins", value: y.cabinsLabel },
    y.guests && { icon: Users, label: "Guests", value: String(y.guests) },
    y.lengthM && { icon: Ruler, label: "Length", value: `${y.lengthM} m` },
    { icon: Anchor, label: "Home port", value: `${where}, ${countryName(y.country)}` },
    turkeyOnly && { icon: Map, label: turkeyOnlyText.en.label, value: turkeyOnlyText.en.value },
  ].filter(Boolean) as { icon: typeof Ship; label: string; value: string }[];

  const crew = crewCount(spec["Crew"]);
  const bt = boatPageText("en");
  const tabs = [
    { id: "overview", label: bt.tabs.overview },
    { id: "prices", label: bt.tabs.prices },
    { id: "included", label: bt.tabs.included },
    photos.length > 1 && { id: "photos", label: bt.tabs.photos },
    { id: "cabins", label: bt.tabs.cabins },
    specs.length > 0 && { id: "specs", label: bt.tabs.specs },
    { id: "faq", label: bt.tabs.faq },
  ].filter((x): x is { id: string; label: string } => Boolean(x));

  const guestReviews = reviewsFor(y.slug);
  const feedback = boatFeedbackFor(y.slug);
  const focus = getFocus(y.slug);
  const built = spec["Built / Refit"]?.match(/Built (\d{4})/)?.[1];
  const props = [
    y.lengthM && { name: "Length", value: y.lengthM, unitCode: "MTR" },
    y.cabins && { name: "Cabins", value: y.cabins },
    y.guests && { name: "Guests", value: y.guests },
    built && { name: "Year built", value: Number(built) },
    { name: "Home port", value: `${where}, ${countryName(y.country)}` },
  ].filter(Boolean);
  // Google's product snippets need an offer or a review; a boat with neither is described as a charter Service instead,
  // so it does not show up as an invalid Product in Search Console.
  const asProduct = Boolean(price?.from || guestReviews.length);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": asProduct ? "Product" : "Service",
    name: `${y.name} ${y.type}`,
    ...(focus?.alt.length ? { alternateName: focus.alt.map((a) => `${a} ${y.type}`) } : {}),
    ...(asProduct
      ? { category: `${y.type} charter`, additionalProperty: props.map((p) => ({ "@type": "PropertyValue", ...(p as object) })) }
      : { serviceType: `${y.type} charter`, areaServed: `${where}, ${countryName(y.country)}`, provider: { "@type": "Organization", name: site.name, url: site.url } }),
    description: getDescription(y.slug)?.replace(/\s*\n+\s*/g, " ") ?? y.summary ?? `${y.type} for private blue cruise charter in ${where}.`,
    // The same ebluecruise.com image URLs as the page and the image sitemap, so Google ties the photos to this page.
    image: photos.map(pageImageUrl),
    ...(asProduct ? { brand: { "@type": "Organization", name: site.name } } : {}),
    url: site.url + yachtHref(y),
    // Guest reviews shown in full on this page; no ratings, as the guests did not give a score.
    ...(guestReviews.length
      ? { review: guestReviews.map((r) => ({ "@type": "Review", author: { "@type": "Person", name: r.name }, reviewBody: r.text })) }
      : {}),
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
            ...(price.year ? { priceValidUntil: `${price.year}-12-31` } : {}),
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
    <GalleryProvider images={photos} alt={alts}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FaqJsonLd faq={boatFaq} />
      <section className="bg-gradient-to-b from-sea-900 to-sea-700 text-white">
        {/* Phones: photo straight under the breadcrumbs, then name, price and facts (the bottom bar holds the buttons). */}
        <div className="mx-auto flex max-w-6xl flex-col px-4 pb-8 pt-5 lg:pb-10 lg:pt-8">
          <Breadcrumbs items={[{ label: "All Boats", href: "/all-boats" }, { label: cat.label, href: cat.path }, { label: y.name, href: yachtHref(y) }]} />
          <div className="order-3 mt-5 flex flex-wrap items-end justify-between gap-4 lg:order-none lg:mt-4">
            <div>
              {isPick(y.slug) && (
                <Link href="/#picks-title" className="mb-2 inline-block rounded-full bg-sun-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sea-950 hover:bg-sun-500">
                  Our {PICKS_YEAR} pick
                </Link>
              )}
              <p className="text-sm font-semibold uppercase tracking-wider text-sun-400">{y.type} · {where}, {countryName(y.country)}</p>
              <h1 className="mt-1 font-display text-4xl font-bold sm:text-5xl">{y.name} {typeWord(y)}</h1>
              <BoatChips y={y} crew={crew} />
              {priceFrom && (
                <PricesLink className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold hover:bg-white/25">
                  From <Money eur={price!.from!} /> / {price!.unit} <span className="font-semibold text-sun-400">· See all prices</span>
                </PricesLink>
              )}
              {/* Company rating on Google (Mirya Yachting runs eBlueCruise). Shown as a link only: no rating schema, it is not this boat's score. */}
              <a href={GOOGLE_URL} target="_blank" rel="nofollow noopener noreferrer" className="mt-3 flex items-center gap-1.5 text-sm text-white/85 hover:text-white">
                <Star size={15} className="fill-sun-400 text-sun-400" aria-hidden="true" />
                <span><b className="text-white">{GOOGLE_RATING.score}</b> on Google · {GOOGLE_RATING.count} guest reviews of our company</span>
              </a>
              {isOwnFleet(y.slug) && (
                <a href="#prices" className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-white hover:underline">
                  <CheckCircle2 size={15} className="text-sun-400" aria-hidden="true" /> Best rate guarantee: we run this boat ourselves
                </a>
              )}
            </div>
            <div className="hidden flex-wrap gap-2 lg:flex">
              <Link href={quote} className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Check Availability</Link>
              <a href={wa} rel="nofollow noopener noreferrer" className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-bold text-white"><MessageCircle size={18} /> WhatsApp</a>
            </div>
          </div>

          <div className="order-2 -mt-2 lg:order-none lg:mt-0">
            <GalleryHero />
          </div>
        </div>
      </section>
      <SectionTabs items={tabs} label={bt.sectionsNav} />
      <TrustBar licence />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_360px]">
        <div className="space-y-10">
          <section id="overview" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">At a glance</h2>
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="rounded-xl border border-sea-100 bg-white p-4">
                  <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500"><f.icon size={16} className="text-sea-500" /> {f.label}</dt>
                  <dd className="mt-1 text-lg font-bold text-sea-900">{f.value}</dd>
                </div>
              ))}
            </dl>
            <TurkeyOnlyNote slug={y.slug} name={y.name} className="mt-4 p-4 text-sm" />
            <div className="prose-ebc mt-6">
              {toParagraphs(getDescription(y.slug) ?? y.summary ?? "").map((p) => <p key={p}>{p}</p>)}
              {greekClearedLine(y.slug, y.name) && <p>{greekClearedLine(y.slug, y.name)}</p>}
              {y.country === "turkey" && terms.apa && y.category !== "bareboat" && y.category !== "catamaran" && (
                <p>
                  Weighing {y.name} against other top boats by port, crew and weekly price? See{" "}
                  <Link href="/yacht-charter-turkey">{yachtTurkeyAnchor(y.slug)}</Link>.
                </p>
              )}
            </div>
            {caribbeanWinterBoats.has(y.slug) && (
              <Link href={CARIBBEAN_HREF} className="mt-5 flex items-center justify-between gap-4 rounded-xl bg-sea-900 p-5 text-white hover:bg-sea-700">
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-cream-100">Winter Hot Spot · {caribbean.seasonShort}</span>
                  <span className="mt-1 block font-display text-xl font-bold">In winter {y.name} charters in the Caribbean</span>
                  <span className="mt-1 block text-sm text-white/80">Weekly winter rates, islands and season guide</span>
                </span>
                <span className="shrink-0 font-bold text-sun-400">See Caribbean charter →</span>
              </Link>
            )}
          </section>

          <BestForSection y={y} />

          <section id="prices" data-price-box className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">{y.name} {price?.year ? `${price.year} ` : ""}prices</h2>
            {pricedRows.length > 0 ? (
              <div className="mt-5 overflow-hidden rounded-2xl border border-sea-100 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-sea-900 text-white">
                    <tr><th className="p-3">Period</th><th className="p-3 text-right">Weekly price</th><th className="p-3">Currency</th></tr>
                  </thead>
                  <tbody>
                    {price!.rows.map((r) => (
                      <tr key={r.label} className="border-b border-sea-100 last:border-0">
                        <td className="p-3 text-slate-700">{r.label}</td>
                        <td className="p-3 text-right font-bold text-sea-900">{r.price ? <Money eur={r.price} /> : <span className="font-semibold text-slate-500">On request</span>}</td>
                        <td className="p-3 text-slate-600"><CurrencyCode /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : price?.from ? (
              <p className="mt-4 text-lg text-slate-700">From <strong><Money eur={price.from} /></strong> per week for the whole {selfSail ? "yacht" : "boat with crew"}.</p>
            ) : (
              <p className="mt-4 text-slate-700">Prices for {y.name} are on request. Send us your dates and we reply with the exact weekly price within 24 hours.</p>
            )}
            <GreekSurcharge price={price} className="mt-4 p-4 text-sm" />
            <KekovaSurcharge price={price} className="mt-4 p-4 text-sm" />
            {price && (price.from || pricedRows.length > 0) && (
              <p className="mt-3 text-sm text-slate-600">
                Prices are per week for the whole {selfSail ? "yacht" : "boat"}, in euros.{price.note ? ` ${price.note}` : ""} The final rate depends on your dates and is confirmed in your offer.<FxNote />
              </p>
            )}
            {isOwnFleet(y.slug) && (
              <p className="mt-3 rounded-xl border border-sun-400 bg-cream-50 p-4 text-sm text-slate-700">
                <b className="text-sea-900">Best rate guarantee.</b> {y.name} is one of the gulets we operate ourselves, so you book
                directly with the operator at the owner’s own price. It is the lowest rate you will find for this boat.
              </p>
            )}
            <Link href={quote} className="mt-4 inline-block rounded-full bg-sun-400 px-6 py-2.5 font-bold uppercase text-sea-950 hover:bg-sun-500 lg:hidden">Check availability</Link>
          </section>

          <section id="included" className="scroll-mt-32 rounded-2xl bg-cream-100 p-6">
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

          <GalleryGrid />

          {focus?.sections.map((sec) => (
            <section key={sec.h}>
              <h2 className="font-display text-3xl font-bold text-sea-900">{sec.h}</h2>
              <div className="prose-ebc mt-4 space-y-4">
                {sec.p.map((t) => <p key={t}><InlineLinks text={t} className="font-semibold text-sea-700 underline" /></p>)}
              </div>
            </section>
          ))}

          <section id="cabins" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">Cabin layout</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                y.cabinsLabel && { k: "Cabins", v: y.cabinsLabel },
                capacity && { k: "Guests", v: spec["Guest capacity"] ?? capacity },
                spec["Cabin layout"] && { k: "Cabin types", v: spec["Cabin layout"] },
                ensuite && { k: "Bathrooms", v: "Each cabin has its own bathroom" },
              ]
                .filter((x): x is { k: string; v: string } => Boolean(x))
                .map((x) => (
                  <li key={x.k} className="rounded-xl border border-sea-100 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{x.k}</p>
                    <p className="mt-1 font-semibold text-sea-900">{x.v}</p>
                  </li>
                ))}
            </ul>
          </section>


          {specs.length > 0 && (
            <section id="specs" className="scroll-mt-32">
              <h2 className="font-display text-3xl font-bold text-sea-900">Technical specifications</h2>
              <dl className="mt-5 divide-y divide-sea-100 overflow-hidden rounded-2xl border border-sea-100 bg-white">
                {specs.filter(([label]) => label !== "Cabin layout" && label !== "Guest capacity").map(([label, value]) => (
                  <div key={label} className="grid gap-1 px-5 py-3 sm:grid-cols-[200px_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold uppercase tracking-wider text-slate-500">{label}</dt>
                    <dd className="text-slate-800">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}



          <ExploreLinks title={`Plan your charter on ${y.name}`} items={boatLinks(y)} />

          <NewsletterBox source={`yacht-${y.slug}`} />

          {routes.length > 0 && (
            <section>
              <h2 className="font-display text-3xl font-bold text-sea-900">Routes from {where}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {routes.map((r) => (
                  <li key={r.slug}>
                    <Link href={routeHref(r)} className="block rounded-xl border border-sea-100 bg-white p-4 font-semibold text-sea-700 hover:shadow">
                      {r.name}{r.roundTrip && !/round trip|and back/i.test(r.name) ? " round trip" : ""}
                      <span className="block text-xs font-normal text-slate-500">{r.nights} nights · {r.roundTrip ? "Round trip" : "One way"}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-slate-700">
                Routes, boats and prices for every start from {where}:{" "}
                <Link href={`/itineraries/${y.country}/${y.port}`} className="font-semibold text-sea-700 underline">{hubAnchor(y.slug, where)}</Link>.
              </p>
            </section>
          )}

          {/* Passed on by the boat, not from our own guests: labelled as such and left out of the review schema. */}
          {feedback && (
            <section>
              <h2 className="font-display text-3xl font-bold text-sea-900">What guests said about {y.name}</h2>
              <p className="mt-2 text-sm text-slate-600">
                Guest feedback shared by the boat, {feedback.year}. Not reviews from our own bookings.
              </p>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {feedback.quotes.map((q) => (
                  <li key={q.text} className="rounded-2xl border border-sea-100 bg-white p-5">
                    <blockquote className="text-slate-700">“{q.text}”</blockquote>
                    <p className="mt-3 text-sm text-slate-500">Guest on {y.name}, {q.date}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {guestReviews.length > 0 ? (
            <section>
              <h2 className="font-display text-3xl font-bold text-sea-900">Guest reviews</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {guestReviews.map((r) => (
                  <li key={r.text} className="rounded-2xl border border-sea-100 bg-white p-5">
                    <p className="text-slate-700">“{r.text}”</p>
                    <p className="mt-3 font-bold text-sea-900">{r.name}</p>
                    {r.from && <p className="text-sm text-slate-500">{r.from}</p>}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-slate-700">
                More guest reviews are on our <Link href="/testimonials" className="font-semibold text-sea-700 underline">testimonials</Link> page. Sailed on {y.name}?{" "}
                <Link href="/reviews/new" className="font-semibold text-sea-700 underline">Leave a review</Link>.
              </p>
            </section>
          ) : (
            // No review of this boat yet: point to the company's Google reviews instead of repeating other boats' quotes.
            <aside className="rounded-2xl border border-sea-100 bg-cream-50 p-5">
              <a href={GOOGLE_URL} target="_blank" rel="nofollow noopener noreferrer" className="flex items-center gap-3 hover:underline">
                <span className="font-display text-3xl font-bold text-sea-900">{GOOGLE_RATING.score}</span>
                <span className="flex text-sun-400" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={16} className="fill-current" />)}
                </span>
                <span className="text-sm text-slate-600">{GOOGLE_RATING.count} reviews on Google</span>
              </a>
              <p className="mt-3 text-sm text-slate-700">
                Reviews of Mirya Yachting, the company behind eBlueCruise. Guest stories from other boats are on our{" "}
                <Link href="/testimonials" className="font-semibold text-sea-700 underline">testimonials</Link> page. Sailed on {y.name}?{" "}
                <Link href="/reviews/new" className="font-semibold text-sea-700 underline">Leave a review</Link>.
              </p>
            </aside>
          )}

          <section id="faq" className="scroll-mt-32">
            <h2 className="font-display text-3xl font-bold text-sea-900">FAQ</h2>
            <div className="mt-5 space-y-3">
              {boatFaq.map((f) => (
                <details key={f.q} className="rounded-xl border border-sea-100 bg-cream-50 p-4">
                  <summary className="cursor-pointer font-bold text-sea-900">{f.q}</summary>
                  <p className="mt-2 text-slate-700">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {similar.length > 0 && (
            <section>
              <h2 className="font-display text-3xl font-bold text-sea-900">Similar yachts</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{similar.map((o, i) => <YachtCard key={o.slug} yacht={o} index={i} />)}</div>
            </section>
          )}
        </div>
        {/* Desktop: one sticky card with price, terms and Barış's direct contact. Phones keep the full broker card at the end. */}
        <aside className="space-y-6 lg:sticky lg:top-32 lg:max-h-[calc(100vh-9rem)] lg:self-start lg:overflow-y-auto lg:[scrollbar-width:thin]">
          <PriceBox price={price} quote={quote} name={y.name} terms={terms} className="hidden lg:block" footer={<BrokerRow wa={wa} />} />
          <div className="lg:hidden"><BrokerCard /></div>
        </aside>
      </div>
    </GalleryProvider>
  );
}
