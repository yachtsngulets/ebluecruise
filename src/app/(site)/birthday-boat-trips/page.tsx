import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { BirthdayQuoteForm } from "@/components/BirthdayQuoteForm";
import { Anchor, CalendarDays, Gift, Ship, Thermometer, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrokerCard } from "@/components/BrokerCard";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { NewsletterBox } from "@/components/NewsletterBox";
import { SidebarSearch } from "@/components/SidebarSearch";
import { TrustBar } from "@/components/TrustBar";
import { FxNote, Money } from "@/components/Money";
import { portName } from "@/lib/content";
import { euro } from "@/lib/prices";
import { LOW_SEASON_HREF } from "@/lib/low-season";
import { CARIBBEAN_HREF } from "@/lib/caribbean";
import { BIRTHDAY_HREF, birthdayRows, birthdayYear, type BirthdayBand, type BirthdayRow } from "@/lib/birthday";

const rows = birthdayRows();
const median = (a: number[]) => {
  const s = a.toSorted((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
};
const perPerson = rows.map((r) => r.perPerson).filter((x): x is number => !!x);
const medianPP = median(perPerson);
const cheapestPP = Math.min(...perPerson);
const Y = birthdayYear;

export const metadata: Metadata = {
  title: { absolute: `Birthday Boat Trips in Turkey: 30th, 40th & 50th on a Private Gulet | eBlueCruise` },
  description: `Celebrate a 30th, 40th or 50th birthday on a private gulet in Turkey. Boats picked for each milestone and group size, ${Y} weekly prices and the best months, from June ${Y} to September ${Y}.`,
  alternates: { canonical: BIRTHDAY_HREF },
};

// Every enquiry button on this page goes to the page's own form, so the office knows the request came from here.
const FORM = "#birthday-form";
// "card": form beside the hero text. "band": wide form panel overlapping the bottom of the hero.
const FORM_LAYOUT = "card" as "card" | "band";
const quote = (boat?: string) => (boat ? `${BIRTHDAY_HREF}?boat=${encodeURIComponent(boat)}${FORM}` : FORM);

const milestones: { band: BirthdayBand; age: string; title: string; text: string[] }[] = [
  {
    band: "30",
    age: "30th",
    title: "30th birthday: friends, water toys and a night out",
    text: [
      "A 30th on a gulet is usually a group of friends sharing a boat and a bill. What matters most is the toy list, the deck space and a route that mixes quiet coves by day with one or two evenings in a lively harbour.",
      "From Bodrum, a week can end in Bodrum town for a big night ashore, or include a crossing to Kos, a Greek island with a busy harbour front. Jet skis, wakeboards and a deck jacuzzi make the days, and splitting a whole boat between ten or twelve friends often costs less per person than a hotel week.",
    ],
  },
  {
    band: "40",
    age: "40th",
    title: "40th birthday: couples, friends and the kids",
    text: [
      "By forty, the guest list often mixes couples, old friends and their children. Look for boats with several double cabins of the same size, so nobody draws the short straw, plus triples or twins for the kids.",
      "The Gulf of Hisarönü from Marmaris and the Göcek islands from Fethiye are good choices: short hops between sheltered bays, village restaurants on the water and calm nights at anchor. The birthday dinner can be on deck in a quiet cove or ashore in Bozburun, Selimiye or Göcek.",
    ],
  },
  {
    band: "50",
    age: "50th",
    title: "50th birthday: space, comfort and three generations",
    text: [
      "A 50th is often the trip where the whole family comes: partners, grown-up children, sometimes parents. Space, quiet and a larger crew matter more than the toy list, and a hostess on board makes a real difference.",
      "Larger gulets and motorsailers give every couple its own corner of the deck. A one-way week, such as Bodrum to Göcek, shows three different coasts without sailing back the way you came, and the longer passages are easy on a big, stable boat.",
    ],
  },
];

const bandTag: Record<BirthdayBand, string> = { "30": "30th", "40": "40th", "50": "50th", party: "20 to 36 guests" };

const months = [
  { m: `May ${Y}`, sea: "19–21 °C", best: "Lowest prices, quiet bays; best for walking, ruins and the older guests", price: "Low" },
  { m: `June ${Y}`, sea: "22–24 °C", best: "Summer weather before the school holidays; the most popular month for milestone birthdays", price: "Shoulder" },
  { m: `July ${Y}`, sea: "25–27 °C", best: "Hot days, warm nights, busy harbours: the liveliest month for a 30th", price: "High" },
  { m: `August ${Y}`, sea: "26–27 °C", best: "School holidays, so best when children are coming; book early", price: "High" },
  { m: `September ${Y}`, sea: "24–26 °C", best: "Warmest sea of the year, crowds gone; the favourite month for couples and 40ths", price: "Shoulder" },
  { m: `October ${Y}`, sea: "21–23 °C", best: "Golden light and calm coves, mostly in the first half of the month", price: "Low" },
];

function BoatCard({ r }: { r: BirthdayRow }) {
  const { y, pick } = r;
  const href = `/all-boats/${y.slug}`;
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm">
      <Link href={href} className="relative block aspect-[16/9] bg-sea-100">
        {y.images[0] && <Image src={y.images[0]} alt={`${y.name} ${y.type.toLowerCase()} in ${portName(y.port)}, a private boat for a birthday charter`} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />}
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-sea-900">{bandTag[pick.band]}</span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-coral-500">
          {portName(y.port)} · {y.lengthM ? `${y.lengthM} m · ` : ""}{y.cabins} cabins{y.guests ? ` · ${y.guests} guests` : ""}
        </p>
        <h4 className="mt-1 font-display text-xl font-bold text-sea-900"><Link href={href} className="hover:text-sea-700">{y.name}</Link></h4>
        <p className="mt-1 font-bold text-sea-900">From <Money eur={r.from} /> / week</p>
        {r.perPerson ? <p className="text-xs text-slate-500">≈ <Money eur={r.perPerson} /> per person, all {y.guests} berths full</p> : null}
        <p className="mt-2 text-sm text-slate-700">{pick.why}</p>
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-3 text-sm font-bold">
          <Link href={href} className="text-sea-700 hover:text-coral-500">Details →</Link>
          <Link href={quote(y.name)} className="text-sea-700 hover:text-coral-500">Check my date →</Link>
        </div>
      </div>
    </article>
  );
}

export default function BirthdayPage() {
  const hero = rows.find((r) => r.y.slug === "prenses-esila")?.y.images[0] ?? rows[0]?.y.images[0];
  const sizeRows = rows.toSorted((a, b) => (a.y.guests ?? 0) - (b.y.guests ?? 0) || a.from - b.from);

  const faq = [
    {
      q: "Can you hire a gulet for a birthday or celebration?",
      a: "Yes. On a private gulet charter the whole boat, crew and route belong to your group, with no other guests on board, so it works for a birthday, an anniversary, a hen or stag trip, a family reunion or a retirement. Tell us the occasion and the date when you ask for a quote: the chef bakes the birthday cake on board and the crew can decorate the boat for the evening.",
    },
    {
      q: "Can we have a birthday cake, decorations or a DJ on the boat?",
      a: "Yes. The chef bakes the birthday cake on board, along with cakes and Turkish börek for the day, and the crew decorates the boat to your wishes. For an extra charge we can also arrange a DJ party or bring live musicians on board for the birthday night. Tell us what you have in mind and we include it in your offer.",
    },
    {
      q: "How much does a birthday gulet trip cost per person?",
      a: `It depends on the boat, the month and how many berths you fill. On the boats on this page the lowest ${Y} week works out at about ${euro(medianPP)} per person (median) with every berth full, and from ${euro(cheapestPP)} per person on the best-value boat. The weekly price is for the whole boat with crew; food, drinks and some running costs are extra on most boats.`,
    },
    {
      q: `Is June ${Y} or September ${Y} better for a birthday cruise?`,
      a: "Both are shoulder season, priced between low and high. June has longer days and summer weather before the school holidays. September has the warmest sea of the year and quieter bays. If children are coming, July or August may be the only option; if not, September is our favourite.",
    },
    {
      q: "How far ahead should we book a birthday gulet?",
      a: `As soon as the date is fixed. The boat is booked for your exact week, and popular boats for July and August ${Y} are often taken many months ahead. In May, June, September and October there is more choice, but a milestone date cannot move, so it pays to ask early.`,
    },
    {
      q: "Can we hire a gulet for just a long weekend for a birthday?",
      a: "Sometimes. In mid and low season some boats accept private charters shorter than 7 nights, depending on their other bookings. In July and August most are 7 nights, but some boats accept a shorter trip on request, especially for last-minute dates. Give us your dates and we check which boats accept a shorter trip.",
    },
    {
      q: "We are more than 36 people. Can we still celebrate together?",
      a: "Yes, with a tandem charter: two or more boats sail the same route together, anchor in the same bays and meet for dinners and the birthday evening. It is how large family and company groups travel.",
    },
    {
      q: "Can we celebrate in the Greek islands too?",
      a: "Yes. From Bodrum a week can cross to Kos and the North Dodecanese, and from Marmaris or Bozburun to Symi and Rhodes. A crossing adds paperwork and fees, which we explain in your offer.",
    },
    {
      q: "Can a travel agent or a friend book the trip for someone else?",
      a: "Yes. We work with travel agents, and many birthday trips are booked by a partner or a friend as a surprise. Tell us who the trip is for and what you want to keep secret, and we keep the communication with you.",
    },
  ];

  return (
    <>
      <FaqJsonLd faq={faq} />
      <section className="relative overflow-hidden bg-sea-900 text-white">
        {hero && <Image src={hero} alt="Private gulet at anchor in a quiet Turkish bay, ready for a birthday celebration at sea" fill priority sizes="100vw" className="object-cover opacity-50" />}
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/70 via-sea-900/50 to-sea-950/80" />
        <div className={`relative mx-auto px-4 ${FORM_LAYOUT === "card" ? "grid max-w-6xl items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_420px]" : "max-w-5xl py-16 pb-28 sm:py-24 sm:pb-32"}`}>
          <div>
          <Breadcrumbs items={[{ label: "Birthday Boat Trips", href: BIRTHDAY_HREF }]} />
          <p className="mt-6 font-display text-xl italic text-cream-100">A whole boat, your people, one week at sea</p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl">Birthday Boat Trips: Celebrate Your 30th, 40th or 50th at Sea</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            Thirty, forty and fifty are the birthdays people most often ask us to plan on a boat. A private gulet gives your group its own crew,
            its own route, a cake baked on board and a long table on deck under the stars. Below are the boats we suggest for each milestone and group size, the best
            months in {Y} and how to plan the day itself.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {FORM_LAYOUT === "band" && <a href={quote()} className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Plan My Birthday Trip</a>}
            <a href="#boats" className="rounded-full border border-white/60 px-6 py-3 font-bold hover:bg-white/10">See the Boats</a>
          </div>
          </div>
          {FORM_LAYOUT === "card" && (
            <div id="birthday-form" className="scroll-mt-28">
              <Suspense fallback={null}>
                <BirthdayQuoteForm layout="card" />
              </Suspense>
            </div>
          )}
        </div>
      </section>
      {FORM_LAYOUT === "band" && (
        <section id="birthday-form" className="relative z-10 mx-auto -mt-20 max-w-6xl scroll-mt-28 px-4">
          <Suspense fallback={null}>
            <BirthdayQuoteForm layout="band" />
          </Suspense>
        </section>
      )}
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-14">
          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Why a gulet for a milestone birthday</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                { icon: Users, title: "Only your guests", text: "A private charter means the whole boat is yours. No strangers at the next table, no shared pool, no closing time." },
                { icon: Anchor, title: "Your route, your pace", text: "Lazy coves for swimming, a harbour town for the big night out, a village for dinner ashore: you plan the week with your captain." },
                { icon: Gift, title: "Everyone together", text: "Breakfast, swims and dinners all happen around one deck. For a group that rarely gets together, that is the real present." },
                { icon: Ship, title: "Often less than a villa", text: "The weekly price is for the whole boat with crew. Shared by ten or twelve guests it is often below a hotel or villa week on the same coast." },
              ].map((r) => (
                <li key={r.title} className="rounded-xl border border-sea-100 bg-cream-50 p-5">
                  <r.icon className="text-coral-500" size={22} />
                  <p className="mt-2 font-bold text-sea-900">{r.title}</p>
                  <p className="mt-1 text-sm text-slate-700">{r.text}</p>
                </li>
              ))}
            </ul>
            <div className="prose-ebc mt-6">
              <p>
                Whether you call it a birthday boat trip, a gulet holiday or a <Link href="/gulet-charter">gulet charter</Link>, the idea is the same:
                a traditional wooden boat with a captain, a cook and deckhands, and a week on the Turkish coast planned around your group. It works
                just as well for an anniversary, a hen or stag week, a family reunion or a retirement.
              </p>
            </div>
          </section>

          <section id="boats" className="scroll-mt-28 space-y-10">
            <div>
              <h2 className="font-display text-3xl font-bold text-sea-900">Birthday ideas and boats for a 30th, 40th and 50th</h2>
              <p className="mt-2 text-slate-600">
                Not rules, just what tends to work. Every boat here has a weekly price list; the per-person figure assumes every berth is full.
              </p>
            </div>
            {milestones.map((m) => (
              <div key={m.band}>
                <h3 className="font-display text-2xl font-bold text-sea-900">{m.title}</h3>
                <div className="prose-ebc mt-2">{m.text.map((t) => <p key={t}>{t}</p>)}</div>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {rows.filter((r) => r.pick.band === m.band).map((r) => <BoatCard key={r.y.slug} r={r} />)}
                </div>
              </div>
            ))}
            <div>
              <h3 className="font-display text-2xl font-bold text-sea-900">Big birthday parties: 20 to 36 guests on one boat</h3>
              <div className="prose-ebc mt-2">
                <p>
                  When the guest list keeps growing, a few gulets can still put everyone on one hull. These boats have dining space for the
                  whole group at once, which is what a birthday dinner needs.
                </p>
              </div>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                {rows.filter((r) => r.pick.band === "party").map((r) => <BoatCard key={r.y.slug} r={r} />)}
              </div>
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><Users className="text-coral-500" /> How many guests? Boats by group size</h2>
            <p className="mt-2 text-slate-600">Weekly price for the whole boat with crew, cheapest {Y} week, and the same price split across every berth.</p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-sea-100">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="bg-sea-900 text-white">
                  <tr><th className="p-3">Boat</th><th className="p-3">Port</th><th className="p-3">Guests</th><th className="p-3">Cabins</th><th className="px-2 py-3 text-right">From / week</th><th className="px-2 py-3 text-right">Per person</th></tr>
                </thead>
                <tbody className="bg-white">
                  {sizeRows.map((r) => (
                    <tr key={r.y.slug} className="border-b border-sea-100 last:border-0">
                      <td className="whitespace-nowrap p-3 font-semibold"><Link href={`/all-boats/${r.y.slug}`} className="text-sea-700 underline">{r.y.name}</Link></td>
                      <td className="p-3">{portName(r.y.port)}</td>
                      <td className="p-3">{r.y.guests ?? "–"}</td>
                      <td className="p-3">{r.y.cabins ?? "–"}</td>
                      <td className="px-2 py-3 text-right tabular-nums"><Money eur={r.from} /></td>
                      <td className="px-2 py-3 text-right tabular-nums">{r.perPerson ? <Money eur={r.perPerson} /> : "–"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              What the price includes, such as cruising fuel or food, differs by boat; each boat page lists its extras. Prices for July and August
              are higher than the starting price shown here. More than 36 guests? See tandem charters below. Fewer than six? Ask about smaller boats
              or a cabin on a <Link href="/cabin-charter" className="underline">cabin charter</Link>.<FxNote />
            </p>
            {/* Second, horizontal form in the middle of the long page (Barış, 2026-12-19); same action and sourcePage as the hero form. */}
            <div className="mt-8">
              <Suspense fallback={null}>
                <BirthdayQuoteForm layout="band" idPrefix="m" />
              </Suspense>
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-sea-900"><CalendarDays className="text-coral-500" /> Which month for a birthday cruise in {Y}?</h2>
            <p className="mt-2 text-slate-600">
              Most birthday trips are planned around the date itself, so here is what each month of the {Y} season is like.
            </p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-sea-100">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-sea-900 text-white">
                  <tr><th className="p-3">Month</th><th className="p-3"><Thermometer size={14} className="inline" /> Sea</th><th className="p-3">Best for</th><th className="p-3">Price level</th></tr>
                </thead>
                <tbody className="bg-white">
                  {months.map((m) => (
                    <tr key={m.m} className="border-b border-sea-100 last:border-0">
                      <td className="whitespace-nowrap p-3 font-semibold text-sea-900">{m.m}</td>
                      <td className="whitespace-nowrap p-3">{m.sea}</td>
                      <td className="p-3">{m.best}</td>
                      <td className="p-3">{m.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="prose-ebc mt-5">
              <h3>A birthday in June {Y} or September {Y}</h3>
              <p>
                These are the two months we are asked about most for birthday trips. Both are shoulder season, with full summer weather but fewer
                boats in each bay than in July and August. June has the longest evenings for dinners on deck; September has the warmest sea. If
                your birthday falls in May or October, the same boat costs noticeably less: see our <Link href={LOW_SEASON_HREF}>low season gulets</Link>.
              </p>
              <h3>A birthday in July or August {Y}</h3>
              <p>
                High season brings hot days, busy harbours and the liveliest nights out, which suits many 30ths. It is also the school holiday, so
                it is often the only choice when children are coming. The best boats for these weeks book up first, so ask as soon as the date is set.
              </p>
              <h3>A winter birthday</h3>
              <p>
                The Turkish season runs from late April to early November. For a birthday between December and March, celebrate it a few months
                late in May, or look at our <Link href={CARIBBEAN_HREF}>Caribbean yacht charter</Link> for the winter.
              </p>
            </div>
          </section>

          <section className="prose-ebc">
            <h2>A week or a long weekend?</h2>
            <p>
              Private charters are usually booked by the week, especially in July and August, when only some boats accept a shorter trip on request, mostly for last-minute dates. In mid and low season more boats accept shorter private trips, such as three or four nights, depending on their other
              bookings: see our <Link href="/3-nights-charter">short gulet charters</Link>. A one-way week, for example from Bodrum to Göcek, is
              possible when the boat agrees to it.
            </p>
          </section>

          <section className="prose-ebc">
            <h2>Planning the birthday itself</h2>
            <p>
              Tell us the exact date of the birthday and we plan the week so that the evening falls where you want it: on deck in a quiet cove with
              nobody else around, in a village restaurant on the water, or in a harbour town for a night out.
            </p>
            <ul>
              <li><strong>Bodrum</strong> for a lively night ashore, with bars and restaurants along the bay and the marina.</li>
              <li><strong>Marmaris</strong> for a big night out at the start or end of a Hisarönü week.</li>
              <li><strong>Göcek</strong> and <strong>Bozburun</strong> for a relaxed dinner ashore in a smaller harbour.</li>
              <li><strong>Kos</strong> or <strong>Symi</strong> for a Greek island evening, when the route crosses the border.</li>
            </ul>
            <h3>What the crew prepares on board</h3>
            <ul>
              <li><strong>A birthday cake baked on board.</strong> The chef makes the cake in the galley, along with homemade cakes and Turkish börek for the day.</li>
              <li><strong>Decorations to your wishes.</strong> Tell us the theme, colours or the name and age to show, and the crew decorates the boat for the evening.</li>
              <li><strong>A DJ party or live music.</strong> For an extra charge we can arrange a DJ or bring musicians on board for the birthday night.</li>
              <li><strong>Other special requests.</strong> Ask us about anything else you have in mind; we confirm what is possible and its cost in your offer.</li>
            </ul>
            <p>
              When you ask for a quote, mention the occasion, the group size, any children and any special diets, so we can plan the menus and the
              evening around them.
            </p>
          </section>

          <section className="prose-ebc">
            <h2>Bigger than one boat: tandem charters</h2>
            <p>
              For more than 36 guests, or for a group that wants separate boats for families and friends, we arrange tandem charters: two or more
              gulets sail the same route together, anchor in the same bays and meet for the birthday dinner. Tell us the total number and the cabin
              mix and we suggest boats that sail well together. If one boat could be enough, compare our{" "}
              <Link href="/collections/large-capacity">gulets for 14 to 36 guests</Link> first.
            </p>
            <h2>Planning it for someone else?</h2>
            <p>
              Many birthday trips are booked as a surprise by a partner, a sibling or a friend, and we also work with travel agents who book for their
              clients. Tell us who the trip is for and what has to stay secret, and we keep all the communication with you.
            </p>
          </section>

          <NewsletterBox source="birthday" />

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Frequently asked questions</h2>
            <div className="mt-5 space-y-3">
              {faq.map((f) => (
                <details key={f.q} className="group rounded-xl border border-sea-100 bg-white p-5">
                  <summary className="cursor-pointer list-none font-bold text-sea-900 group-open:text-coral-500">{f.q}</summary>
                  <p className="mt-2 text-slate-700">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-sea-900 p-8 text-center text-white">
            <p className="font-display text-3xl font-bold">Is your birthday week still free?</p>
            <p className="mx-auto mt-2 max-w-xl text-white/80">
              Tell us the date, the milestone and how many are coming. We check these boats and others for your week and reply within 24 hours
              with availability and the confirmed price.
            </p>
            <a href={quote()} className="mt-5 inline-block rounded-full bg-sun-400 px-8 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Check My Date</a>
          </section>
        </div>
        <aside className="space-y-6">
          <SidebarSearch country="turkey" />
          <div className="space-y-6 lg:sticky lg:top-24">
            <BrokerCard quoteHref={FORM} />
            <Link href="/all-boats" className="block rounded-xl border border-sea-100 bg-white p-5 font-semibold text-sea-700 hover:shadow">
              See every boat →
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
