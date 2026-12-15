import type { Metadata } from "next";
import Link from "next/link";
import { RootDocument, rootViewport } from "@/components/RootDocument";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// One 404 page for every root layout (English site, portal and the de/it/es pilot).
export const metadata: Metadata = { title: "Page not found | eBlueCruise", robots: { index: false, follow: true } };
export const viewport = rootViewport;

export default function GlobalNotFound() {
  return (
    <RootDocument lang="en">
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-3xl px-4 py-24 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-sea-500">404</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-sea-900">This page could not be found</h1>
          <p className="mt-4 text-slate-600">The link may be old, or the page has moved. Start again from one of these pages:</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="rounded-full bg-sun-400 px-6 py-3 font-bold uppercase text-sea-950 hover:bg-sun-500">Home</Link>
            <Link href="/all-boats" className="rounded-full border-2 border-sea-700 px-6 py-3 font-bold uppercase text-sea-700">All boats</Link>
            <Link href="/places-to-visit/turkey" className="rounded-full border-2 border-sea-700 px-6 py-3 font-bold uppercase text-sea-700">Blue cruise Turkey</Link>
          </div>
          <p className="mt-10 text-sm text-slate-500">
            <a href="/de" hrefLang="de" className="underline">Deutsch</a> · <a href="/it" hrefLang="it" className="underline">Italiano</a> · <a href="/es" hrefLang="es" className="underline">Español</a>
          </p>
        </section>
      </main>
      <Footer />
    </RootDocument>
  );
}
