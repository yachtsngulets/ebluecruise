import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileQuoteBar } from "@/components/MobileQuoteBar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SiteChat } from "@/components/SiteChat";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileQuoteBar />
      <SiteChat fallback={<WhatsAppFloat />} />
      <div className="h-16 lg:hidden" aria-hidden />
    </>
  );
}
