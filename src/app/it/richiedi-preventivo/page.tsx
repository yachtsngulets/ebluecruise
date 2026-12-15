import { IntlQuote } from "@/components/intl/IntlQuote";
import { content, intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("quote", "it", content("it").quote.meta);

export default function Page({ searchParams }: PageProps<"/it/richiedi-preventivo">) {
  return <IntlQuote lang="it" searchParams={searchParams} />;
}
