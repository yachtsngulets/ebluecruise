import { IntlHub, hubMeta } from "@/components/intl/IntlHub";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("hub:gocek", "es", hubMeta("es", "gocek"));

export default function Page() {
  return <IntlHub lang="es" port="gocek" />;
}
