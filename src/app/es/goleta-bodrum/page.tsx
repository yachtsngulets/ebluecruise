import { IntlHub, hubMeta } from "@/components/intl/IntlHub";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("hub:bodrum", "es", hubMeta("es", "bodrum"));

export default function Page() {
  return <IntlHub lang="es" port="bodrum" />;
}
