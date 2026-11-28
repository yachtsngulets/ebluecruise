import Markdown from "react-markdown";

export function Prose({ children }: { children: string }) {
  return (
    <div className="prose-ebc">
      <Markdown>{children}</Markdown>
    </div>
  );
}
