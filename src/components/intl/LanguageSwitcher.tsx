"use client";

import { usePathname } from "next/navigation";
import { ALL_LANGS, LANG_META, langOfPath, switchTarget } from "@/i18n/config";

/**
 * Language picker for the header. Plain links (no redirect, no IP or browser-language detection): each option opens
 * the same page in that language when it is translated, otherwise that language's home page.
 * Links between languages use <a>, not next/link: each language has its own root layout, so it is a full page load.
 */
export function LanguageSwitcher({ className = "", label = "Language" }: { className?: string; label?: string }) {
  const path = usePathname() || "/";
  const current = langOfPath(path);
  return (
    <details className={`group relative ${className}`}>
      <summary
        aria-label={label}
        className="flex h-9 cursor-pointer list-none items-center gap-1 rounded-full border border-sea-950/25 px-3 text-sm font-bold text-sea-950 hover:border-sea-950/60 [&::-webkit-details-marker]:hidden"
      >
        <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
        </svg>
        {LANG_META[current].short}
      </summary>
      <ul className="absolute right-0 top-full z-40 mt-1 min-w-36 rounded-xl border border-sea-100 bg-white py-1 shadow-lg">
        {ALL_LANGS.map((l) => (
          <li key={l}>
            <a
              href={switchTarget(path, l)}
              hrefLang={l}
              lang={l}
              aria-current={l === current ? "true" : undefined}
              className={`block px-4 py-2 text-sm hover:bg-sea-100 ${l === current ? "font-bold text-sea-700" : "text-sea-950"}`}
            >
              {LANG_META[l].label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
