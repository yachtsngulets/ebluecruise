import { IntlWhatIs } from "@/components/intl/IntlWhatIs";
import { content, intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("whatis", "de", content("de").whatis.meta);

export default function Page() {
  return <IntlWhatIs lang="de" />;
}
