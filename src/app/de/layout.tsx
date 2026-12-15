import { IntlShell } from "@/components/intl/IntlShell";
import { rootMetadata, rootViewport } from "@/components/RootDocument";

// Root layout of the DE pages (language pilot, see src/i18n/config.ts).
export const metadata = rootMetadata("de");
export const viewport = rootViewport;

export default function Layout({ children }: LayoutProps<"/de">) {
  return <IntlShell lang="de">{children}</IntlShell>;
}
