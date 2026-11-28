import Link from "next/link";
import { site } from "@/lib/site";

/** Sticky bottom bar on phones so the next step is always one tap away. */
export function MobileQuoteBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-sea-100 bg-white/95 p-3 backdrop-blur lg:hidden">
      <Link href="/get-a-quote" className="flex-1 rounded-full bg-sun-400 py-3 text-center font-bold uppercase text-sea-950">
        Get A Quote
      </Link>
      {site.whatsapp && (
        <a href={`https://wa.me/${site.whatsapp}`} className="rounded-full bg-[#25D366] px-5 py-3 font-bold text-white">
          WhatsApp
        </a>
      )}
    </div>
  );
}
