// Pinterest infographics hosted on the page they link to, so "save from URL" can find them.
const pins: Record<string, { src: string; alt: string }> = {
  "itineraries/turkey": { src: "/pins/01-3-routes.jpg", alt: "3 classic 7-night gulet routes in Turkey compared" },
  "from-bodrum-to-gokova-and-return-to-bodrum": { src: "/pins/02-gokova.jpg", alt: "Bodrum to Gökova gulet route day by day" },
  "from-marmaris-to-fethiye": { src: "/pins/03-marmaris-fethiye.jpg", alt: "Marmaris to Fethiye gulet route day by day" },
  "from-fethiye-to-kas-kalkan-kekova-and-return-to-fethiye": { src: "/pins/04-kekova.jpg", alt: "Fethiye to Kaş, Kalkan and Kekova gulet route day by day" },
  "from-gocek-to-gocek": { src: "/pins/06-gocek-12-islands.jpg", alt: "Göcek 12 Islands 7-night gulet round trip, day by day" },
  "from-gocek-to-kas-and-kekova": { src: "/pins/07-gocek-kekova.jpg", alt: "Göcek to Kekova via Kaş 7-night gulet route, day by day" },
  "hub-bodrum": { src: "/pins/08-bodrum-hub.jpg", alt: "Bodrum blue cruise: Gulf of Gökova, Orak Island, Knidos and Karaada by gulet" },
  "category-gulet": { src: "/pins/05-prices-v2.jpg", alt: "Private gulet charter prices in Turkey by port: Bodrum, Marmaris and Fethiye" },
};

export function PinImage({ id, className = "mt-12" }: { id: string; className?: string }) {
  const p = pins[id];
  if (!p) return null;
  return (
    <figure className={`${className} mx-auto max-w-[500px]`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.src} alt={p.alt} width={1000} height={1500} loading="lazy" decoding="async" className="h-auto w-full rounded-xl shadow" />
      <figcaption className="mt-2 text-center text-sm text-slate-600">Save this {id === "category-gulet" ? "price guide" : id.startsWith("hub-") ? "guide" : "route"} to Pinterest</figcaption>
    </figure>
  );
}
