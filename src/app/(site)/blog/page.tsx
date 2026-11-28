import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";
import { NewsletterBrokerRow } from "@/components/NewsletterBrokerRow";
import { PageHero } from "@/components/PageHero";
import { postHref, posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blue Cruise Blog: Yacht Charter Tips and Guides",
  description:
    "Practical guides for your blue cruise: choosing a yacht, packing, food on board, charter contracts, costs and itineraries in Turkey, Greece and Croatia.",
  alternates: { canonical: "/blog" },
};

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
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={postHref(p)}
                className="group flex h-full flex-col rounded-2xl border border-sea-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sea-50 text-sea-700">
                  <BookOpen className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-sea-900 group-hover:text-coral-500">{p.title}</h2>
                <p className="mt-2 flex-1 text-sm text-slate-600">{p.description}</p>
                <p className="mt-4 flex items-center gap-1 text-xs font-semibold uppercase text-slate-500">
                  <Clock className="h-3.5 w-3.5" /> {p.minutes} min read
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <NewsletterBrokerRow source="blog" className="mt-14" />
      </div>
    </>
  );
}
