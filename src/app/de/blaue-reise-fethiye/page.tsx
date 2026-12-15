import { IntlHub, hubMeta } from "@/components/intl/IntlHub";
import { intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("hub:fethiye", "de", hubMeta("de", "fethiye"));

export default function Page() {
  return <IntlHub lang="de" port="fethiye" />;
}
