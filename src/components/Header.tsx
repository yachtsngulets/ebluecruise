"use client";

import Link from "next/link";
import { useState } from "react";
import { navLeft, navRight, type NavItem } from "@/lib/site";
import { CurrencySelect } from "@/components/Money";
import { LanguageSwitcher } from "@/components/intl/LanguageSwitcher";

function DesktopItem({ item }: { item: NavItem }) {
  return (
    <li className="group relative">
      <Link href={item.href} className="whitespace-nowrap px-2 py-2 text-sm font-semibold tracking-wide text-sea-950 decoration-2 underline-offset-8 hover:underline xl:px-3 xl:text-base">
        {item.label}
      </Link>
      {item.children && (
        <ul className="invisible absolute left-0 top-full z-20 min-w-44 rounded-md bg-white py-2 shadow-lg opacity-0 transition group-hover:visible group-hover:opacity-100">
          {item.children.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className={`block py-2 text-sm hover:bg-sea-100 ${c.indent ? "pl-8 pr-4 text-slate-600" : "px-4 text-sea-900"}`}>
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const all = [...navLeft, ...navRight];

  // backdrop-blur on the header is deliberate: Safari 26 ignores sticky bars with a backdrop-filter
  // when it picks the toolbar tint, so the browser frame stays neutral instead of turning orange.
  return (
    <header className="sticky top-0 z-30 border-b border-sea-950/10 bg-white shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="mr-6 shrink-0 font-display text-xl font-bold text-sea-950 xl:mr-12">
          <span className="text-sun-400">e</span><span className="text-sea-700">blue</span><span className="text-sun-400">cruise</span><span className="text-sm font-normal text-sea-950/70">.com</span>
        </Link>

        <nav className="ml-auto hidden items-center lg:flex" aria-label="Main">
          <ul className="flex items-center">{navLeft.map((i) => <DesktopItem key={i.href} item={i} />)}</ul>
          <Link
            href="/get-a-quote"
            className="mx-2 whitespace-nowrap rounded-full bg-sun-400 px-4 py-2 text-sm font-bold uppercase tracking-wide text-sea-950 hover:bg-sun-500 xl:mx-4 xl:px-5"
          >
            Get A Quote
          </Link>
          <ul className="flex items-center">{navRight.map((i) => <DesktopItem key={i.href} item={i} />)}</ul>
          <CurrencySelect className="ml-1 xl:ml-3" />
          {/* No room at 1024–1279 px next to the long English menu; the footer lists the languages too. */}
          <LanguageSwitcher className="ml-2 hidden xl:block" />
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
        <CurrencySelect />
        <LanguageSwitcher />
        <button
          className="rounded p-2 text-sea-950"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-sea-950/10 bg-white px-4 pb-4 lg:hidden" aria-label="Mobile">
          <Link
            href="/get-a-quote"
            onClick={() => setOpen(false)}
            className="my-3 block rounded-full bg-sun-400 py-2 text-center font-bold uppercase text-sea-950"
          >
            Get A Quote
          </Link>
          <ul>
            {all.map((i) => (
              <li key={i.href}>
                <Link href={i.href} onClick={() => setOpen(false)} className="block py-2 font-semibold text-sea-950">
                  {i.label}
                </Link>
                {i.children?.map((c) => (
                  <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className={`block py-1 text-sm text-sea-950/80 ${c.indent ? "pl-8" : "pl-4"}`}>
                    {c.label}
                  </Link>
                ))}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
