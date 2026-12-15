import { RootDocument, rootMetadata, rootViewport } from "@/components/RootDocument";

// The charter portal has its own root layout (the site and each pilot language have theirs).
export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function PortalLayout({ children }: LayoutProps<"/portal">) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
