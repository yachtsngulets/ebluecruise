import Link from "next/link";

export function QuoteCta({ interest, title = "Plan this blue cruise with us" }: { interest?: string; title?: string }) {
  const href = interest ? `/get-a-quote?interest=${encodeURIComponent(interest)}` : "/get-a-quote";
  return (
    <div className="rounded-xl bg-sea-900 p-6 text-white">
      <p className="font-display text-2xl font-bold">{title}</p>
      <p className="mt-2 text-sm text-white/80">Tell us your dates and group size. We reply with hand-picked yacht options within 24 hours.</p>
      <Link href={href} className="mt-4 inline-block rounded-full bg-sun-400 px-6 py-2 font-bold uppercase text-sea-950 hover:bg-sun-500">
        Get A Quote
      </Link>
    </div>
  );
}
