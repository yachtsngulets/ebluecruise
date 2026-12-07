import Link from "next/link";
import { footerColumns, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-sea-950 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <p className="font-display text-xl font-bold text-white">
            e<span className="text-sun-400">blue</span>cruise.com
          </p>
          <p className="mt-3 text-sm">
            Your yacht charter brokers and local experts since {site.since}. Blue cruise holidays in Turkey, Greece and Croatia.
          </p>
          <a href={`mailto:${site.email}`} className="mt-3 block text-sm text-sun-400">
            {site.email}
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label="ebluecruise on Instagram"
            className="mt-4 inline-flex items-center gap-2 text-sm hover:text-sun-400"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
            </svg>
            @ebluecruise
          </a>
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
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-white/60">
        <p>© {site.since}–2026 ebluecruise.com. All rights reserved.</p>
        <p className="mt-1">
          This website is owned by {site.legal.company} / {site.legal.agency} (licensed travel agency). Licence No: {site.legal.licence}
        </p>
      </div>
    </footer>
  );
}
