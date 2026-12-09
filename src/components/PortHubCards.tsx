import Link from "next/link";
import { routesIn, yachts } from "@/lib/content";
import { portHubs } from "@/lib/port-hubs";

/** Cards linking to the Turkish departure-port hubs (routes, boats, prices). */
export function PortHubCards({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {portHubs.map((h) => {
        const routes = routesIn("turkey", h.port).length;
        const boats = yachts.filter((y) => y.country === "turkey" && y.port === h.port).length;
        return (
          <Link key={h.port} href={`/itineraries/turkey/${h.port}`} className="block rounded-xl border border-sea-100 bg-white p-5 shadow-sm transition hover:shadow-md">
            <p className="text-xs font-semibold uppercase tracking-wider text-coral-500">
              {routes} routes{boats ? ` · ${boats} boats` : ""}
            </p>
            <p className="mt-1 font-display text-xl font-bold text-sea-900">{h.name} Blue Cruise</p>
            <p className="mt-2 text-sm font-semibold text-sea-700">Routes, boats and prices →</p>
          </Link>
        );
      })}
    </div>
  );
}
