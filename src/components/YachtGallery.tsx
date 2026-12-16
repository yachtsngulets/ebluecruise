"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { YachtArt } from "@/components/YachtArt";
import { useLang } from "@/i18n/LangProvider";
import { ui } from "@/i18n/ui";

type Ctx = { images: string[]; altAt: (i: number) => string; open: (i: number) => void };
const GalleryContext = createContext<Ctx | null>(null);
const useGallery = () => useContext(GalleryContext)!;

/**
 * Holds the photo list and the full-screen viewer for one yacht page.
 * `alt` is either one alt text per photo (boat pages, see src/lib/image-alt.ts) or one base text
 * that gets the photo number added.
 */
export function GalleryProvider({ images, alt, children }: { images: string[]; alt: string | string[]; children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const open = useCallback((i: number) => setIndex(i), []);
  const t = ui(useLang());
  const altAt = useCallback(
    (i: number) => (Array.isArray(alt) ? (alt[i] ?? alt[0] ?? "") : i === 0 ? alt : `${alt}, ${t.photoN(i + 1)}`),
    [alt, t],
  );
  return (
    <GalleryContext.Provider value={{ images, altAt, open }}>
      {children}
      {index !== null && <Lightbox images={images} altAt={altAt} start={index} onClose={() => setIndex(null)} />}
    </GalleryContext.Provider>
  );
}

/** Large photo plus four thumbnails at the top of the page. */
export function GalleryHero() {
  const { images, altAt, open } = useGallery();
  const t = ui(useLang());
  const [main, ...thumbs] = images;
  return (
    <div className="mt-6 grid gap-2 overflow-hidden rounded-2xl md:grid-cols-4 md:grid-rows-2">
      <button type="button" onClick={() => main && open(0)} className="relative aspect-[16/10] cursor-zoom-in md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[420px]" aria-label={t.openGallery}>
        {main ? <Image src={main} alt={altAt(0)} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /> : <YachtArt className="h-full w-full" />}
        {images.length > 1 && (
          <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-sm font-semibold text-white md:hidden">
            <Images size={16} /> {t.photos(images.length)}
          </span>
        )}
      </button>
      {thumbs.slice(0, 4).map((src, i) => (
        <button type="button" key={src} onClick={() => open(i + 1)} className="relative hidden aspect-[4/3] cursor-zoom-in md:block" aria-label={t.openPhoto(i + 2)}>
          <Image src={src} alt={altAt(i + 1)} fill sizes="25vw" className="object-cover transition hover:brightness-110" />
          {i === 3 && images.length > 5 && (
            <span className="absolute inset-0 flex items-center justify-center gap-2 bg-black/45 text-lg font-bold text-white">
              <Images size={20} /> {t.viewAll(images.length)}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

/** Every photo as a thumbnail grid, for the page body. */
export function GalleryGrid({ title, note }: { title?: string; note?: string }) {
  const { images, altAt, open } = useGallery();
  const t = ui(useLang());
  if (images.length < 2) return null;
  return (
    <section id="photos" className="scroll-mt-32">
      <h2 className="font-display text-3xl font-bold text-sea-900">{title ?? t.galleryTitle}</h2>
      <p className="mt-2 text-slate-600">{note ?? t.galleryNote(images.length)}</p>
      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {images.map((src, i) => (
          <button type="button" key={src} onClick={() => open(i)} className="relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-lg bg-sea-100" aria-label={t.openPhoto(i + 1)}>
            <Image src={src} alt={altAt(i)} fill sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw" className="object-cover transition duration-300 hover:scale-105" />
          </button>
        ))}
      </div>
    </section>
  );
}

function Lightbox({ images, altAt, start, onClose }: { images: string[]; altAt: (i: number) => string; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const t = ui(useLang());
  const touchX = useRef<number | null>(null);
  const n = images.length;
  const prev = useCallback(() => setI((v) => (v - 1 + n) % n), [n]);
  const next = useCallback(() => setI((v) => (v + 1) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, prev, next]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.galleryTitle}
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-sm font-semibold tabular-nums">{i + 1} / {n}</span>
        <button type="button" onClick={onClose} className="rounded-full p-2 hover:bg-white/10" aria-label={t.closeGallery}><X size={28} /></button>
      </div>
      <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <Image key={images[i]} src={images[i]} alt={altAt(i)} fill sizes="100vw" className="object-contain" priority />
        {n > 1 && (
          <>
            <button type="button" onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-3 hover:bg-black/80" aria-label={t.prevPhoto}><ChevronLeft size={28} /></button>
            <button type="button" onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-3 hover:bg-black/80" aria-label={t.nextPhoto}><ChevronRight size={28} /></button>
          </>
        )}
      </div>
      <div className="flex gap-2 overflow-x-auto px-4 py-3">
        {images.map((src, k) => (
          <button type="button" key={src} onClick={() => setI(k)} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded ${k === i ? "ring-2 ring-sun-400" : "opacity-60 hover:opacity-100"}`} aria-label={t.openPhoto(k + 1)}>
            <Image src={src} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
      {/* preload neighbours */}
      <div className="hidden">
        {[images[(i + 1) % n], images[(i - 1 + n) % n]].map((src) => (
          <Image key={src} src={src} alt="" width={1} height={1} sizes="100vw" />
        ))}
      </div>
    </div>
  );
}
