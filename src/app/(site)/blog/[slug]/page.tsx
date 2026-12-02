import type { Metadata } from "next";
import { SidebarSearch } from "@/components/SidebarSearch";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsletterBrokerRow } from "@/components/NewsletterBrokerRow";
import { PageHero } from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { QuoteCta } from "@/components/QuoteCta";
import { getPost, postHref, posts } from "@/lib/blog";
import { site } from "@/lib/site";
import { ExploreLinks } from "@/components/ExploreLinks";
import { postLinks } from "@/lib/internal-links";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: postHref(p) }, openGraph: { type: "article", title: p.title, description: p.description } };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const i = posts.indexOf(p);
  const related = [1, 2, 3].map((k) => posts[(i + k) % posts.length]);
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    url: site.url + postHref(p),
    author: { "@type": "Person", name: site.broker.name },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero title={p.title} subtitle={p.description} crumbs={[{ label: "Blog", href: "/blog" }, { label: p.title, href: postHref(p) }]} />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article>
          <p className="mb-6 text-sm text-slate-500">
            By {site.broker.name}, {site.broker.title} · {p.minutes} min read
          </p>
          <Prose>{p.body}</Prose>
          <ExploreLinks title="Plan your own cruise" items={postLinks(p)} className="mt-10" />
        </article>
        <aside className="space-y-6">
          <SidebarSearch />
          <div className="space-y-6 lg:sticky lg:top-24">
          <QuoteCta title="Ready to plan your cruise?" />
          <div className="rounded-xl border border-sea-100 bg-white p-5">
            <p className="font-bold text-sea-900">More from the blog</p>
            <ul className="mt-3 space-y-3 text-sm">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={postHref(r)} className="text-sea-700 hover:text-coral-500">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </aside>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-14">
        <NewsletterBrokerRow source={`blog-${p.slug}`} />
      </div>
    </>
  );
}
