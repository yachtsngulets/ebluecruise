import { IntlGulet } from "@/components/intl/IntlGulet";
import { content, intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("gulet", "de", content("de").gulet.meta);

export default function Page() {
  return <IntlGulet lang="de" />;
}
