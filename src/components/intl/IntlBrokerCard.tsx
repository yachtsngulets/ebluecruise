import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, Clock, Languages } from "lucide-react";
import { site } from "@/lib/site";
import { pathFor, type Lang } from "@/i18n/config";
import { CHROME } from "@/i18n/chrome";

export function IntlBrokerCard({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const b = site.broker;
  const c = CHROME[lang];
  return (
    <div className="overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm">
      <div className="bg-gradient-to-r from-sea-900 to-sea-700 p-5 text-white">
        <div className="flex items-center gap-4">
          <Image src={b.photo} alt={`${b.name}, ${c.brokerTitle}`} width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-full border-2 border-sun-400 object-cover" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sun-400">{c.brokerTitle}</p>
            <p className="font-display text-2xl font-bold">{b.name}</p>
            <p className="text-sm text-white/80">{c.brokerLine}</p>
          </div>
        </div>
      </div>
      <div className="space-y-3 p-5 text-sm">
        {!compact && <p className="text-slate-700">{c.brokerQuote}</p>}
        <p className="flex items-center gap-2 text-slate-600"><Clock size={16} className="text-sea-500" /> {c.brokerReply}</p>
        <p className="flex items-center gap-2 text-slate-600"><Languages size={16} className="text-sea-500" /> {c.brokerLangs}</p>
        <div className="grid gap-2 pt-1">
          <Link href={pathFor("quote", lang)} className="rounded-full bg-sun-400 py-2 text-center font-bold uppercase text-sea-950 hover:bg-sun-500">
            {c.brokerAsk(b.firstName)}
          </Link>
          <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(c.waText)}`} rel="nofollow noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-2 font-bold text-white">
            <MessageCircle size={16} /> WhatsApp {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center justify-center gap-2 rounded-full border border-sea-100 py-2 font-semibold text-sea-700 hover:bg-sea-100">
            <Mail size={16} /> {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}
