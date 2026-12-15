import Image from "next/image";
import Link from "next/link";
import { BedDouble, Ruler, Users, Anchor, Images } from "lucide-react";
import { YachtArt } from "@/components/YachtArt";
import { portName, yachtHref, type Yacht } from "@/lib/content";
import { getPrice } from "@/lib/prices";
import { Money } from "@/components/Money";
import { isPilotBoat, pathFor, type AnyLang } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { typeIn } from "@/i18n/terms";

export function YachtCard({ yacht, index = 0, lang = "en" }: { yacht: Yacht; index?: number; lang?: AnyLang }) {
  const t = ui(lang);
  // In the language pilot a card links to the translated boat page when there is one.
  const href = lang !== "en" && isPilotBoat(yacht.slug) ? pathFor(`boat:${yacht.slug}`, lang) : yachtHref(yacht);
  const type = typeIn(yacht.type, lang);
  const photo = yacht.images[0];
  const price = getPrice(yacht.slug);
  return (
    <div className="group overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={href} className="relative block aspect-[5/3] overflow-hidden bg-sea-100">
        {photo ? (
          <Image
            src={photo}
            alt={t.cardAlt(yacht.name, type, portName(yacht.port))}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <YachtArt variant={index} className="h-full w-full" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-sea-900">{type}</span>
        {yacht.images.length > 1 && (
          <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-sea-950/70 px-2.5 py-1 text-xs font-semibold text-white">
            <Images size={14} /> {t.cardGallery}
          </span>
        )}
      </Link>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-2">
          <Link href={href} className="font-display text-xl font-bold text-sea-900 hover:text-sea-700">{yacht.name}</Link>
          <p className="shrink-0 text-right text-xs text-slate-500">
            {price?.from ? (
              <>{t.cardFrom} <span className="text-base font-bold text-sea-900"><Money eur={price.from} /></span> {t.perWeek}</>
            ) : (
              <span className="font-semibold">{t.priceOnRequest}</span>
            )}
          </p>
        </div>
        <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600">
          <li className="flex items-center gap-1.5"><BedDouble size={16} className="text-sea-500" /> {t.cabins(yacht.cabinsLabel)}</li>
          {yacht.guests && <li className="flex items-center gap-1.5"><Users size={16} className="text-sea-500" /> {t.guests(yacht.guests)}</li>}
          {yacht.lengthM && <li className="flex items-center gap-1.5"><Ruler size={16} className="text-sea-500" /> {yacht.lengthM} m</li>}
          <li className="flex items-center gap-1.5"><Anchor size={16} className="text-sea-500" /> {portName(yacht.port)}</li>
        </ul>
        <Link href={href} className="mt-4 block rounded-full bg-white py-2 text-center text-sm font-bold text-sea-700 ring-2 ring-inset ring-sea-700 transition group-hover:bg-coral-500 group-hover:text-sea-950 group-hover:ring-coral-500">
          {t.cardCta}
        </Link>
      </div>
    </div>
  );
}
