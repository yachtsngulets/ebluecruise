"use client";

import Link from "next/link";
import { useState } from "react";
import { navLeft, navRight, type NavItem } from "@/lib/site";

function DesktopItem({ item }: { item: NavItem }) {
  return (
    <li className="group relative">
      <Link href={item.href} className="whitespace-nowrap px-2 py-2 text-sm font-medium text-white/90 hover:text-sun-400 xl:px-3">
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

  return (
    <header className="sticky top-0 z-30 bg-sea-900/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="font-display text-xl font-bold text-white">
          e<span className="text-sun-400">blue</span>cruise<span className="text-sm font-normal text-white/70">.com</span>
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Main">
          <ul className="flex items-center">{navLeft.map((i) => <DesktopItem key={i.href} item={i} />)}</ul>
          <Link
            href="/get-a-quote"
            className="mx-2 whitespace-nowrap rounded-full bg-sun-400 px-4 py-2 text-sm font-bold uppercase tracking-wide text-sea-950 shadow hover:bg-sun-500 xl:mx-4 xl:px-5"
          >
            Get A Quote
          </Link>
          <ul className="flex items-center">{navRight.map((i) => <DesktopItem key={i.href} item={i} />)}</ul>
        </nav>

        <button
          className="rounded p-2 text-white lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-sea-900 px-4 pb-4 lg:hidden" aria-label="Mobile">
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
                <Link href={i.href} onClick={() => setOpen(false)} className="block py-2 text-white">
                  {i.label}
                </Link>
                {i.children?.map((c) => (
                  <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className={`block py-1 text-sm text-white/70 ${c.indent ? "pl-8" : "pl-4"}`}>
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
