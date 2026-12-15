"use client";

import Link from "next/link";
import { useState } from "react";
import { CurrencySelect } from "@/components/Money";
import { LanguageSwitcher } from "@/components/intl/LanguageSwitcher";
import { PILOT_PORTS, pathFor, type Lang } from "@/i18n/config";
import { CHROME } from "@/i18n/chrome";
import { ui } from "@/i18n/ui";

const PORT_NAMES: Record<string, string> = { bodrum: "Bodrum", marmaris: "Marmaris", fethiye: "Fethiye", gocek: "Göcek" };

/** Header of the German, Italian and Spanish pages: same look as the English header, links stay inside the language. */
export function IntlHeader({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const c = CHROME[lang];
  const t = ui(lang);
  const ports = PILOT_PORTS.map((p) => ({ label: PORT_NAMES[p], href: pathFor(`hub:${p}`, lang) }));
  const items = [
    { label: c.nav.turkey, href: pathFor("turkey", lang) },
    { label: c.nav.gulet, href: pathFor("gulet", lang) },
    { label: c.nav.ports, href: pathFor("hub:bodrum", lang), children: ports },
    { label: c.nav.low, href: pathFor("low", lang) },
    { label: c.nav.whatis, href: pathFor("whatis", lang) },
  ];
  const quote = pathFor("quote", lang);

  return (
    <header className="sticky top-0 z-30 border-b border-sea-950/10 bg-white shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href={pathFor("home", lang)} className="mr-6 shrink-0 font-display text-xl font-bold text-sea-950 xl:mr-10">
          <span className="text-sun-400">e</span><span className="text-sea-700">blue</span><span className="text-sun-400">cruise</span><span className="text-sm font-normal text-sea-950/70">.com</span>
        </Link>

        <nav className="ml-auto hidden items-center xl:flex" aria-label={c.nav.home}>
          <ul className="flex items-center">
            {items.map((i) => (
              <li key={i.label} className="group relative">
                <Link href={i.href} className="whitespace-nowrap px-2 py-2 text-sm font-semibold tracking-wide text-sea-950 decoration-2 underline-offset-8 hover:underline 2xl:px-3">
                  {i.label}
                </Link>
                {i.children && (
                  <ul className="invisible absolute left-0 top-full z-20 min-w-40 rounded-md bg-white py-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                    {i.children.map((ch) => (
                      <li key={ch.href}>
                        <Link href={ch.href} className="block px-4 py-2 text-sm text-sea-900 hover:bg-sea-100">{ch.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Link href={quote} className="mx-2 whitespace-nowrap rounded-full bg-sun-400 px-4 py-2 text-sm font-bold uppercase tracking-wide text-sea-950 hover:bg-sun-500 xl:mx-3">
            {t.getQuote}
          </Link>
          <CurrencySelect className="ml-1" />
          <LanguageSwitcher className="ml-2" label={c.language} />
        </nav>

        <div className="flex items-center gap-1 xl:hidden">
          <CurrencySelect />
          <LanguageSwitcher label={c.language} />
          <button className="rounded p-2 text-sea-950" aria-label={c.menu} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-sea-950/10 bg-white px-4 pb-4 xl:hidden" aria-label={c.menu}>
          <Link href={quote} onClick={() => setOpen(false)} className="my-3 block rounded-full bg-sun-400 py-2 text-center font-bold uppercase text-sea-950">
            {t.getQuote}
          </Link>
          <ul>
            <li>
              <Link href={pathFor("home", lang)} onClick={() => setOpen(false)} className="block py-2 font-semibold text-sea-950">{c.nav.home}</Link>
            </li>
            {items.map((i) => (
              <li key={i.label}>
                <Link href={i.href} onClick={() => setOpen(false)} className="block py-2 font-semibold text-sea-950">{i.label}</Link>
                {i.children?.map((ch) => (
                  <Link key={ch.href} href={ch.href} onClick={() => setOpen(false)} className="block py-1 pl-4 text-sm text-sea-950/80">{ch.label}</Link>
                ))}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
