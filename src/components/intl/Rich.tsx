import Link from "next/link";
import { extRel } from "@/lib/ext-link";
import type { ReactNode } from "react";
import { PAGE_KEYS, pathFor, type Lang, type PageKey } from "@/i18n/config";

const isKey = (s: string): s is PageKey => (PAGE_KEYS as string[]).includes(s);

/** Turns **bold** and [text](target) into JSX. A target is a page key (same language) or an English path. */
export function Rich({ text, lang, linkClass = "font-semibold text-sea-700 underline hover:text-coral-500" }: { text: string; lang: Lang; linkClass?: string }) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={m.index}>{m[1]}</strong>);
    else {
      const target = m[3];
      if (isKey(target)) out.push(<Link key={m.index} href={pathFor(target, lang)} className={linkClass}>{m[2]}</Link>);
      else out.push(<a key={m.index} href={target} rel={extRel(target)} hrefLang="en" className={linkClass}>{m[2]}</a>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** Plain text for schema and meta: links and bold markers removed. */
export const plain = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\((.+?)\)/g, "$1");
