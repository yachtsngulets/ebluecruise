import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { NewsletterBrokerRow } from "@/components/NewsletterBrokerRow";
import { PageHero } from "@/components/PageHero";
import { feedAlternate, formatPostDate, postHref, posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blue Cruise Blog: Yacht Charter Tips and Guides",
  description:
    "Practical guides for your blue cruise: choosing a yacht, packing, food on board, charter contracts, costs and itineraries in Turkey, Greece and Croatia.",
  alternates: { canonical: "/blog", types: feedAlternate },
};

// Newest posts first, so fresh (Discover-friendly) articles lead the page.
const newestFirst = posts.toSorted((a, b) => b.date.localeCompare(a.date) || b.n - a.n);

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Blue Cruise Blog"
        subtitle="Straight answers from a local broker: how to pick the right yacht, what to pack, what a charter really costs and how to plan your days on board."
        crumbs={[{ label: "Blog", href: "/blog" }]}
      />
      <div className="mx-auto max-w-6xl px-4 py-14">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newestFirst.map((p) => (
            <li key={p.slug}>
              <Link
                href={postHref(p)}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="relative block aspect-[16/9] bg-sea-50">
                  <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className={p.imagePortrait ? "object-cover object-top" : "object-cover"} />
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl font-bold text-sea-900 group-hover:text-coral-500">{p.title}</h2>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{p.description}</p>
                  <p className="mt-4 flex items-center gap-1 text-xs font-semibold uppercase text-slate-500">
                    <time dateTime={p.date}>{formatPostDate(p.date)}</time> · <Clock className="h-3.5 w-3.5" /> {p.minutes} min read
                  </p>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <NewsletterBrokerRow source="blog" className="mt-14" />
      </div>
    </>
  );
}
