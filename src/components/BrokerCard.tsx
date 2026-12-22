import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, Clock, Languages } from "lucide-react";
import { site } from "@/lib/site";

export function BrokerCard({ compact = false, quoteHref = "/get-a-quote" }: { compact?: boolean; quoteHref?: string }) {
  const b = site.broker;
  return (
    <div className="overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm">
      <div className="bg-gradient-to-r from-sea-900 to-sea-700 p-5 text-white">
        <div className="flex items-center gap-4">
          <Image src={b.photo} alt={`${b.name}, yacht charter broker`} width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-full border-2 border-sun-400 object-cover" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sun-400">{b.title}</p>
            <p className="font-display text-2xl font-bold">{b.name}</p>
            <p className="text-sm text-white/80">ebluecruise.com · since {site.since}</p>
          </div>
        </div>
      </div>
      <div className="space-y-3 p-5 text-sm">
        {!compact && (
          <p className="text-slate-700">
            &ldquo;I know these coves, captains and crews personally. Tell me your dates and group, and I will hand-pick the right
            yacht for you.&rdquo;
          </p>
        )}
        <p className="flex items-center gap-2 text-slate-600"><Clock size={16} className="text-sea-500" /> Replies within 24 hours</p>
        <p className="flex items-center gap-2 text-slate-600"><Languages size={16} className="text-sea-500" /> {b.languages}</p>
        <div className="grid gap-2 pt-1">
          <Link href={quoteHref} className="rounded-full bg-sun-400 py-2 text-center font-bold uppercase text-sea-950 hover:bg-sun-500">
            Ask {b.firstName} for a Quote
          </Link>
          {site.whatsapp && (
            <a href={`https://wa.me/${site.whatsapp}`} rel="nofollow noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-2 font-bold text-white">
              <MessageCircle size={16} /> WhatsApp {site.phone}
            </a>
          )}
          <a href={`mailto:${site.email}`} className="flex items-center justify-center gap-2 rounded-full border border-sea-100 py-2 font-semibold text-sea-700 hover:bg-sea-100">
            <Mail size={16} /> {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}
