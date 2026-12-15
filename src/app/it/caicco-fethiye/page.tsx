import { IntlHub, hubMeta } from "@/components/intl/IntlHub";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("hub:fethiye", "it", hubMeta("it", "fethiye"));

export default function Page() {
  return <IntlHub lang="it" port="fethiye" />;
}
