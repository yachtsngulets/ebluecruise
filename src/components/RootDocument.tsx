import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Montserrat, Playfair_Display } from "next/font/google";
import "@/app/globals.css";
import { site } from "@/lib/site";
import { yachts } from "@/lib/content";
import { consentBootstrapScript } from "@/lib/consent";
import { CookieConsent } from "@/components/CookieConsent";
import { LangProvider } from "@/i18n/LangProvider";
import { LANG_META, type AnyLang } from "@/i18n/config";

/*
 * The <html> document shared by every root layout: the English site (app/(site)), the charter portal and the
 * German, Italian and Spanish pilot (app/de, app/it, app/es). Each language has its own root layout so that
 * <html lang> is right in the server HTML.
 */

// Fallback share image for pages that do not set their own (Google Discover and social cards need a large photo).
const defaultImage = yachts.find((y) => y.slug === "bella-mare")!.images[0];

// The latin subset already covers the accents of German, Italian and Spanish (ä ß à ñ ¿ …).
const body = Inter({ variable: "--font-body", subsets: ["latin"] });
// Headings: Montserrat (as on yachtsngulets.com). Body stays Inter, which reads better in long guides on phones.
const heading = Montserrat({ variable: "--font-heading", subsets: ["latin"] });
// The wordmark (header/footer logo) keeps the serif so the brand looks the same as the logo files.
const wordmark = Playfair_Display({ variable: "--font-wordmark", subsets: ["latin"], weight: "700" });

// Keep the browser toolbar neutral (older Safari / Chrome Android read theme-color) instead of tinting it orange.
export const rootViewport: Viewport = { themeColor: "#ffffff" };

export function rootMetadata(lang: AnyLang = "en"): Metadata {
  return {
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
    openGraph: { siteName: "eBlueCruise", locale: LANG_META[lang].og, type: "website", images: [defaultImage] },
  };
}

export function RootDocument({ lang, children }: { lang: AnyLang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${body.variable} ${heading.variable} ${wordmark.variable} h-full antialiased`}>
      <head>
        {/* Google Consent Mode v2 defaults (all denied) must run before any tag. */}
        <script dangerouslySetInnerHTML={{ __html: consentBootstrapScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <LangProvider lang={lang}>
          {children}
          <CookieConsent />
        </LangProvider>
      </body>
    </html>
  );
}
