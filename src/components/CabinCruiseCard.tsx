import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Moon } from "lucide-react";
import { getYacht } from "@/lib/content";
import { cabinCruises, cabinHref, fromPrice, prettyDate, type CabinCruise } from "@/lib/cabin-cruises";
import { Money } from "@/components/Money";

export function CabinCruiseCard({ cruise }: { cruise: CabinCruise }) {
  const imgs = getYacht(cruise.heroYacht)?.images ?? [];
  const photo = imgs[cabinCruises.indexOf(cruise) % Math.max(imgs.length, 1)];
  return (
    <Link href={cabinHref(cruise)} className="group flex flex-col overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-[16/10] bg-sea-100">
        {photo && <Image src={photo} alt={`Example gulet for the ${cruise.title}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />}
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${cruise.tier === "Premium" ? "bg-sun-400 text-sea-950" : "bg-white/90 text-sea-900"}`}>
          {cruise.tier === "Mini" ? "Mini cruise" : `${cruise.tier} cruise`}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-sea-950/80 px-3 py-1 text-sm font-bold text-white">from <Money eur={fromPrice(cruise)} /> pp</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-bold text-sea-900 group-hover:text-sea-700">{cruise.title}</h3>
        <p className="mt-1 text-sm text-slate-600">{cruise.short}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
          <li className="flex items-center gap-2"><Moon size={15} className="text-sea-500" /> {cruise.nights} nights, {cruise.board.toLowerCase()}</li>
          <li className="flex items-center gap-2"><MapPin size={15} className="text-sea-500" /> {cruise.startPort === cruise.endPort ? `${cruise.startPort} round trip` : `${cruise.startPort} to ${cruise.endPort}`}</li>
          <li className="flex items-center gap-2"><CalendarDays size={15} className="text-sea-500" /> Every {cruise.startDay}, {prettyDate(cruise.departures[0].from)} to {prettyDate(cruise.departures.at(-1)!.from)}</li>
        </ul>
        <span className="mt-auto pt-4 text-sm font-bold uppercase text-coral-500">See dates, prices and route</span>
      </div>
    </Link>
  );
}
