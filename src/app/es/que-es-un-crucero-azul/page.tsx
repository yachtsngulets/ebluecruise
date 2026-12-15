import { IntlWhatIs } from "@/components/intl/IntlWhatIs";
import { content, intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("whatis", "es", content("es").whatis.meta);

export default function Page() {
  return <IntlWhatIs lang="es" />;
}
