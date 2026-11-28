import Link from "next/link";
import { BedDouble, Ruler, Users, Anchor } from "lucide-react";
import { YachtArt } from "@/components/YachtArt";
import { portName, type Yacht } from "@/lib/content";

export function YachtCard({ yacht, index = 0 }: { yacht: Yacht; index?: number }) {
  const href = `/get-a-quote?interest=${encodeURIComponent(`${yacht.type} ${yacht.name} (${portName(yacht.port)})`)}`;
  return (
    <div className="group overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-[5/3]">
        <YachtArt variant={index} className="h-full w-full" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-sea-900">{yacht.type}</span>
      </div>
      <div className="p-5">
        <p className="font-display text-xl font-bold text-sea-900">{yacht.name}</p>
        <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600">
          <li className="flex items-center gap-1.5"><BedDouble size={16} className="text-sea-500" /> {yacht.cabinsLabel} cabins</li>
          {yacht.guests && <li className="flex items-center gap-1.5"><Users size={16} className="text-sea-500" /> {yacht.guests} guests</li>}
          {yacht.lengthM && <li className="flex items-center gap-1.5"><Ruler size={16} className="text-sea-500" /> {yacht.lengthM} m</li>}
          <li className="flex items-center gap-1.5"><Anchor size={16} className="text-sea-500" /> {portName(yacht.port)}</li>
        </ul>
        <Link href={href} className="mt-4 block rounded-full bg-sea-700 py-2 text-center text-sm font-bold text-white transition group-hover:bg-coral-500">
          Check Availability & Price
        </Link>
      </div>
    </div>
  );
}
