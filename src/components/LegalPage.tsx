import { PageHero } from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { BrokerCard } from "@/components/BrokerCard";
import { SidebarSearch } from "@/components/SidebarSearch";

export const LEGAL_UPDATED = "28 November 2026";

export function LegalPage({ title, subtitle, href, body, updated = true }: { title: string; subtitle?: string; href: string; body: string; updated?: boolean }) {
  return (
    <>
      <PageHero title={title} subtitle={subtitle} crumbs={[{ label: title, href }]} />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-[1fr_340px]">
        <article className="min-w-0 max-w-3xl">
          {updated && <p className="mb-8 text-sm text-slate-500">Last updated: {LEGAL_UPDATED}</p>}
          <Prose>{body}</Prose>
        </article>
        <aside className="space-y-6">
          <SidebarSearch />
          <div className="lg:sticky lg:top-24">
            <BrokerCard />
          </div>
        </aside>
      </div>
    </>
  );
}
