import descriptions from "@/content/descriptions.json";

const all = descriptions as Record<string, string>;

export const getDescription = (slug: string): string | undefined => all[slug];

const words = (s: string) => s.split(/\s+/).length;
const WORDS_PER_PARAGRAPH = 38;

/**
 * Splits a boat description into short paragraphs so it is easy to scan (Barış, 2026-12-22).
 * A blank line in descriptions.json sets the breaks by hand; otherwise whole sentences are grouped into parts of similar length.
 */
export function toParagraphs(text: string): string[] {
  if (!text) return [];
  if (text.includes("\n\n")) return text.split("\n\n");
  const sentences = text.split(/(?<=[.!?])\s+(?=[\p{Lu}\d])/u);
  let parts = Math.min(sentences.length, Math.round(words(text) / WORDS_PER_PARAGRAPH));
  if (parts < 2) return [text];
  const out: string[] = [];
  let left = words(text);
  let current: string[] = [];
  for (const s of sentences) {
    const have = current.reduce((n, x) => n + words(x), 0);
    const target = left / parts;
    if (current.length && parts > 1 && Math.abs(have - target) <= Math.abs(have + words(s) - target)) {
      out.push(current.join(" "));
      left -= have;
      parts--;
      current = [];
    }
    current.push(s);
  }
  out.push(current.join(" "));
  return out;
}
