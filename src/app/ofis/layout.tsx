import type { Metadata } from "next";
import "../globals.css";

// Office pages (Turkish, for the eBlueCruise team only): own root layout, no site header, analytics or cookie banner.
export const metadata: Metadata = { title: "Talep istatistikleri | eBlueCruise Ofis", robots: { index: false, follow: false } };

export default function OfisLayout({ children }: LayoutProps<"/ofis">) {
  return (
    <html lang="tr">
      <body className="font-[system-ui,sans-serif]">{children}</body>
    </html>
  );
}
