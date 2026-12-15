import { IntlGulet } from "@/components/intl/IntlGulet";
import { content, intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("gulet", "es", content("es").gulet.meta);

export default function Page() {
  return <IntlGulet lang="es" />;
}
