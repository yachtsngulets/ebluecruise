import { IntlHome, heroPhoto } from "@/components/intl/IntlHome";
import { content, intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("home", "de", content("de").home.meta, heroPhoto);

export default function Page() {
  return <IntlHome lang="de" />;
}
