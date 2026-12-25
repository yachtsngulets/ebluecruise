import { QuestionAnswers } from "@/components/QuestionAnswers";
import type { Metadata } from "next";
import { SidebarSearch } from "@/components/SidebarSearch";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsletterBrokerRow } from "@/components/NewsletterBrokerRow";
import { PageHero } from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { QuoteCta } from "@/components/QuoteCta";
import { feedAlternate, formatPostDate, getPost, postHref, postUpdated, posts } from "@/lib/blog";
import { site } from "@/lib/site";
import { ExploreLinks } from "@/components/ExploreLinks";
import { postLinks } from "@/lib/internal-links";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.seoTitle ? { absolute: p.seoTitle } : p.title,
    description: p.description,
    alternates: { canonical: postHref(p), types: feedAlternate },
    authors: [{ name: site.broker.name, url: "/about-us" }],
    openGraph: {
      type: "article",
      siteName: site.name,
      title: p.title,
      description: p.description,
      url: postHref(p),
      images: [{ url: p.image, alt: p.imageAlt }],
      publishedTime: `${p.date}T09:00:00+03:00`,
      modifiedTime: `${postUpdated(p)}T09:00:00+03:00`,
      authors: [site.broker.name],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [p.image] },
  };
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
    mainEntityOfPage: { "@type": "WebPage", "@id": site.url + postHref(p) },
    image: [p.image.startsWith("/") ? site.url + p.image : p.image],
    datePublished: `${p.date}T09:00:00+03:00`,
    dateModified: `${postUpdated(p)}T09:00:00+03:00`,
    author: {
      "@type": "Person",
      name: site.broker.name,
      jobTitle: site.broker.title,
      url: site.url + "/about-us",
      image: site.url + site.broker.photo,
    },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.url + "/logo.png" } },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero title={p.title} subtitle={p.description} crumbs={[{ label: "Blog", href: "/blog" }, { label: p.title, href: postHref(p) }]} />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-[1fr_320px]">
        <article>
          {p.imagePortrait ? (
            <Image src={p.image} alt={p.imageAlt} width={1000} height={1500} priority sizes="500px" className="mx-auto mb-6 h-auto w-full max-w-[500px] rounded-2xl" />
          ) : (
            <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-2xl bg-sea-50">
              <Image src={p.image} alt={p.imageAlt} fill priority sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
            </div>
          )}
          <p className="mb-6 text-sm text-slate-500">
            By{" "}
            <Link href="/about-us" rel="author" className="font-semibold text-sea-700 hover:text-coral-500">
              {site.broker.name}
            </Link>
            , {site.broker.title} · <time dateTime={p.date}>{formatPostDate(p.date)}</time>
            {postUpdated(p) !== p.date && (
              <>
                {" "}· Updated <time dateTime={postUpdated(p)}>{formatPostDate(postUpdated(p))}</time>
              </>
            )}{" "}
            · {p.minutes} min read
          </p>
          <Prose>{p.body}</Prose>
          <QuestionAnswers items={p.questions} />
          {p.pin && (
            <figure className="mx-auto mt-10 max-w-[320px] text-center">
              <Image src={p.pin} alt={p.pinAlt ?? p.title} width={1000} height={1500} unoptimized loading="lazy" data-pin-description={p.pinAlt ?? p.title} className="h-auto w-full rounded-2xl" />
              <figcaption className="mt-2 text-sm text-slate-500">Save this guide for later</figcaption>
            </figure>
          )}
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
