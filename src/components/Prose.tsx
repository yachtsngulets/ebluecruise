import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { extRel } from "@/lib/ext-link";

export function Prose({ children }: { children: string }) {
  return (
    <div className="prose-ebc">
      {/* GFM adds tables (used for price tables in blog posts). */}
      <Markdown remarkPlugins={[remarkGfm]} components={{ a: ({ href = "", rel, title, children }) => <a href={href} rel={extRel(href, rel)} title={title}>{children}</a> }}>{children}</Markdown>
    </div>
  );
}
