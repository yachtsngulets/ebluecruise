import { IntlShell } from "@/components/intl/IntlShell";
import { rootMetadata, rootViewport } from "@/components/RootDocument";

// Root layout of the ES pages (language pilot, see src/i18n/config.ts).
export const metadata = rootMetadata("es");
export const viewport = rootViewport;

export default function Layout({ children }: LayoutProps<"/es">) {
  return <IntlShell lang="es">{children}</IntlShell>;
}
