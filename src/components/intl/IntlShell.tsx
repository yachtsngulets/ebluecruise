import type { ReactNode } from "react";
import { RootDocument } from "@/components/RootDocument";
import { IntlHeader } from "@/components/intl/IntlHeader";
import { IntlFooter } from "@/components/intl/IntlFooter";
import { IntlFloating } from "@/components/intl/IntlFloating";
import { BackToTop } from "@/components/BackToTop";
import type { Lang } from "@/i18n/config";

const backToTop: Record<Lang, string> = { de: "Nach oben", it: "Torna su", es: "Volver arriba" };

/** Root document and page frame of one pilot language. */
export function IntlShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <RootDocument lang={lang}>
      <IntlHeader lang={lang} />
      <main className="flex-1">{children}</main>
      <IntlFooter lang={lang} />
      <IntlFloating lang={lang} />
      <BackToTop label={backToTop[lang]} />
    </RootDocument>
  );
}
