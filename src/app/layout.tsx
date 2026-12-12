import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { yachts } from "@/lib/content";
import { consentBootstrapScript } from "@/lib/consent";
import { CookieConsent } from "@/components/CookieConsent";

// Fallback share image for pages that do not set their own (Google Discover and social cards need a large photo).
const defaultImage = yachts.find((y) => y.slug === "bella-mare")!.images[0];

const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const heading = Playfair_Display({ variable: "--font-heading", subsets: ["latin"] });

// Keep the browser toolbar neutral (older Safari / Chrome Android read theme-color) instead of tinting it orange.
export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Blue Cruise Holidays in Turkey, Greece & Croatia | eBlueCruise",
    template: "%s | eBlueCruise",
  },
  description:
    "Blue cruise holidays and gulet charters in Turkey, Greece and Croatia since 2011. Private yachts, cabin charters and last minute deals, personally handled.",
  // max-image-preview:large lets Google show big photos for our pages, which Google Discover requires.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: { siteName: "eBlueCruise", locale: "en_GB", type: "website", images: [defaultImage] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable} h-full antialiased`}>
      <head>
        {/* Google Consent Mode v2 defaults (all denied) must run before any tag. */}
        <script dangerouslySetInnerHTML={{ __html: consentBootstrapScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
