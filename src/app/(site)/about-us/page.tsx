import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Compass, Globe2, HeartHandshake, ShieldCheck, Ship } from "lucide-react";
import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";
import { PageHero } from "@/components/PageHero";
import { TrustBar } from "@/components/TrustBar";
import { portName, yachts } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us: Licensed Blue Cruise Agency in Turkey Since 2011",
  description:
    "Meet the team behind ebluecruise.com: a TÜRSAB licensed travel agency (No. 11615) arranging private gulet and yacht charters in Turkey, Greece and Croatia since 2011.",
  alternates: { canonical: "/about-us" },
};

const milestones = [
  { year: "2011", text: "Barış Erdemir founds the company as YNG Yachting, arranging private gulet charters on the Turkish coast." },
  { year: "2016", text: "YNG Yachting takes its new name, Mirya Yachting, and carries on its work in the yachting sector." },
  { year: "2022", text: "Burcu Avcı takes over the leadership of the company and runs its day-to-day operations." },
  { year: "Today", text: "Hundreds of inspected gulets and yachts in Turkey, Greece, Croatia and Italy." },
];

const memberships = [
  { icon: ShieldCheck, title: "TÜRSAB licence 11615", text: "Licensed by the Association of Turkish Travel Agencies, so your booking and payments are protected." },
  { icon: Ship, title: "TYBA member", text: "Member of the Turkish Yacht Brokers Association." },
  { icon: Award, title: "Chamber of Shipping", text: "Registered with the Chamber of Shipping in Turkey." },
  { icon: Globe2, title: "Marmaris Chamber of Commerce", text: "A local business rooted on the Turkish Riviera." },
];

const values = [
  { icon: Compass, title: "We know the boats", text: "We visit the yachts, meet the captains and check the cabins before we offer them to you." },
  { icon: HeartHandshake, title: "One person, start to finish", text: "Your broker answers every question, from the first idea to the day you step on board." },
  { icon: ShieldCheck, title: "Clear contracts", text: "Written charter contracts, transparent prices and no hidden extras." },
];

export default function AboutPage() {
  const gallery = ["la-bella-vita", "queen-of-makri", "maia"].map((s) => yachts.find((y) => y.slug === s)).filter((y): y is NonNullable<typeof y> => Boolean(y?.images[0]));
  return (
    <>
      <PageHero
        title="About Us: Your Blue Cruise Specialists"
        subtitle="A licensed travel agency that has been planning private gulet and yacht holidays on the Turkish coast, the Greek islands and the Adriatic since 2011."
        crumbs={[{ label: "About Us", href: "/about-us" }]}
      />
      <TrustBar />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-[1fr_360px]">
        <div className="space-y-14">
          <section className="prose-ebc">
            <h2>Who we are</h2>
            <p>
              ebluecruise.com is run by <strong>{site.legal.company}</strong>, trading as Mirya Yachting, together with its
              travel agency <strong>{site.legal.agency}</strong>. We are licensed by TÜRSAB under licence number{" "}
              <strong>{site.legal.licence}</strong>. Mirya Yachting is the company behind eBlueCruise, so the{" "}
              <a href="https://maps.google.com/?cid=7591072775366939012" target="_blank" rel="nofollow noopener noreferrer">Google reviews of Mirya Yachting</a> are
              reviews of the same team that plans your cruise here.
            </p>
            <p>
              Our roots are on the Turkish Riviera, where the blue cruise was born. Over the years we have grown from a small
              gulet charter office into a full service yacht charter agency. Today we arrange private gulets, motor sailers
              and motor yachts in Turkey, Greece, Croatia and Italy, for couples, families, groups of friends and companies.
            </p>
            <p>
              Our company was founded in 2011 by <strong>Barış Erdemir</strong> under the name YNG Yachting. In 2016 it took
              its new name, <strong>Mirya Yachting</strong>, and has continued its work in the yachting sector ever since.
              Since 2022 the business has been run under the leadership of <strong>Burcu Avcı</strong>. Barış Erdemir
              brings a total of 35 years of experience in tourism.
            </p>
            <p>
              Under the management of our director, Ms. Burcu Avcı, we work with a simple promise: we only offer boats we know,
              at honest prices, with a real person by your side.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Our story</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {milestones.map((m) => (
                <li key={m.year} className="rounded-2xl border border-sea-100 bg-white p-5">
                  <p className="font-display text-3xl font-bold text-coral-500">{m.year}</p>
                  <p className="mt-2 text-slate-700">{m.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {gallery.length > 0 && (
            <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-2xl">
              {gallery.map((y) => (
                <div key={y.slug} className="relative aspect-[4/3]">
                  <Image src={y.images[0]} alt={`${y.name} ${y.type.toLowerCase()} in ${portName(y.port)}`} fill sizes="33vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Meet your broker</h2>
            <div className="mt-6 flex flex-col gap-6 rounded-2xl bg-sea-900 p-6 text-white sm:flex-row sm:items-center">
              <Image src={site.broker.photo} alt={`${site.broker.name}, ${site.broker.title}`} width={160} height={160} className="h-40 w-40 shrink-0 rounded-2xl border-2 border-sun-400 object-cover" />
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-sun-400">{site.broker.title}</p>
                <p className="font-display text-3xl font-bold">{site.broker.name}</p>
                <p className="mt-3 text-white/85">
                  Barış has 35 years of experience in tourism and has been advising yacht charter guests since 2011. He knows the
                  coves, the captains and the crews personally, and he will help you choose the yacht and the route that suit your
                  group, your dates and your budget.
                </p>
                <Link href="/get-a-quote" className="mt-4 inline-block rounded-full bg-sun-400 px-6 py-2 font-bold uppercase text-sea-950 hover:bg-sun-500">
                  Ask {site.broker.firstName} for a Quote
                </Link>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">How we work</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {values.map((v) => (
                <div key={v.title} className="rounded-2xl border border-sea-100 bg-white p-5">
                  <v.icon className="text-sea-500" />
                  <p className="mt-3 font-bold text-sea-900">{v.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{v.text}</p>
                </div>
              ))}
            </div>
          </section>

          <NewsletterBox source="about-us" />

          <section>
            <h2 className="font-display text-3xl font-bold text-sea-900">Licences & memberships</h2>
            <p className="mt-3 inline-block rounded-full bg-sea-900 px-4 py-2 text-sm font-bold text-white">
              Licensed TÜRSAB travel agency · Licence No. {site.legal.licence}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {memberships.map((m) => (
                <div key={m.title} className="flex gap-4 rounded-2xl border border-sea-100 bg-white p-5">
                  <m.icon className="shrink-0 text-sea-500" />
                  <div>
                    <p className="font-bold text-sea-900">{m.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <BrokerCard />
        </aside>
      </div>
    </>
  );
}
