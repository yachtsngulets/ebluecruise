import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const heading = Playfair_Display({ variable: "--font-heading", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Blue Cruise Holidays in Turkey, Greece & Croatia | ebluecruise",
    template: "%s | ebluecruise",
  },
  description:
    "Blue cruise holidays and gulet charters in Turkey, Greece and Croatia since 2011. Private yachts, cabin charters and last minute deals, personally handled.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
