import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ReviewForm } from "@/components/ReviewForm";
import { yachts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Leave a Review",
  description: "Sailed with eBlueCruise? Tell other guests about your boat, crew and week on board.",
  alternates: { canonical: "/reviews/new" },
  robots: { index: false, follow: true },
};

export default function NewReviewPage() {
  const boats = [...new Set(yachts.map((y) => y.name))].toSorted((a, b) => a.localeCompare(b));
  return (
    <>
      <PageHero
        title="Leave a review"
        subtitle="Tell other guests about your boat, the crew and your week at sea. We read every review and check it against our bookings before it appears on the site."
        crumbs={[{ label: "Testimonials", href: "/testimonials" }, { label: "Leave a review", href: "/reviews/new" }]}
      />
      <div className="mx-auto max-w-2xl px-4 py-14">
        <ReviewForm boats={boats} />
      </div>
    </>
  );
}
