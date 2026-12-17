import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileQuoteBar } from "@/components/MobileQuoteBar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SiteChat } from "@/components/SiteChat";
import { BackToTop } from "@/components/BackToTop";
import { RootDocument, rootMetadata, rootViewport } from "@/components/RootDocument";

// Root layout of the English site. The German, Italian and Spanish pages have their own roots under app/de, app/it, app/es.
export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <RootDocument lang="en">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileQuoteBar />
      <SiteChat fallback={<WhatsAppFloat />} />
      <BackToTop />
      <div className="h-16 lg:hidden" aria-hidden />
    </RootDocument>
  );
}
