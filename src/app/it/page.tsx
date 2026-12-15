import { IntlHome, heroPhoto } from "@/components/intl/IntlHome";
import { content, intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("home", "it", content("it").home.meta, heroPhoto);

export default function Page() {
  return <IntlHome lang="it" />;
}
