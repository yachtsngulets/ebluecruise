import { portName, type Yacht } from "@/lib/content";
import { typeIn } from "@/i18n/terms";
import { site } from "@/lib/site";
import photoAlts from "@/content/photo-alts.json";

/**
 * Alt text for boat photos, generated from the boat's data so every new boat gets it automatically.
 * Alt text is never shown on screen; it tells Google Images (and screen readers) what each photo shows.
 * Rules: boat name + type, then what the photo shows when the file name says so (cabin, deck, aerial…),
 * otherwise the home port and the photo number. No sales phrases and no keyword repetition.
 */
type L = "en" | "de" | "it" | "es";

type Part = "aerial" | "cabin" | "bathroom" | "saloon" | "dining" | "jacuzzi" | "sundeck" | "aftdeck" | "bow" | "deck" | "toys" | "exterior";

// Words in photo file names (English and Turkish) that tell what a photo shows. First match wins.
const PARTS: [Part, RegExp][] = [
  ["aerial", /^(aerial|drone|dji|havadan|birdseye)$/],
  ["cabin", /^(cabin|cabins|kabin|kamara|bedroom|master|vip|suite)$/],
  ["bathroom", /^(bathroom|bath|wc|shower|banyo|dus|toilet)$/],
  ["saloon", /^(salon|saloon|lounge|interior|living)$/],
  ["dining", /^(dining|dinner|breakfast|lunch|yemek|table)$/],
  ["jacuzzi", /^(jacuzzi|jakuzi|hottub)$/],
  ["sundeck", /^(sundeck|flybridge|upperdeck|sunbed|sunbeds|sunpad)$/],
  ["aftdeck", /^(aft|aftdeck|kic)$/],
  ["bow", /^(bow|bowdeck|front|pruva)$/],
  ["deck", /^(deck|guverte|cockpit)$/],
  ["toys", /^(toys|seabob|kayak|sup|tender|watersports|jetski)$/],
  ["exterior", /^(exterior|ext|outside|profile|sailing|sail|cruising|underway|anchor|anchored)$/],
];

/** What a photo shows, read from its file name; null when the name gives no hint. */
export function photoPart(src: string): Part | null {
  let file = src.split("?")[0].split("/").pop() ?? "";
  try {
    file = decodeURIComponent(file);
  } catch {}
  const words = file
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\.(jpe?g|png|webp|avif)$/, "")
    // "8-kabin-luks-yat" describes the boat, not a cabin photo.
    .replace(/\d+[-_ ]*(kabin|kabinli|cabins?)/g, "")
    .split(/[^a-z]+/)
    .filter(Boolean);
  for (const [part, re] of PARTS) if (words.some((w) => re.test(w))) return part;
  return null;
}

const T: Record<L, {
  boat: (name: string, type: string) => string;
  hero: (boat: string, port: string, size: string) => string;
  size: (len: number | null, cabins: string) => string;
  part: Record<Part, (boat: string) => string>;
  photo: (boat: string, n: number) => string;
}> = {
  en: {
    boat: (name, type) => `${name} ${type.toLowerCase()}`,
    hero: (boat, port, size) => `${boat} in ${port}${size ? `, ${size}` : ""}`,
    size: (len, cabins) => [len && `${len} m`, cabins && `${cabins} cabins`].filter(Boolean).join(", "),
    part: {
      aerial: (b) => `Aerial view of the ${b}`,
      cabin: (b) => `Guest cabin on the ${b}`,
      bathroom: (b) => `Cabin bathroom on the ${b}`,
      saloon: (b) => `Saloon of the ${b}`,
      dining: (b) => `Dining table on the ${b}`,
      jacuzzi: (b) => `Jacuzzi on the ${b}`,
      sundeck: (b) => `Sun deck of the ${b}`,
      aftdeck: (b) => `Aft deck of the ${b}`,
      bow: (b) => `Bow of the ${b}`,
      deck: (b) => `Deck of the ${b}`,
      toys: (b) => `Water toys on the ${b}`,
      exterior: (b) => `The ${b} from the outside`,
    },
    photo: (boat, n) => `${boat}, photo ${n}`,
  },
  de: {
    boat: (name, type) => `${type} ${name}`,
    hero: (boat, port, size) => `${boat} in ${port}${size ? `, ${size}` : ""}`,
    size: (len, cabins) => [len && `${len} m`, cabins && `${cabins} Kabinen`].filter(Boolean).join(", "),
    part: {
      aerial: (b) => `${b} aus der Luft`,
      cabin: (b) => `${b}: Gästekabine`,
      bathroom: (b) => `${b}: Bad einer Kabine`,
      saloon: (b) => `${b}: Salon`,
      dining: (b) => `${b}: Esstisch an Bord`,
      jacuzzi: (b) => `${b}: Jacuzzi`,
      sundeck: (b) => `${b}: Sonnendeck`,
      aftdeck: (b) => `${b}: Achterdeck`,
      bow: (b) => `${b}: Vorschiff`,
      deck: (b) => `${b}: Deck`,
      toys: (b) => `${b}: Wassersportausrüstung`,
      exterior: (b) => `${b} von außen`,
    },
    photo: (boat, n) => `${boat}, Foto ${n}`,
  },
  it: {
    boat: (name, type) => `${type} ${name}`,
    hero: (boat, port, size) => `${boat} a ${port}${size ? `, ${size}` : ""}`,
    size: (len, cabins) => [len && `${len} m`, cabins && `${cabins} cabine`].filter(Boolean).join(", "),
    part: {
      aerial: (b) => `${b} vista dall'alto`,
      cabin: (b) => `${b}: cabina ospiti`,
      bathroom: (b) => `${b}: bagno in cabina`,
      saloon: (b) => `${b}: salone`,
      dining: (b) => `${b}: tavolo da pranzo a bordo`,
      jacuzzi: (b) => `${b}: jacuzzi`,
      sundeck: (b) => `${b}: ponte prendisole`,
      aftdeck: (b) => `${b}: ponte di poppa`,
      bow: (b) => `${b}: prua`,
      deck: (b) => `${b}: ponte`,
      toys: (b) => `${b}: attrezzatura per sport acquatici`,
      exterior: (b) => `${b} vista dall'esterno`,
    },
    photo: (boat, n) => `${boat}, foto ${n}`,
  },
  es: {
    boat: (name, type) => `${type} ${name}`,
    hero: (boat, port, size) => `${boat} en ${port}${size ? `, ${size}` : ""}`,
    size: (len, cabins) => [len && `${len} m`, cabins && `${cabins} camarotes`].filter(Boolean).join(", "),
    part: {
      aerial: (b) => `${b} vista desde el aire`,
      cabin: (b) => `${b}: camarote de invitados`,
      bathroom: (b) => `${b}: baño del camarote`,
      saloon: (b) => `${b}: salón`,
      dining: (b) => `${b}: mesa de comedor a bordo`,
      jacuzzi: (b) => `${b}: jacuzzi`,
      sundeck: (b) => `${b}: cubierta solárium`,
      aftdeck: (b) => `${b}: cubierta de popa`,
      bow: (b) => `${b}: proa`,
      deck: (b) => `${b}: cubierta`,
      toys: (b) => `${b}: juguetes acuáticos`,
      exterior: (b) => `${b} vista desde fuera`,
    },
    photo: (boat, n) => `${boat}, foto ${n}`,
  },
};

/** One alt text per photo of a boat's gallery, in the page language. */
export function boatPhotoAlts(y: Yacht, photos: string[], lang: L = "en"): string[] {
  const t = T[lang];
  const boat = t.boat(y.name, typeIn(y.type, lang));
  const seen = new Set<string>();
  return photos.map((src, i) => {
    // A hand-written description in src/content/photo-alts.json (photo URL → { en, de, it, es }) wins;
    // when the page language is missing there, the generated text in that language is used.
    const own = (photoAlts as Record<string, Partial<Record<L, string>>>)[src]?.[lang];
    if (own) return own;
    if (i === 0) return t.hero(boat, portName(y.port), t.size(y.lengthM, y.cabinsLabel));
    const part = photoPart(src);
    let alt = part ? t.part[part](boat) : t.photo(boat, i + 1);
    // Two photos of the same kind (two cabins…) get the photo number so no two alts on the page are identical.
    if (seen.has(alt)) alt = t.photo(part ? t.part[part](boat) : boat, i + 1);
    seen.add(alt);
    return alt.charAt(0).toUpperCase() + alt.slice(1);
  });
}

/**
 * The exact image URL that next/image puts in the page's `src` (the 1920 px copy on ebluecruise.com),
 * so the image sitemap and the page point Google at the same file on our own domain,
 * even for photos hotlinked from a supplier site.
 */
export function pageImageUrl(src: string): string {
  return `${site.url}/_next/image?url=${encodeURIComponent(src)}&w=1920&q=75`;
}

/** Image URLs ready for a sitemap's <image:loc> (Next.js writes them into the XML as given, so & must be escaped). */
export const sitemapImages = (srcs: (string | undefined | null)[]) =>
  [...new Set(srcs.filter((s): s is string => Boolean(s)))].map((s) => pageImageUrl(s).replace(/&/g, "&amp;"));
