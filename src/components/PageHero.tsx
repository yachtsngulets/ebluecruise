import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";

export function PageHero({ title, subtitle, crumbs, home }: { title: string; subtitle?: string; crumbs: Crumb[]; home?: Crumb }) {
  return (
    <section className="bg-gradient-to-b from-sea-900 to-sea-700 text-white">
      <div className="mx-auto max-w-5xl px-4 py-14">
        <Breadcrumbs items={crumbs} home={home} />
        <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-3xl text-lg text-white/85">{subtitle}</p>}
      </div>
    </section>
  );
}
