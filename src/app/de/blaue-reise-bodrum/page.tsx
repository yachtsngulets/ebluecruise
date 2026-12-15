import { IntlHub, hubMeta } from "@/components/intl/IntlHub";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("hub:bodrum", "de", hubMeta("de", "bodrum"));

export default function Page() {
  return <IntlHub lang="de" port="bodrum" />;
}
