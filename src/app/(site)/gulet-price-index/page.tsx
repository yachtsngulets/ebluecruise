import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { BrokerCard } from "@/components/BrokerCard";
import { cabinCruises, cabinHref } from "@/lib/cabin-cruises";
import { portName, yachts, type Yacht } from "@/lib/content";
import { euro, getPrice } from "@/lib/prices";
import { site } from "@/lib/site";

/** Update this date whenever 2027 price lists are added or changed. */
const UPDATED = "2026-12-14";
const YEAR = 2027;

export const metadata: Metadata = {
  title: { absolute: `Gulet Price Index ${YEAR}: First Look at Turkey Gulet and Cabin Cruise Prices | eBlueCruise` },
  description: `Median ${YEAR} weekly prices for private gulets in Turkey, by season, length and port, plus ${YEAR} cabin cruise prices per person. Built from confirmed ${YEAR} price lists only.`,
  alternates: { canonical: "/gulet-price-index" },
};

const median = (a: number[]) => {
  const s = a.toSorted((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
};
const pct = (high: number, low: number) => Math.round((high / low - 1) * 100);

type Row = { y: Yacht; low: number; high: number };

/** Gulets in Turkey with a confirmed price list for YEAR, as weekly prices. */
function rows(): Row[] {
  return yachts
    .filter((y) => y.country === "turkey" && y.type === "Gulet")
    .map((y) => {
      const p = getPrice(y.slug);
      if (p?.year !== YEAR) return null;
      const all = p.rows.map((r) => r.price).filter((x): x is number => !!x);
      return all.length ? { y, low: Math.min(...all), high: Math.max(...all) } : null;
    })
    .filter((r) => r !== null);
}

function summary(r: Row[]) {
  const withGuests = r.filter((x) => x.y.guests);
  return {
    count: r.length,
    low: median(r.map((x) => x.low)),
    high: median(r.map((x) => x.high)),
    ppLow: Math.round(median(withGuests.map((x) => x.low / x.y.guests!))),
    ppHigh: Math.round(median(withGuests.map((x) => x.high / x.y.guests!))),
  };
}

const cabinRows = cabinCruises.map((c) => {
  const dbl = c.departures.map((d) => d.dbl);
  return { c, min: Math.min(...dbl), max: Math.max(...dbl) };
});

export default function GuletPriceIndexPage() {
  const all = rows();
  const t = summary(all);
  const lengths = [
    { label: "Under 30 m", r: all.filter((x) => x.y.lengthM !== null && x.y.lengthM < 30) },
    { label: "30 m and over", r: all.filter((x) => x.y.lengthM !== null && x.y.lengthM >= 30) },
  ].map((g) => ({ label: g.label, ...summary(g.r) }));
  const ports = [...new Set(all.map((x) => x.y.port))]
    .map((port) => ({ port, ...summary(all.filter((x) => x.y.port === port)) }))
    .filter((p) => p.count >= 5)
    .toSorted((a, b) => b.count - a.count);
  const [short, long] = lengths;
  const tr = cabinRows.filter((x) => x.c.region === "Turkey");
  const gr = cabinRows.filter((x) => x.c.region === "Greece");
  const trWeek = tr.filter((x) => x.c.nights >= 6);
  const updated = new Date(`${UPDATED}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  const dataset = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: `Gulet Price Index ${YEAR}`,
    description: `Median ${YEAR} weekly prices of ${t.count} private gulets in Turkey by season, length and port, and per person prices of ${cabinRows.length} cabin cruises in Turkey and Greece, from confirmed ${YEAR} price lists.`,
    url: `${site.url}/gulet-price-index`,
    creator: { "@type": "Organization", name: "eBlueCruise", url: site.url },
    dateModified: UPDATED,
    temporalCoverage: String(YEAR),
    spatialCoverage: ["Turkey", "Greece"],
    isAccessibleForFree: true,
  };

  const th = "border-b border-sea-100 px-3 py-2 text-left font-semibold text-sea-900";
  const td = "border-b border-sea-50 px-3 py-2";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dataset) }} />
      <PageHero title={`Gulet Price Index ${YEAR} (First Look)`} crumbs={[{ label: `Gulet Price Index ${YEAR}`, href: "/gulet-price-index" }]} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_300px]">
        <article className="prose-ebc max-w-3xl">
          <p className="text-sm text-slate-500">Last updated: {updated}</p>
          <p className="text-lg">
            Based on the {t.count} gulets with confirmed {YEAR} price lists, a week on a private gulet in Turkey costs a median {euro(t.low)} in
            low season and {euro(t.high)} in high season, for the whole boat with crew. On a full boat that is about {euro(t.ppLow)} to{" "}
            {euro(t.ppHigh)} per person a week.
          </p>

          <h2>Key findings</h2>
          <ul>
            <li>
              High season costs {pct(t.high, t.low)}% more than low season: the median week rises from {euro(t.low)} to {euro(t.high)}. The boats with the largest drop are on our{" "}
              <Link href="/low-season-gulet-cruises">low season gulet cruises</Link> page.
            </li>
            {short.count > 0 && long.count > 0 && (
              <li>
                Gulets of 30 m and over cost {pct(long.low, short.low)}% more in low season than shorter gulets ({euro(long.low)} against{" "}
                {euro(short.low)} a week), and {pct(long.high, short.high)}% more in high season.
              </li>
            )}
            {trWeek.length > 0 && gr.length > 0 && (
              <li>
                Cabin cruises in Turkey are full board, from {euro(Math.min(...trWeek.map((x) => x.min)))} per person for 6 nights. In Greece they are
                half board with two dinners, from {euro(Math.min(...gr.map((x) => x.min)))} per person for 7 nights.
              </li>
            )}
          </ul>

          <h2>Private gulet prices in Turkey, {YEAR}</h2>
          <p>Weekly price for the whole boat with crew. Median of {t.count} gulets.</p>
          <div className="not-prose overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr><th className={th}>Gulets</th><th className={th}>Low season</th><th className={th}>High season</th><th className={th}>Difference</th><th className={th}>Per person (low to high)</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>{t.count}</td><td className={td}>{euro(t.low)}</td><td className={td}>{euro(t.high)}</td>
                  <td className={td}>+{pct(t.high, t.low)}%</td><td className={td}>{euro(t.ppLow)} to {euro(t.ppHigh)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Prices by gulet length</h2>
          <div className="not-prose overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr><th className={th}>Length</th><th className={th}>Gulets</th><th className={th}>Low season</th><th className={th}>High season</th><th className={th}>Per person (low to high)</th></tr>
              </thead>
              <tbody>
                {lengths.filter((g) => g.count > 0).map((g) => (
                  <tr key={g.label}>
                    <td className={td}>{g.label}</td><td className={td}>{g.count}</td><td className={td}>{euro(g.low)}</td>
                    <td className={td}>{euro(g.high)}</td><td className={td}>{euro(g.ppLow)} to {euro(g.ppHigh)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {ports.length > 0 && (
            <>
              <h2>Prices by departure port</h2>
              <p>Only ports with at least 5 gulets on confirmed {YEAR} lists are shown.</p>
              <div className="not-prose overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr><th className={th}>Port</th><th className={th}>Gulets</th><th className={th}>Low season</th><th className={th}>High season</th><th className={th}>Per person (low to high)</th></tr>
                  </thead>
                  <tbody>
                    {ports.map((p) => (
                      <tr key={p.port}>
                        <td className={td}><Link href={`/itineraries/turkey/${p.port}`} className="text-sea-700 underline">{portName(p.port)}</Link></td>
                        <td className={td}>{p.count}</td><td className={td}>{euro(p.low)}</td><td className={td}>{euro(p.high)}</td>
                        <td className={td}>{euro(p.ppLow)} to {euro(p.ppHigh)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          <h2>Cabin cruise prices {YEAR}</h2>
          <p>
            Price per person in a double cabin, from the cheapest to the dearest departure. Port charges are paid on top. See all routes on
            our <Link href="/cabin-charter">cabin charter</Link> page.
          </p>
          <div className="not-prose overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr><th className={th}>Cruise</th><th className={th}>Nights</th><th className={th}>Board</th><th className={th}>Per person</th><th className={th}>Port charge</th></tr>
              </thead>
              <tbody>
                {cabinRows.map(({ c, min, max }) => (
                  <tr key={c.slug}>
                    <td className={td}><Link href={cabinHref(c)} className="text-sea-700 underline">{c.title}</Link></td>
                    <td className={td}>{c.nights}</td><td className={td}>{c.board}</td>
                    <td className={td}>{min === max ? euro(min) : `${euro(min)} to ${euro(max)}`}</td><td className={td}>{euro(c.portCharge)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Methodology</h2>
          <ul>
            <li>
              First look: this index covers only gulets with confirmed {YEAR} price lists. It is updated as more lists arrive.
            </li>
            <li>Source: the published price lists of the gulets sold on eBlueCruise. Day rates are converted to weekly prices (×7).</li>
            <li>
              Low season is the lowest weekly period price, high season the highest (usually July and August). We use medians, not averages, so one
              very large yacht does not skew the result.
            </li>
            <li>Per person is the weekly price divided by the maximum number of guests (a full boat). Boats without a guest count are left out of per person figures.</li>
            <li>Prices exclude APA, drinks and extras unless stated.</li>
          </ul>
          <p>
            To compare individual boats, photos and weekly prices, see our <Link href="/gulet-charter">gulet charter</Link> page.
          </p>
        </article>
        <aside className="space-y-6">
          <BrokerCard />
        </aside>
      </div>
    </>
  );
}
