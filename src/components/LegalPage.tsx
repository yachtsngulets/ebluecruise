import { PageHero } from "@/components/PageHero";
import { Prose } from "@/components/Prose";

export const LEGAL_UPDATED = "28 November 2026";

export function LegalPage({ title, subtitle, href, body }: { title: string; subtitle?: string; href: string; body: string }) {
  return (
    <>
      <PageHero title={title} subtitle={subtitle} crumbs={[{ label: title, href }]} />
      <div className="mx-auto max-w-3xl px-4 py-14">
        <p className="mb-8 text-sm text-slate-500">Last updated: {LEGAL_UPDATED}</p>
        <Prose>{body}</Prose>
      </div>
    </>
  );
}
