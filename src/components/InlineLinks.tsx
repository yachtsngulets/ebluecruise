import Link from "next/link";

/** Renders [text](href) links inside a plain string; everything else stays text. */
export function InlineLinks({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? <Link key={i} href={m[2]} className={className}>{m[1]}</Link> : part;
      })}
    </>
  );
}

export const stripLinks = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
