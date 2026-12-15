import { IntlLow, lowMeta } from "@/components/intl/IntlLow";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("low", "es", lowMeta("es"));

export default function Page() {
  return <IntlLow lang="es" />;
}
