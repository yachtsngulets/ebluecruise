"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sticky row of links to the boat page sections, just under the header.
 * The tab of the section in view is highlighted; on phones the row scrolls sideways.
 */
export function SectionTabs({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const rowRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => Boolean(e));
    const onScroll = () => {
      // The last section whose top has passed the tab row is the one being read.
      const line = 150;
      let current = els[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top - line <= 0) current = el.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  // Keep the active tab visible in the sideways-scrolling row on phones.
  useEffect(() => {
    const row = rowRef.current;
    const a = row?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (row && a) row.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label={label} className="sticky top-16 z-20 border-b border-sea-100 bg-white/95 backdrop-blur print:hidden">
      <ul ref={rowRef} className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none]">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              data-tab={i.id}
              aria-current={active === i.id ? "true" : undefined}
              className={`block whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                active === i.id ? "bg-sea-900 text-white" : "text-sea-900 hover:bg-sea-100"
              }`}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
