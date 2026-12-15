import { IntlLow, lowMeta } from "@/components/intl/IntlLow";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("low", "it", lowMeta("it"));

export default function Page() {
  return <IntlLow lang="it" />;
}
