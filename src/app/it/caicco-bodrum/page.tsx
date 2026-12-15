import { IntlHub, hubMeta } from "@/components/intl/IntlHub";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("hub:bodrum", "it", hubMeta("it", "bodrum"));

export default function Page() {
  return <IntlHub lang="it" port="bodrum" />;
}
