import Link from "next/link";
import { placeHref, type Place } from "@/lib/content";

export function PlaceCard({ place }: { place: Place }) {
  return (
    <Link href={placeHref(place)} className="block rounded-xl border border-sea-100 bg-white p-5 shadow-sm transition hover:shadow-md">
      <p className="font-display text-xl font-bold text-sea-900">{place.name}</p>
      <p className="mt-2 line-clamp-3 text-sm text-slate-600">{place.seoDescription}</p>
    </Link>
  );
}
