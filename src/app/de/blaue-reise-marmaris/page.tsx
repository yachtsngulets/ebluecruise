import { IntlHub, hubMeta } from "@/components/intl/IntlHub";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("hub:marmaris", "de", hubMeta("de", "marmaris"));

export default function Page() {
  return <IntlHub lang="de" port="marmaris" />;
}
