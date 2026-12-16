import { YachtSearch, type SearchBoat } from "@/components/YachtSearch";
import { yachts } from "@/lib/content";

export const searchBoats: SearchBoat[] = yachts.map((y) => ({ country: y.country, port: y.port, category: y.category, guests: y.guests, cabins: y.cabins, cabinsLabel: y.cabinsLabel }));

/** Picks the closest destination we have boats for: the port if possible, else the country. */
export const whereFor = (country?: string, port?: string) => {
  if (country && port && searchBoats.some((b) => b.country === country && b.port === port)) return `${country}:${port}`;
  if (country && searchBoats.some((b) => b.country === country)) return country;
  return "turkey";
};

export function SidebarSearch({ country, port }: { country?: string; port?: string }) {
  return <YachtSearch yachts={searchBoats} variant="sidebar" initialWhere={whereFor(country, port)} />;
}
