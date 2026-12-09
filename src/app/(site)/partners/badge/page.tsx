import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CopySnippet } from "@/components/CopySnippet";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Featured on eBlueCruise badge for boat owners",
  description: "Add the Featured on eBlueCruise badge to your boat's website.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/partners/badge" },
};

const code = `<a href="${site.url}/all-boats/{boat-slug}"><img src="${site.url}/badges/featured-on-ebluecruise.svg" alt="Featured on eBlueCruise – blue cruise holidays" width="240" height="80"></a>`;

export default function BadgePage() {
  return (
    <>
      <PageHero
        title="Featured on eBlueCruise badge"
        subtitle="For boat owners and captains whose boat is listed on our site."
        crumbs={[{ label: "Partner badge", href: "/partners/badge" }]}
      />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-14">
        <div className="flex justify-center rounded-2xl bg-cream-100 p-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/badges/featured-on-ebluecruise.svg" alt="Featured on eBlueCruise – blue cruise holidays" width={240} height={80} />
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-sea-900">Add it to your website</h2>
          <p className="mt-2 text-slate-700">Copy this code into your page. Replace {"{boat-slug}"} with your boat&apos;s slug, the last part of its page address on our site (for example bella-mare).</p>
          <div className="mt-4"><CopySnippet code={code} /></div>
          <p className="mt-4 text-sm text-slate-600">
            Need an image file instead? Download the <a href="/badges/featured-on-ebluecruise@2x.png" className="font-semibold text-sea-700 underline">PNG version (480 × 160)</a>.
          </p>
        </div>
      </div>
    </>
  );
}
