import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileQuoteBar } from "@/components/MobileQuoteBar";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileQuoteBar />
      <div className="h-16 lg:hidden" aria-hidden />
    </>
  );
}
