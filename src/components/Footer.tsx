import Link from "next/link";
import { footerColumns, site } from "@/lib/site";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { getYacht, yachtHref, type Yacht } from "@/lib/content";
import { focusSlugs } from "@/lib/boat-focus";

const popularBoats = focusSlugs.map(getYacht).filter((y): y is Yacht => Boolean(y));

export function Footer() {
  return (
    <footer className="mt-auto bg-sea-950 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <p className="font-display text-xl font-bold text-white">
            <span className="text-sun-400">e</span><span className="text-[#7cc4f2]">blue</span><span className="text-sun-400">cruise</span>.com
          </p>
          <p className="mt-3 text-sm">
            Your yacht charter brokers and local experts since {site.since}. Blue cruise holidays in Turkey, Greece and Croatia.
          </p>
          <a href={`mailto:${site.email}`} className="mt-3 block text-sm text-sun-400">
            {site.email}
          </a>
          <div className="mt-4 flex items-center gap-4">
            <a href={site.instagram} target="_blank" rel="nofollow noopener noreferrer me" aria-label="eBlueCruise on Instagram" className="hover:text-sun-400">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </a>
            <a href={site.pinterest} target="_blank" rel="nofollow noopener noreferrer me" aria-label="eBlueCruise on Pinterest" className="hover:text-sun-400">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.64 7.86 6.36 9.32-.09-.79-.17-2 .03-2.87.18-.78 1.17-4.97 1.17-4.97s-.3-.6-.3-1.48c0-1.39.81-2.43 1.81-2.43.85 0 1.27.64 1.27 1.41 0 .86-.55 2.14-.83 3.33-.24 1 .5 1.8 1.48 1.8 1.78 0 3.14-1.87 3.14-4.58 0-2.39-1.72-4.07-4.18-4.07-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.74 2.28.08.1.09.19.07.29l-.28 1.13c-.04.18-.15.22-.34.13-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.29-6.06 6.62-6.06 3.47 0 6.17 2.48 6.17 5.79 0 3.45-2.18 6.23-5.2 6.23-1.02 0-1.97-.53-2.3-1.15l-.62 2.38c-.23.87-.84 1.96-1.25 2.62.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
              </svg>
            </a>
            <a href={site.medium} target="_blank" rel="nofollow noopener noreferrer me" aria-label="eBlueCruise on Medium" className="hover:text-sun-400">
              <svg width="22" height="20" viewBox="0 0 26 24" fill="currentColor" aria-hidden="true">
                <ellipse cx="7" cy="12" rx="6.5" ry="6.5" />
                <ellipse cx="17.5" cy="12" rx="3.2" ry="6.2" />
                <ellipse cx="23.6" cy="12" rx="1.2" ry="5.6" />
              </svg>
            </a>
          </div>
        </div>
        {footerColumns.map((col) => (
          <div key={col.title}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">{col.title}</p>
            <ul className="space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} rel={l.href.startsWith("/portal") ? "nofollow" : undefined} className="hover:text-sun-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {popularBoats.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 pb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Popular boats</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {popularBoats.map((y) => (
              <li key={y.slug}>
                <Link href={yachtHref(y)} className="hover:text-sun-400">
                  {y.name} {y.category === "bareboat" ? "Sailing Yacht" : y.type}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-white/60">
        <p className="mb-3">
          {/* The German, Italian and Spanish pilot sections (each page also links its own translation via hreflang and the header switcher). */}
          <a href="/de" hrefLang="de" lang="de" className="hover:text-sun-400">Blaue Reise auf Deutsch</a>
          {" · "}
          <a href="/it" hrefLang="it" lang="it" className="hover:text-sun-400">Crociera in caicco in italiano</a>
          {" · "}
          <a href="/es" hrefLang="es" lang="es" className="hover:text-sun-400">Crucero en goleta en español</a>
        </p>
        <p className="mb-2 font-semibold text-white/80">Licensed TÜRSAB travel agency · Licence No. {site.legal.licence}</p>
        <p>© {site.since}–2026 ebluecruise.com. All rights reserved.</p>
        <p className="mt-1">
          This website is owned by {site.legal.company} / {site.legal.agency} (licensed travel agency). Licence No: {site.legal.licence}
        </p>
        <p className="mt-2">
          <CookieSettingsButton className="underline underline-offset-2 hover:text-sun-400" />
        </p>
      </div>
    </footer>
  );
}
