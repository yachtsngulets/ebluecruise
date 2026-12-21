import Image from "next/image";
import type { BayImage as PhotoCredit } from "@/lib/bays";

/** A freely licensed photo (Wikimedia Commons) with its author and licence credit. */
export function PhotoFigure({ im, first }: { im: PhotoCredit; first?: boolean }) {
  return (
    <figure>
      <Image
        src={im.src}
        alt={im.alt}
        width={im.width}
        height={im.height}
        priority={first}
        sizes="(min-width: 1024px) 720px, 100vw"
        className="h-auto w-full rounded-2xl"
      />
      <figcaption className="mt-2 text-xs text-slate-500">
        Photo: {im.author},{" "}
        <a href={im.licenseUrl} target="_blank" rel="nofollow noopener noreferrer license" className="underline">{im.license}</a>, via{" "}
        <a href={im.source} target="_blank" rel="nofollow noopener noreferrer" className="underline">Wikimedia Commons</a>
      </figcaption>
    </figure>
  );
}
