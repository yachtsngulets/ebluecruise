import { QuestionAnswers } from "@/components/QuestionAnswers";
import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { InlineLinks } from "@/components/InlineLinks";
import { SidebarSearch } from "@/components/SidebarSearch";
import { TrustBar } from "@/components/TrustBar";
import { YachtCard } from "@/components/YachtCard";
import placeMaps from "@/content/place-maps.json";
import { bayHref, bayHub, bayRoutes, bays, baysForGuide, type Bay, type BayImage } from "@/lib/bays";
import { guideAnchor, TRAVEL_PORTS } from "@/lib/internal-links";
import { countryName, getPlace, placeHref, portName, routeHref, yachtsNear } from "@/lib/content";
import { site } from "@/lib/site";

const sec = "mt-12 mb-4 font-display text-2xl font-bold text-sea-900";

/** One contextual link to the Turkey guide, with the anchor rotating across the bay pages. */
const TURKEY_LINKS = [
  "For more bays, routes and seasons, see our guide to a [blue cruise in Turkey](/places-to-visit/turkey).",
  "Our [Turkey blue cruise guide](/places-to-visit/turkey) covers the rest of the coast, from Bodrum to Kaş.",
  "Read more about [sailing the Turkish coast by gulet](/places-to-visit/turkey), with the main regions and seasons.",
  "See the [Turkey destination guide](/places-to-visit/turkey) for the other regions you can combine on the same cruise.",
];
const turkeyLink = (bay: Bay) => TURKEY_LINKS[Math.max(0, bays.filter((b) => b.country === "turkey").indexOf(bay)) % TURKEY_LINKS.length];

function Figure({ im, first }: { im: BayImage; first?: boolean }) {
  return (
    <figure>
      <Image
        src={im.src}
        alt={im.alt}
        width={im.width}
        height={im.height}
        priority={first}
        sizes="(min-width: 1024px) 720px, 100vw"
        className="h-auto w-full rounded-2xl"
      />
      <figcaption className="mt-2 text-xs text-slate-500">
        Photo: {im.author},{" "}
        <a href={im.licenseUrl} target="_blank" rel="nofollow noopener noreferrer license" className="underline">{im.license}</a>, via{" "}
        <a href={im.source} target="_blank" rel="nofollow noopener noreferrer" className="underline">Wikimedia Commons</a>
      </figcaption>
    </figure>
  );
}

export function BayPage({ bay }: { bay: Bay }) {
  const country = bay.country;
  const hub = bayHub(bay);
  const guide = getPlace(country, bay.guide);
  const list = bayRoutes(bay);
  const mapVersion = (placeMaps as Record<string, string>)[bay.slug];
  const mapSrc = `/maps/place-${bay.slug}.svg?v=${mapVersion}`;
  const boats = yachtsNear(country, bay.port === "gocek" ? "fethiye" : bay.port, 6).slice(0, 3);
  const last = bay.sections.length - 1;
  const description = bay.intro.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

  const ld = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: bay.name,
    description,
    url: site.url + bayHref(bay),
    geo: { "@type": "GeoCoordinates", latitude: bay.lat, longitude: bay.lng },
    ...(bay.images?.length
      ? {
          image: bay.images.map((im) => ({
            "@type": "ImageObject",
            contentUrl: site.url + im.src,
            url: site.url + im.src,
            caption: im.alt,
            width: im.width,
            height: im.height,
            creator: { "@type": "Person", name: im.author },
            creditText: `${im.author} / Wikimedia Commons, ${im.license}`,
            license: im.licenseUrl,
            acquireLicensePage: im.source,
          })),
        }
      : {}),
    containedInPlace: guide
      ? { "@type": "Place", name: guide.name, url: site.url + placeHref(guide), containedInPlace: { "@type": "Country", name: countryName(country) } }
      : { "@type": "Country", name: countryName(country) },
  };

  const Section = ({ s }: { s: { h: string; text: string } }) => (
    <>
      <h2 className={sec}>{s.h}</h2>
      <div className="prose-ebc">
        {s.text.split("\n\n").map((para, i) => (
          <p key={i}>
            <InlineLinks text={para} />
          </p>
        ))}
      </div>
    </>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="bg-gradient-to-br from-sea-950 via-sea-900 to-sea-700 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10">
          <Breadcrumbs
            items={[
              { label: "Places to Visit", href: "/places-to-visit" },
              { label: countryName(country), href: `/places-to-visit/${country}` },
              { label: bay.name, href: bayHref(bay) },
            ]}
          />
          <div className={`mt-6 grid gap-8 ${mapVersion ? "lg:grid-cols-[1fr_440px]" : "lg:grid-cols-[1fr_340px]"} lg:items-end`}>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-sun-400">Bays and islands · {countryName(country)}</p>
              <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">{bay.h1}</h1>
              <p className="mt-4 max-w-2xl text-lg text-white/85">
                <InlineLinks text={bay.intro} className="font-semibold text-sun-400 underline" />
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {mapVersion && (
                <a href={mapSrc} target="_blank" className="mb-2 block overflow-hidden rounded-2xl border-4 border-white/15 shadow-2xl" title={`Open the map of ${bay.name}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mapSrc} alt={`Map showing where ${bay.name} is`} width={720} height={540} className="block h-auto w-full" />
                </a>
              )}
              <Link href={`/get-a-quote?interest=${encodeURIComponent(`Blue cruise to ${bay.name}`)}`} className="rounded-full bg-sun-400 py-3 text-center font-bold uppercase text-sea-950 hover:bg-sun-500">
                Plan My Cruise
              </Link>
              <Link href={hub.href} className="rounded-full border-2 border-white py-3 text-center font-bold uppercase hover:bg-white hover:text-sea-900">
                {hub.label}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_340px]">
        <article>
          {bay.images?.[0] && <Figure im={bay.images[0]} first />}
          {bay.sections.slice(0, last).map((s, i) => (
            <div key={s.h}>
              <Section s={s} />
              {i === 2 && bay.images?.[1] && <div className="mt-6"><Figure im={bay.images[1]} /></div>}
            </div>
          ))}
          <QuestionAnswers items={bay.questions} />
          <h2 className={sec}>Blue cruise routes that stop here</h2>
          {list.length > 0 ? (
            <div className="prose-ebc">
              <p>
                {list.length === 1 ? `This route on our site includes ${bay.name}` : `These ${list.length} routes on our site include ${bay.name}`} in the day-by-day programme. Your captain can
                adjust the order of the stops to suit the weather and your group.
              </p>
              <ul>
                {list.map((r) => (
                  <li key={r.slug}>
                    <Link href={routeHref(r)}>{r.name}</Link> ({r.nights} nights, {r.roundTrip ? "round trip" : `one way to ${r.endPort}`})
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-slate-700">
              None of our set routes includes {bay.name} yet, but your captain can add it to a private charter. See the <Link href={hub.href} className="font-semibold text-sea-700 underline">{hub.label.replace(/^(Blue|Gulet)/, (m) => m.toLowerCase())}</Link> page for routes nearby.
            </p>
          )}
          <p className="mt-6 text-slate-700">
            <InlineLinks text={turkeyLink(bay)} className="font-semibold text-sea-700 underline" />
          </p>
          {["bodrum", "marmaris", "gocek", "fethiye"].includes(bay.port) && (
            <p className="mt-4 text-slate-700">
              {bay.name} is an easy stop on a{" "}
              <Link href={`/itineraries/turkey/${bay.port}`} className="font-semibold text-sea-700 underline">blue voyage from {portName(bay.port)}</Link>.
            </p>
          )}
          {guide && TRAVEL_PORTS.includes(guide.slug) && !JSON.stringify(bay).includes(`](${placeHref(guide)})`) && (() => {
            const a = guideAnchor(guide.name, baysForGuide(guide.slug).findIndex((b) => b.slug === bay.slug));
            return (
              <p className="mt-4 text-slate-700">
                {a.pre}<Link href={placeHref(guide)} className="font-semibold text-sea-700 underline">{a.text}</Link>{a.post}
              </p>
            );
          })()}
          {bay.port === "gocek" && (
            <p className="mt-4 text-slate-700">Marina entry in Göcek is extra on many boats, so check your offer if your cruise starts or ends there.</p>
          )}
          <Section s={bay.sections[last]} />
        </article>
        <aside className="space-y-6">
          <SidebarSearch country={country} port={bay.port} />
          <div className="space-y-6 lg:sticky lg:top-24">
            <BrokerCard />
            <Link href={hub.href} className="block rounded-xl border border-sea-100 bg-white p-5 font-semibold text-sea-700 hover:shadow">
              {hub.label} →
            </Link>
            {guide && (
              <Link href={placeHref(guide)} className="block rounded-xl border border-sea-100 bg-white p-5 font-semibold text-sea-700 hover:shadow">
                {guide.name} travel guide →
              </Link>
            )}
          </div>
        </aside>
      </div>

      {boats.length > 0 && (
        <section id="yachts" className="scroll-mt-20 bg-cream-100 py-14">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl font-bold text-sea-900">Boats to visit {bay.name}</h2>
            <p className="mt-2 max-w-2xl text-slate-600">Weekly prices are for the whole boat with crew. Ask for this week&apos;s availability.</p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">{boats.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
