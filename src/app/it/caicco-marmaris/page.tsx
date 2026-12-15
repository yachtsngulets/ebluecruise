import { IntlHub, hubMeta } from "@/components/intl/IntlHub";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("hub:marmaris", "it", hubMeta("it", "marmaris"));

export default function Page() {
  return <IntlHub lang="it" port="marmaris" />;
}
