import { IntlLow, lowMeta } from "@/components/intl/IntlLow";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("low", "de", lowMeta("de"));

export default function Page() {
  return <IntlLow lang="de" />;
}
