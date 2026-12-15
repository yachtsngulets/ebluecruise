import { IntlQuote } from "@/components/intl/IntlQuote";
import { content, intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("quote", "de", content("de").quote.meta);

export default function Page({ searchParams }: PageProps<"/de/angebot-anfordern">) {
  return <IntlQuote lang="de" searchParams={searchParams} />;
}
