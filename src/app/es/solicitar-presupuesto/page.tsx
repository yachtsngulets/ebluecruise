import { IntlQuote } from "@/components/intl/IntlQuote";
import { content, intlMetadata } from "@/components/intl/shared";

export const metadata = intlMetadata("quote", "es", content("es").quote.meta);

export default function Page({ searchParams }: PageProps<"/es/solicitar-presupuesto">) {
  return <IntlQuote lang="es" searchParams={searchParams} />;
}
