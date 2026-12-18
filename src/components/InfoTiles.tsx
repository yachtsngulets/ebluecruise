import { Plane, Bus, ShoppingBag, UtensilsCrossed, Landmark, Sun, Anchor, Waves, Music, Info, Heart, CalendarDays, Compass, BedDouble } from "lucide-react";

export const anchorId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const RULES: [RegExp, typeof Plane, string][] = [
  [/worth visiting/i, Heart, "Why Go"],
  [/how many days/i, CalendarDays, "How Long"],
  [/day trips?/i, Compass, "Day Trips"],
  [/where to stay/i, BedDouble, "Where to Stay"],
  [/weather|climate|temperature|best time/i, Sun, "Weather"],
  [/airport|fly|flight/i, Plane, "Airport"],
  [/transport|get around|bus|taxi/i, Bus, "Getting Around"],
  [/shop|market|buy/i, ShoppingBag, "Shopping"],
  [/\b(food|foods|eat|cuisine|dish|dishes|restaurants?)\b/i, UtensilsCrossed, "Local Food"],
    [/port|harbou?r|marina|reach/i, Anchor, "Port & Marina"],
  [/beach|bay|swim/i, Waves, "Beaches"],
  [/night|bar|club/i, Music, "Nightlife"],
  [/visit|see|attraction|places/i, Landmark, "Top Sights"],
];

export function tileFor(q: string) {
  for (const [re, Icon, label] of RULES) if (re.test(q)) return { Icon, label };
  return { Icon: Info, label: "Good to Know" };
}

const firstSentence = (t: string) => {
  const s = t.split(/(?<=[.!?])\s/)[0];
  return s.length > 120 ? s.slice(0, 117).replace(/\s\S*$/, "") + "…" : s;
};

export function InfoTiles({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => {
        const { Icon, label } = tileFor(f.q);
        return (
          <a
            key={f.q}
            href={`#${anchorId(f.q)}`}
            className="group flex gap-3 rounded-xl border border-white/15 bg-white/10 p-4 text-left text-white backdrop-blur transition hover:bg-white hover:text-sea-900"
          >
            <Icon className="mt-0.5 shrink-0 text-sun-400" size={24} />
            <span>
              <span className="block text-sm font-bold">{label}</span>
              <span className="mt-1 block text-xs leading-snug opacity-80">{firstSentence(f.a)}</span>
            </span>
          </a>
        );
      })}
    </div>
  );
}
