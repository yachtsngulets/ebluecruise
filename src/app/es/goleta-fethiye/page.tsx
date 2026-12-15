import { IntlHub, hubMeta } from "@/components/intl/IntlHub";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("hub:fethiye", "es", hubMeta("es", "fethiye"));

export default function Page() {
  return <IntlHub lang="es" port="fethiye" />;
}
