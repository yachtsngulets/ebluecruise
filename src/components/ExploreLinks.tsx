import Link from "next/link";
import type { ExploreLink } from "@/lib/internal-links";

/** Short "keep exploring" block: one plain sentence per link, so each anchor reads naturally in context. */
export function ExploreLinks({ title = "Keep exploring", items, className = "" }: { title?: string; items: ExploreLink[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <section className={`rounded-2xl border border-sea-100 bg-white p-6 ${className}`}>
      <h2 className="font-display text-2xl font-bold text-sea-900">{title}</h2>
      <ul className="mt-4 space-y-2 text-slate-700">
        {items.map((l) => (
          <li key={l.href} className="flex gap-2">
            <span aria-hidden className="text-coral-500">›</span>
            <span>
              {l.pre}
              <Link href={l.href} className="font-semibold text-sea-700 underline decoration-sea-200 underline-offset-2 hover:text-coral-500">
                {l.text}
              </Link>
              {l.post}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
