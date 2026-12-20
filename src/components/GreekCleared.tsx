import Link from "next/link";
import { getYacht, yachtHref, type Yacht } from "@/lib/content";
import { GREEK_CLEARED } from "@/lib/greek-islands-rule";

/** Ports whose boats are closest to a start port (Bozburun boats sail from Marmaris; Kos is opposite Bodrum, Rhodes opposite Marmaris). */
const NEAR: Record<string, string[]> = {
  bodrum: ["bodrum", "marmaris", "fethiye"],
  marmaris: ["marmaris", "bodrum", "fethiye"],
  bozburun: ["marmaris", "bodrum", "fethiye"],
  fethiye: ["fethiye", "marmaris", "bodrum"],
};

/** 3 or 4 example boats from the cleared list, nearest to the start port first (ports come from the live boat data). */
export function greekExamples(port: string | "mixed", n = 3): Yacht[] {
  const ys = GREEK_CLEARED.map((s) => getYacht(s)).filter((y): y is Yacht => !!y && y.country === "turkey");
  if (port === "mixed") {
    const a = ys.filter((y) => y.port === "bodrum"), b = ys.filter((y) => y.port !== "bodrum");
    return [a[0], b[0], a[1], b[1]].filter(Boolean).slice(0, n);
  }
  const order = NEAR[port] ?? NEAR.bodrum;
  return ys.toSorted((x, y) => order.indexOf(x.port) - order.indexOf(y.port)).slice(0, n);
}

export function GreekClearedExamples({ port, n = 3, className = "" }: { port: string | "mixed"; n?: number; className?: string }) {
  const list = greekExamples(port, n);
  if (list.length < 2) return null;
  return (
    <p className={className}>
      Examples of gulets cleared to take groups of more than 12 guests to the Greek islands include{" "}
      {list.map((y, i) => (
        <span key={y.slug}>
          {i > 0 && (i === list.length - 1 ? " and " : ", ")}
          <Link href={yachtHref(y)} className="font-semibold text-sea-700 underline">{y.name}</Link>
        </span>
      ))}
      ; many other boats on our site are cleared too.
    </p>
  );
}
