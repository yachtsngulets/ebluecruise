import Link from "next/link";
import { extRel, isExternal } from "@/lib/ext-link";

/** Renders [text](href) links inside a plain string; everything else stays text. */
export function InlineLinks({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return part;
        return isExternal(m[2]) ? <a key={i} href={m[2]} rel={extRel(m[2])} className={className}>{m[1]}</a> : <Link key={i} href={m[2]} className={className}>{m[1]}</Link>;
      })}
    </>
  );
}

export const stripLinks = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
