import { IntlTurkey } from "@/components/intl/IntlTurkey";
import { content, intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("turkey", "es", content("es").turkey.meta);

export default function Page() {
  return <IntlTurkey lang="es" />;
}
