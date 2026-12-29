import Image from "next/image";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { extRel } from "@/lib/ext-link";

export function Prose({ children }: { children: string }) {
  return (
    <div className="prose-ebc">
      {/* GFM adds tables (used for price tables in blog posts). */}
      <Markdown remarkPlugins={[remarkGfm]} components={{
          a: ({ href = "", rel, title, children }) => <a href={href} rel={extRel(href, rel)} title={title}>{children}</a>,
          // In-article photos: ![alt](url "WIDTHxHEIGHT"). The title only carries the size and is never shown.
          img: ({ src, alt = "", title }) => {
            if (typeof src !== "string") return null;
            const [w, h] = (title?.match(/^(\d+)x(\d+)$/)?.slice(1) ?? ["1200", "800"]).map(Number);
            return <Image src={src} alt={alt} width={w} height={h} sizes="(min-width: 1024px) 800px, 100vw" className="my-6 h-auto w-full rounded-2xl" />;
          },
        }}>{children}</Markdown>
    </div>
  );
}
