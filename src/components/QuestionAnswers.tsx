import { FaqJsonLd } from "@/components/FaqJsonLd";
import { InlineLinks, stripLinks } from "@/components/InlineLinks";

/** A search question answered on the page: the question is the H2, the answer may contain [text](href) links. */
export type QA = { q: string; a: string };

/** The same questions as plain text, for a page's FAQPage schema. */
export const qaSchema = (items: QA[]) => items.map((x) => ({ q: x.q, a: stripLinks(x.a) }));

/**
 * Renders each question as an H2 with a short answer below it.
 * `schema` adds a FAQPage block; leave it off on pages that already have one and merge `qaSchema(items)` into it instead.
 */
export function QuestionAnswers({ items, schema = true, className = "" }: { items?: QA[]; schema?: boolean; className?: string }) {
  if (!items?.length) return null;
  return (
    <div className={className}>
      {schema && <FaqJsonLd faq={qaSchema(items)} />}
      {items.map((x) => (
        <section key={x.q} className="mt-10">
          <h2 className="font-display text-2xl font-bold text-sea-900">{x.q}</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            <InlineLinks text={x.a} className="font-semibold text-sea-700 underline" />
          </p>
        </section>
      ))}
    </div>
  );
}
