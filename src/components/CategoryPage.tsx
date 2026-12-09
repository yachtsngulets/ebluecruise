import { euro, getPrice } from "@/lib/prices";
import { portHubs } from "@/lib/port-hubs";
import { PinImage } from "@/components/PinImage";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";
import { TrustBar } from "@/components/TrustBar";
import { YachtCard } from "@/components/YachtCard";
import { CollectionStrip } from "@/components/CollectionStrip";
import { boatCategories, getCategory } from "@/lib/categories";
import { countryName, yachts } from "@/lib/content";
import type { Metadata } from "next";

export function categoryMetadata(slug: string): Metadata {
  const c = getCategory(slug)!;
  return { title: { absolute: `${c.seoTitle} | eBlueCruise` }, description: c.seoDescription, alternates: { canonical: c.path } };
}

/** Long country lists get a second newsletter and broker block after this many boats. */
const SPLIT_AT = 18;

export function CategoryPage({ slug }: { slug: string }) {
  const c = getCategory(slug)!;
  const list = yachts.filter((y) => y.category === slug); // already sorted most luxurious first
  const byCountry = ["turkey", "greece", "croatia"].map((k) => ({ k, items: list.filter((y) => y.country === k) })).filter((g) => g.items.length);
  return (
    <>
      <PageHero title={c.h1} subtitle={c.intro} crumbs={[{ label: "All Boats", href: "/all-boats" }, { label: c.label, href: c.path }]} />
      <TrustBar />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Boat types" className="flex flex-wrap gap-2">
          {boatCategories.map((o) => (
            <Link
              key={o.slug}
              href={o.path}
              className={`rounded-full px-4 py-2 text-sm font-bold ${o.slug === slug ? "bg-sea-900 text-white" : "bg-white text-sea-900 hover:bg-sea-100"}`}
            >
              {o.label} <span className="opacity-60">({yachts.filter((y) => y.category === o.slug).length})</span>
            </Link>
          ))}
        </nav>
        <CollectionStrip />

        {byCountry.length > 1 && (
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-slate-600">Jump to:</span>
            {byCountry.map((g) => (
              <a key={g.k} href={`#${g.k}`} className="rounded-full border border-sea-500 px-4 py-1.5 font-bold text-sea-700 hover:bg-sea-500 hover:text-white">
                {countryName(g.k)} ({g.items.length})
              </a>
            ))}
          </div>
        )}

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.points.map((p) => (
            <li key={p} className="flex gap-2 rounded-xl border border-sea-100 bg-white p-4 text-sm text-slate-700">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sea-500" /> {p}
            </li>
          ))}
        </ul>

        {byCountry.map((g, gi) => (
          <section key={g.k} id={g.k} className="mt-12 scroll-mt-28">
            <h2 className="font-display text-3xl font-bold text-sea-900">
              {c.label} in {countryName(g.k)} <span className="text-lg font-normal text-slate-500">({g.items.length})</span>
            </h2>
            {slug === "gulet" && g.k === "turkey" && (
              <p className="mt-2 text-slate-700">
                Routes, boats and prices by departure port:{" "}
                {portHubs.map((h, i) => (
                  <span key={h.port}>
                    {i > 0 && ", "}
                    <Link href={`/itineraries/turkey/${h.port}`} className="font-semibold text-sea-700 underline">{h.name}</Link>
                  </span>
                ))}
                .
              </p>
            )}
            {(g.items.length > SPLIT_AT + 6 ? [g.items.slice(0, SPLIT_AT), g.items.slice(SPLIT_AT)] : [g.items]).map((part, pi) => (
              <div key={pi}>
                
                <div className={`${pi > 0 ? "mt-12" : "mt-5"} grid gap-6 sm:grid-cols-2 lg:grid-cols-3`}>
                  {part.map((y, i) => <YachtCard key={y.slug} yacht={y} index={i + pi * SPLIT_AT} />)}
                </div>
              </div>
            ))}
            {gi === 0 && byCountry.length > 1 && <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[1fr_360px]"><NewsletterBox source={`category-${slug}`} /><BrokerCard compact /></div>}
          </section>
        ))}

        {slug === "gulet" && <GuletSalesCopy />}

        {!list.length && (
          <div className="mt-10 rounded-2xl bg-sea-900 p-8 text-center text-white">
            <p className="font-display text-2xl font-bold">We are adding {c.label.toLowerCase()} to the site</p>
            <p className="mx-auto mt-2 max-w-xl text-white/80">
              We work with {c.label.toLowerCase()} in Turkey, Greece and Croatia. Send us your dates and group size and we will reply with the boats that are free.
            </p>
            <Link href={`/get-a-quote?interest=${encodeURIComponent(c.label)}`} className="mt-5 inline-block rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950">
              Ask for {c.label}
            </Link>
          </div>
        )}

        {byCountry.length <= 1 && (
          <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[1fr_360px]">
            <NewsletterBox source={`category-${slug}`} />
            <BrokerCard compact />
          </div>
        )}

        <PinImage id={`category-${slug}`} />
      </div>
    </>
  );
}

/** Weekly price range of the private gulets in Turkey, from the boat data. */
function turkishGuletPrices() {
  const rows = yachts
    .filter((y) => y.category === "gulet" && y.country === "turkey")
    .map((y) => ({ y, p: getPrice(y.slug) }))
    .filter((r) => r.p?.from);
  const lows = rows.map((r) => r.p!.from!).toSorted((a, b) => a - b);
  const big = rows.filter((r) => (r.y.lengthM ?? 0) >= 40).map((r) => r.p!.from!);
  return {
    count: rows.length,
    min: lows[0],
    max: Math.max(...rows.map((r) => Math.max(r.p!.from!, ...r.p!.rows.map((x) => x.price ?? 0)))),
    median: lows[Math.floor(lows.length / 2)],
    bigFrom: big.length ? Math.min(...big) : null,
  };
}

function GuletSalesCopy() {
  const t = turkishGuletPrices();
  return (
    <div className="prose-ebc mt-14 max-w-3xl">
      <h2>Private and luxury gulet charter</h2>
      <p>
        On a private gulet charter the whole boat is yours: the cabins, the decks and a crew of captain, cook and deckhands who look after the
        sailing, the meals and the cleaning. There are no other guests, and you plan the route with your captain, stopping in the bays you like
        for as long as you like. It is the classic way to enjoy <Link href="/">blue cruise holidays</Link> with family or friends, and split between the guests it is often the best value
        way to spend a week at sea.
      </p>
      <p>
        For a luxury gulet charter, look at the larger boats over 40 metres. They have more space on deck and room for more guests. In Turkey these boats start at around {t.bigFrom ? euro(t.bigFrom) : "the top of the range"} a week. Every boat
        page lists its cabins, guest numbers, equipment and weekly prices.
      </p>
      <h2>Turkish gulet charter prices</h2>
      <p>
        Across the {t.count} private gulets we list in Turkey, a week costs from {euro(t.min)} to {euro(t.max)} for the whole boat with crew. Half of
        them start at {euro(t.median)} a week or less. Prices rise from spring and autumn to July and August, and the size of the boat matters most.
        On most gulets in Turkey cruising fuel and port fees are included, while food and drinks are added as a package or paid on board.
      </p>
      <p>
        On a smaller budget, book a single cabin on a <Link href="/cabin-charter">cabin charter</Link>, or take a short private{" "}
        <Link href="/3-nights-charter">3 nights charter</Link> in spring or autumn.
      </p>
    </div>
  );
}
