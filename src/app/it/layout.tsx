import { IntlShell } from "@/components/intl/IntlShell";
import { rootMetadata, rootViewport } from "@/components/RootDocument";

// Root layout of the IT pages (language pilot, see src/i18n/config.ts).
export const metadata = rootMetadata("it");
export const viewport = rootViewport;

export default function Layout({ children }: LayoutProps<"/it">) {
  return <IntlShell lang="it">{children}</IntlShell>;
}
