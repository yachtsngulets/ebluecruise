import { notFound } from "next/navigation";
import { IntlBoat, boatMetadata } from "@/components/intl/IntlBoat";
import { PILOT_BOATS, isPilotBoat } from "@/i18n/config";

export function generateStaticParams() {
  return PILOT_BOATS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/it/barche/[slug]">) {
  const { slug } = await params;
  return isPilotBoat(slug) ? boatMetadata("it", slug) : {};
}

export default async function Page({ params }: PageProps<"/it/barche/[slug]">) {
  const { slug } = await params;
  if (!isPilotBoat(slug)) notFound();
  return <IntlBoat lang="it" slug={slug} />;
}
