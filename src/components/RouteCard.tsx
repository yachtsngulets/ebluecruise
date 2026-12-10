import Link from "next/link";
import { routeHref, type Route } from "@/lib/content";
import { stripLinks } from "@/components/InlineLinks";

export function RouteCard({ route }: { route: Route }) {
  return (
    <Link href={routeHref(route)} className="block rounded-xl border border-sea-100 bg-white p-5 shadow-sm transition hover:shadow-md">
      <p className="text-xs font-semibold uppercase tracking-wider text-coral-500">
        {route.nights} nights · {route.roundTrip ? "Round trip" : "One way"}
      </p>
      <p className="mt-1 font-display text-xl font-bold text-sea-900">{route.name}</p>
      <p className="mt-2 line-clamp-3 text-sm text-slate-600">{stripLinks(route.intro)}</p>
    </Link>
  );
}
