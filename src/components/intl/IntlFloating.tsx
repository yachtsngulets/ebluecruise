import Link from "next/link";
import { site } from "@/lib/site";
import { pathFor, type Lang } from "@/i18n/config";
import { CHROME } from "@/i18n/chrome";
import { ui } from "@/i18n/ui";

/** Sticky quote bar on phones and the WhatsApp button on desktop, in the page language. */
export function IntlFloating({ lang }: { lang: Lang }) {
  const c = CHROME[lang];
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(c.waText)}`;
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-sea-100 bg-white/95 p-3 backdrop-blur lg:hidden">
        <Link href={pathFor("quote", lang)} className="flex-1 rounded-full bg-sun-400 py-3 text-center font-bold uppercase text-sea-950">
          {ui(lang).getQuote}
        </Link>
        <a href={wa} rel="nofollow noopener noreferrer" className="rounded-full bg-[#25D366] px-5 py-3 font-bold text-white">WhatsApp</a>
      </div>
      <a
        href={wa}
        target="_blank"
        rel="nofollow noopener"
        aria-label={c.waLabel}
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105 lg:flex"
      >
        <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden>
          <path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.3 1.1 1.2-4.2-.3-.4c-1-1.6-1.5-3.5-1.5-5.4C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.7 5.8 5.1 2.9 1.1 3.4.9 4 .8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.3z" />
        </svg>
      </a>
      <div className="h-16 lg:hidden" aria-hidden />
    </>
  );
}
