import Link from "next/link";
import { site } from "@/lib/site";

export type Crumb = { label: string; href: string };

export function Breadcrumbs({ items, home = { label: "Home", href: "/" } }: { items: Crumb[]; home?: Crumb }) {
  const all = [home, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: site.url + c.href })),
  };
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-white/80">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {all.map((c, i) => (
        <span key={c.href}>
          {i > 0 && <span className="mx-2">/</span>}
          {i < all.length - 1 ? <Link href={c.href} className="hover:text-sun-400">{c.label}</Link> : <span>{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}
